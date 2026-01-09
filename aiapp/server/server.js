// ============================================================
// DEV SERVER - Express with SSO Authentication
// Inspired by @ovh-ux/manager-dev-server-config
// ============================================================

import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import cookie from 'cookie';
import base64url from 'base64url';

const app = express();
const PORT = 3000;
const VITE_PORT = 5173;
const REGION = process.env.REGION || 'EU';

// SSO Configuration by region
const SSO_HOSTS = {
  EU: 'www.ovh.com',
  CA: 'ca.ovh.com',
  US: 'us.ovhcloud.com',
};

const SSO_HOST = SSO_HOSTS[REGION];
const SSO_AUTH_URL = `https://${SSO_HOST}/auth`;
const SSO_DEV_LOGIN_URL = `https://${SSO_HOST}/auth/requestDevLogin/`;

console.log(`[SSO] Using region: ${REGION} (${SSO_HOST})`);

// ============================================================
// SSO Authentication Routes
// ============================================================

/**
 * Route: GET /auth
 * Initiates SSO authentication flow
 */
app.get('/auth', async (req, res) => {
  console.log('[SSO] /auth - Initiating authentication');

  const origin = req.headers.host;
  const protocol = req.protocol || 'http';
  const callbackUrl = `${protocol}://${origin}/auth/check`;

  try {
    // Request dev login token from OVH
    const response = await fetch(SSO_DEV_LOGIN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Host': SSO_HOST,
      },
      body: JSON.stringify({ callbackUrl }),
    });

    if (!response.ok) {
      console.error('[SSO] Error requesting dev login:', response.statusText);
      return res.status(500).send('Authentication failed');
    }

    const data = await response.json();
    const redirectionUrl = data.data?.url;

    if (!redirectionUrl) {
      console.error('[SSO] No redirection URL received');
      return res.status(500).send('Authentication failed');
    }

    // Redirect to OVH auth page
    const fullUrl = redirectionUrl.startsWith('/')
      ? `${SSO_AUTH_URL}${redirectionUrl}`
      : redirectionUrl;

    console.log('[SSO] Redirecting to:', fullUrl);
    res.redirect(fullUrl);
  } catch (err) {
    console.error('[SSO] Authentication error:', err);
    res.status(500).send('Authentication failed');
  }
});

/**
 * Route: GET /auth/check
 * Callback from OVH after successful authentication
 */
app.get('/auth/check', (req, res) => {
  console.log('[SSO] /auth/check - Receiving authentication callback');

  try {
    // Decode cookies from OVH response
    const cookiesData = JSON.parse(base64url.decode(req.query.data));

    if (Array.isArray(cookiesData.cookies)) {
      console.log('[SSO] Received cookies from OVH:');
      cookiesData.cookies.forEach((c) => {
        console.log('[SSO]   -', c.substring(0, 100) + '...');
      });

      cookiesData.cookies.forEach((c) => {
        const parsedCookie = cookie.parse(c);

        // Set SESSION_SS cookie (httpOnly authentication cookie)
        if (parsedCookie.SESSION_SS) {
          console.log('[SSO] Setting SESSION_SS cookie');
          res.cookie('SESSION_SS', parsedCookie.SESSION_SS, {
            path: '/',
            httpOnly: true,
            secure: false, // Allow on localhost (http)
            sameSite: 'lax',
          });
        }

        // Set CA.OVH.SES cookie (if present - older auth flow)
        if (parsedCookie['CA.OVH.SES']) {
          console.log('[SSO] Setting CA.OVH.SES cookie');
          res.cookie('CA.OVH.SES', parsedCookie['CA.OVH.SES'], {
            path: '/',
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
          });
        }

        // Set SESSION cookie
        if (parsedCookie.SESSION) {
          console.log('[SSO] Setting SESSION cookie');
          res.cookie('SESSION', parsedCookie.SESSION, {
            path: '/',
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
          });
        }

        // Set USERID cookie
        if (parsedCookie.USERID) {
          console.log('[SSO] Setting USERID cookie');
          res.cookie('USERID', parsedCookie.USERID, {
            path: '/',
            secure: false,
            sameSite: 'lax',
          });
        }
      });

      console.log('[SSO] Authentication successful, redirecting to /');
      res.redirect('/');
    } else {
      console.error('[SSO] Invalid cookies data');
      res.status(500).send('Invalid authentication data');
    }
  } catch (err) {
    console.error('[SSO] Error processing authentication:', err);
    res.status(500).send('Authentication processing failed');
  }
});

// ============================================================
// API Proxies (MUST BE BEFORE Vite proxy)
// ============================================================

// Proxy for OVH APIv6 (cookie-based)
// IMPORTANT: Proxy to manager.eu.ovhcloud.com (not directly to API)
// The manager acts as a bridge with proper cookie authentication
const apiv6Proxy = createProxyMiddleware({
  target: 'https://manager.eu.ovhcloud.com',
  changeOrigin: true,
  pathRewrite: { '^/api/apiv6': '/engine/apiv6' }, // Manager's API proxy endpoint
  logLevel: 'debug',
  onProxyReq: (proxyReq, req) => {
    console.log('[PROXY APIv6] Request:', req.method, req.url);

    // Get ALL cookies from the request (including httpOnly ones set by Express)
    const allCookies = req.headers.cookie || '';
    console.log('[PROXY APIv6] All cookies from request:', allCookies.substring(0, 200) + '...');

    // Parse cookies to check what we have
    const cookieObj = cookie.parse(allCookies);
    console.log('[PROXY APIv6] Parsed cookies:');
    console.log('[PROXY APIv6]   - SESSION:', cookieObj.SESSION ? 'YES' : 'NO');
    console.log('[PROXY APIv6]   - SESSION_SS:', cookieObj.SESSION_SS ? 'YES' : 'NO');
    console.log('[PROXY APIv6]   - USERID:', cookieObj.USERID ? 'YES' : 'NO');
    console.log('[PROXY APIv6]   - CA.OVH.SES:', cookieObj['CA.OVH.SES'] ? 'YES' : 'NO');

    // Forward ALL cookies to OVH API
    if (allCookies) {
      proxyReq.setHeader('Cookie', allCookies);
      console.log('[PROXY APIv6] Forwarding cookies to OVH API');
    } else {
      console.log('[PROXY APIv6] WARNING: No cookies to forward!');
    }
  },
  onProxyRes: (proxyRes, req, res) => {
    console.log('[PROXY APIv6] Response:', proxyRes.statusCode);

    if (proxyRes.statusCode === 401) {
      console.log('[PROXY APIv6] ERROR: 401 Unauthorized - authentication failed');
      console.log('[PROXY APIv6] This usually means CA.OVH.SES cookie is missing or invalid');
    }

    // Forward Set-Cookie headers from OVH API
    if (proxyRes.headers['set-cookie']) {
      res.setHeader('Set-Cookie', proxyRes.headers['set-cookie']);
    }
  },
});

app.use('/api/apiv6', apiv6Proxy);

// Proxy for OVH APIv6 (via manager proxy, cookie-based)
// IMPORTANT: Now uses manager.eu.ovhcloud.com like /api/apiv6
const ovhProxy = createProxyMiddleware({
  target: 'https://manager.eu.ovhcloud.com',
  changeOrigin: true,
  pathRewrite: { '^/api/ovh': '/engine/apiv6' }, // Manager's API proxy endpoint
  logLevel: 'debug',
  onProxyReq: (proxyReq, req) => {
    console.log('[PROXY OVH] Request:', req.method, req.url);

    // Forward ALL cookies to OVH API (same as /api/apiv6)
    const allCookies = req.headers.cookie || '';
    if (allCookies) {
      proxyReq.setHeader('Cookie', allCookies);
      console.log('[PROXY OVH] Forwarding cookies to OVH API');
    } else {
      console.log('[PROXY OVH] WARNING: No cookies to forward!');
    }
  },
  onProxyRes: (proxyRes, req, res) => {
    console.log('[PROXY OVH] Response:', proxyRes.statusCode);

    if (proxyRes.statusCode === 401) {
      console.log('[PROXY OVH] ERROR: 401 Unauthorized - authentication failed');
    }

    // Forward Set-Cookie headers from OVH API
    if (proxyRes.headers['set-cookie']) {
      res.setHeader('Set-Cookie', proxyRes.headers['set-cookie']);
    }
  },
});

app.use('/api/ovh', ovhProxy);

// Proxy for 2API
const api2Proxy = createProxyMiddleware({
  target: 'https://eu.api.ovh.com',
  changeOrigin: true,
  pathRewrite: { '^/api/2api': '/engine/2api' },
  logLevel: 'debug',
  onProxyReq: (proxyReq, req) => {
    if (req.headers.cookie) {
      proxyReq.setHeader('Cookie', req.headers.cookie);
    }
  },
});

app.use('/api/2api', api2Proxy);

// ============================================================
// Proxy to Vite dev server (frontend) - MUST BE LAST
// ============================================================

const viteProxy = createProxyMiddleware({
  target: `http://localhost:${VITE_PORT}`,
  changeOrigin: true,
  ws: true, // Enable WebSocket for HMR
  // Don't proxy API routes
  filter: (pathname) => {
    return !pathname.startsWith('/api/');
  },
});

app.use('/', viteProxy);

// ============================================================
// Start Server
// ============================================================

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║  🚀 OVH Manager Dev Server                                 ║
╠════════════════════════════════════════════════════════════╣
║  Server:     http://localhost:${PORT}                      ║
║  Frontend:   http://localhost:${VITE_PORT} (Vite)          ║
║  Region:     ${REGION} (${SSO_HOST})                       ║
╠════════════════════════════════════════════════════════════╣
║  Routes:                                                   ║
║    GET  /auth         - SSO Authentication                 ║
║    GET  /auth/check   - SSO Callback                       ║
║    ALL  /api/apiv6/*  - OVH API (cookie-based)             ║
║    ALL  /api/ovh/*    - OVH API (credentials)              ║
║    ALL  /api/2api/*   - OVH 2API                           ║
╚════════════════════════════════════════════════════════════╝
  `);
});
