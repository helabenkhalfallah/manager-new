# OVH Manager - Dev Server avec Authentification SSO

Ce projet contient un serveur de développement Express pour le New Manager OVH avec authentification SSO cookie-based, identique à l'ancien manager.

## 📋 Table des matières

- [Architecture](#architecture)
- [Migration Authentification](#migration-authentification)
- [Installation](#installation)
- [Démarrage](#démarrage)
- [Authentification SSO](#authentification-sso)
- [API Client](#api-client)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)
- [Structure des fichiers](#structure-des-fichiers)

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│  Browser (http://localhost:3000)                        │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│  Express Server (port 3000) - /server                   │
│  ├─ GET  /auth         → SSO Authentication             │
│  ├─ GET  /auth/check   → SSO Callback                   │
│  ├─ ALL  /api/apiv6/*  → Proxy to manager.ovhcloud.com  │
│  ├─ ALL  /api/ovh/*    → Proxy to manager.ovhcloud.com  │
│  ├─ ALL  /api/2api/*   → Proxy to eu.api.ovh.com        │
│  └─ ALL  /*            → Proxy to Vite (port 5173)      │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────┐
│  Vite Dev Server (port 5173) - /frontend                │
│  └─ React Frontend with HMR                             │
└─────────────────────────────────────────────────────────┘
```

---

## Migration Authentification

### 🔄 Changement Majeur : Application Keys → SSO Cookie-based

Nous avons migré le système d'authentification pour correspondre à l'ancien manager OVH.

#### Avant (Application Keys)

```typescript
// ❌ ANCIEN SYSTÈME (déprécié)
const credentials = {
  appKey: "votre_app_key",
  appSecret: "votre_app_secret",
  consumerKey: "votre_consumer_key"
};

// Stockage en sessionStorage
sessionStorage.setItem("ovh_credentials", JSON.stringify(credentials));

// API calls avec credentials
await ovhGet("/me", { credentials });
```

**Problèmes:**
- ❌ Nécessite création manuelle d'application OVH
- ❌ Gestion manuelle des credentials
- ❌ Moins sécurisé (credentials en sessionStorage)
- ❌ Workflow différent de l'ancien manager

#### Après (SSO Cookie-based)

```typescript
// ✅ NOUVEAU SYSTÈME (recommandé)
// 1. Redirection vers SSO OVH
redirectToAuth(); // → www.ovh.com/auth

// 2. Connexion avec compte OVH existant

// 3. Cookies automatiquement gérés
// SESSION, SESSION_SS, USERID

// 4. API calls automatiques avec cookies
await ovhDirectGet("/me"); // Pas besoin de credentials!
```

**Avantages:**
- ✅ Authentification avec compte OVH existant
- ✅ Gestion automatique des cookies (httpOnly, secure)
- ✅ Compatible avec l'ancien manager
- ✅ Workflow identique au manager de production

### 🔑 Cookies de Session

Après authentification réussie, 3 cookies sont automatiquement définis:

| Cookie | Type | Description |
|--------|------|-------------|
| `SESSION` | httpOnly | Session principale OVH |
| `SESSION_SS` | httpOnly | Session sécurisée (authentication) |
| `USERID` | public | Identifiant utilisateur (nichandle) |

**⚠️ Important:** Les cookies `httpOnly` ne sont pas accessibles via JavaScript (sécurité).

---

## Installation

### Option 1: Installation globale (recommandé)

```bash
cd aiapp
npm run install:all
```

Cette commande installe automatiquement les dépendances du serveur et du frontend.

### Option 2: Installation manuelle

**Serveur Express:**
```bash
cd aiapp/server
npm install
```

Dépendances principales:
- `express` - Serveur HTTP
- `http-proxy-middleware` - Proxy API
- `cookie` - Gestion cookies
- `base64url` - Décodage données SSO
- `concurrently` - Lancement serveur + frontend

**Frontend React:**
```bash
cd aiapp/frontend
npm install
```

---

## Démarrage

### Démarrage complet (recommandé)

**Depuis la racine:**
```bash
cd aiapp
npm run dev
```

**Ou depuis le serveur:**
```bash
cd aiapp/server
npm run dev
```

Cette commande lance en parallèle:
- 🚀 Serveur Express sur `http://localhost:3000`
- ⚡ Serveur Vite sur `http://localhost:5173` (interne)

**⚠️ Toujours accéder à l'application via http://localhost:3000**

### Démarrage séparé (debugging)

**Terminal 1 - Serveur Express:**
```bash
cd aiapp/server
npm run dev:server
```

**Terminal 2 - Frontend Vite:**
```bash
cd aiapp/frontend
npm run dev
```

---

## Authentification SSO

### Flux d'authentification complet

```
1. User → http://localhost:3000
   └─ App détecte: pas de session → Affiche Login page

2. User clique "Se connecter avec OVH"
   └─ Appel: redirectToAuth() → /auth

3. Express Server → POST https://www.ovh.com/auth/requestDevLogin/
   └─ Body: { callbackUrl: "http://localhost:3000/auth/check" }
   └─ Response: { url: "/auth/..." }

4. Express → Redirect vers www.ovh.com/auth/...
   └─ User voit la page de login OVH

5. User entre identifiants OVH (nichandle + password)
   └─ OVH valide et encode les cookies

6. OVH → Redirect vers http://localhost:3000/auth/check?data={base64_cookies}

7. Express décode les cookies et les définit en local
   └─ Set-Cookie: SESSION=...; HttpOnly; SameSite=Lax
   └─ Set-Cookie: SESSION_SS=...; HttpOnly; SameSite=Lax
   └─ Set-Cookie: USERID=...

8. Express → Redirect vers /

9. React App démarre
   └─ AuthContext.checkAuth() → GET /api/apiv6/me
   └─ Cookies automatiquement envoyés
   └─ Response: { nichandle: "ab12345-ovh", ... }

10. App affiche dashboard authentifié ✅
```

### Vérifier l'authentification

**Console navigateur:**
```javascript
// Logs attendus
[AuthContext] Checking authentication...
[AuthContext] Calling /api/apiv6/me...
[AuthContext] Authentication successful: {nichandle: "ab12345-ovh"}
```

**DevTools → Application → Cookies:**
```
Name          Value                  HttpOnly  SameSite  Path
SESSION       nqvir7hcu4...          ✓         Lax       /
SESSION_SS    eyJhbGciOiJ...         ✓         Lax       /
USERID        ab12345-ovh            ✗         Lax       /
```

---

## API Client

### Nouveaux endpoints (recommandé)

Utilisez les fonctions `ovhDirect*` pour cookie-based auth:

```typescript
import { ovhDirectGet, ovhDirectPost, ovhDirectPut, ovhDirectDelete } from "@/services/api";

// GET request
const user = await ovhDirectGet<OvhUser>("/me");
const domains = await ovhDirectGet<string[]>("/domain");

// POST request
const result = await ovhDirectPost("/domain/example.com/zone/record", {
  fieldType: "A",
  target: "192.168.1.1"
});

// PUT request
await ovhDirectPut("/me", {
  email: "newemail@example.com"
});

// DELETE request
await ovhDirectDelete("/domain/example.com/zone/record/123456789");
```

**Caractéristiques:**
- ✅ Utilise cookies automatiquement
- ✅ Pas besoin de credentials
- ✅ Gère erreurs 401 (redirect vers /auth)
- ✅ Logging automatique

### Anciens endpoints (backward compatible)

Les anciennes fonctions continuent de fonctionner:

```typescript
import { ovhGet, ovhPost, ovhPut, ovhDelete } from "@/services/api";

// Fonctionnent maintenant avec cookies au lieu de credentials
const services = await ovhGet<string[]>("/service");
await ovhPost("/domain/example.com/zone/refresh");
```

**⚠️ Note:** Ces fonctions utilisent maintenant les cookies. Les credentials sont optionnels (backward compatibility uniquement).

### Alias disponibles

```typescript
// Méthode recommandée
import { ovhDirect } from "@/services/api";
await ovhDirect.get("/me");
await ovhDirect.post("/path", body);

// Méthode legacy
import { ovhApi } from "@/services/api";
await ovhApi.get("/me");
```

### Gestion des erreurs

```typescript
try {
  const user = await ovhDirectGet<OvhUser>("/me");
  console.log("User:", user.nichandle);
} catch (error) {
  if (error.message.includes("Non authentifié")) {
    // Session expirée → Sera redirigé vers /auth automatiquement
  } else {
    console.error("Erreur API:", error.message);
  }
}
```

---

## Configuration

### Variables d'environnement

```bash
# Région OVH (par défaut: EU)
REGION=EU npm run dev     # www.ovh.com (défaut)
REGION=CA npm run dev     # ca.ovh.com
REGION=US npm run dev     # us.ovhcloud.com
```

### Modifier les ports

**Serveur Express (`server/server.js`):**
```javascript
const PORT = 3001; // Changez ici
```

**Frontend Vite (`frontend/vite.config.ts`):**
```typescript
server: {
  port: 5174, // Changez ici
}
```

**⚠️ N'oubliez pas de mettre à jour `VITE_PORT` dans `server/server.js`:**
```javascript
const VITE_PORT = 5174; // Doit correspondre à vite.config.ts
```

---

## Troubleshooting

### 🔴 Port 3000 déjà utilisé

**Symptôme:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**
```bash
# Trouver et tuer le processus
lsof -ti:3000 | xargs kill -9

# Ou changer le port (voir Configuration)
```

### 🔴 Port 5173 déjà utilisé

Vite choisira automatiquement 5174. Mettez à jour `server.js`:
```javascript
const VITE_PORT = 5174; // Au lieu de 5173
```

### 🔴 Boucle de redirection vers /auth

**Symptôme:**
```
Navigated to http://localhost:3000/auth (x10+)
```

**Causes possibles:**
1. ❌ Cookies non définis → Vérifier DevTools → Cookies
2. ❌ Proxy mal configuré → Vérifier logs Express
3. ❌ API appelle ancien système → Utiliser `ovhDirectGet` au lieu de `ovhGet`

**Solution:**
```bash
# 1. Supprimer tous les cookies
DevTools → Application → Cookies → Clear all

# 2. Se reconnecter
http://localhost:3000 → "Se connecter avec OVH"

# 3. Vérifier logs console
[AuthContext] Authentication successful ✓
```

### 🔴 Erreur 401 Unauthorized

**Symptôme:**
```
[PROXY APIv6] Response: 401
[API] 401 Unauthorized on: GET /me
```

**Causes possibles:**
1. ❌ Cookies expirés → Reconnectez-vous
2. ❌ Cookies non envoyés → Vérifier `credentials: "include"` dans fetch

**Solution:**
```bash
# Se reconnecter
http://localhost:3000/auth
```

### 🔴 Cookies non visibles dans DevTools

**C'est normal!** Les cookies `SESSION` et `SESSION_SS` sont `httpOnly`, donc invisibles dans JavaScript mais visibles dans DevTools:

**DevTools → Application → Cookies → http://localhost:3000**

Vous devriez voir:
- ✅ `SESSION` (httpOnly, valeur longue)
- ✅ `SESSION_SS` (httpOnly, valeur JWT)
- ✅ `USERID` (visible, nichandle)

### 🔴 CORS errors

Les CORS sont gérés par le proxy Express. Si vous avez des erreurs CORS:

1. ✅ Utilisez **http://localhost:3000** (pas 5173 directement)
2. ✅ Vérifiez que `credentials: "include"` est présent dans fetch
3. ✅ Redémarrez le serveur Express

### 🔴 HMR (Hot Module Replacement) ne fonctionne pas

**Solution:**
```bash
# Redémarrer Vite uniquement
cd frontend
npm run dev
```

Le proxy WebSocket Express gère automatiquement le HMR de Vite.

---

## Structure des fichiers

```
aiapp/
├── README.md                    # 📚 Cette documentation
├── package.json                 # 📦 Root package (workspaces)
│
├── server/                      # 🚀 Backend Express
│   ├── server.js                # Express server avec SSO + proxies
│   └── package.json             # Dépendances serveur
│
└── frontend/                    # ⚡ Frontend React
    ├── src/
    │   ├── services/
    │   │   └── api.ts           # ✨ Client API avec cookie-based auth
    │   │
    │   ├── contexts/
    │   │   └── AuthContext.tsx  # ✨ Context d'authentification
    │   │
    │   ├── pages/
    │   │   └── Login.tsx        # ✨ Page de login (redirect SSO)
    │   │
    │   └── types/
    │       └── auth.types.ts    # Types TypeScript auth
    │
    ├── vite.config.ts           # Configuration Vite
    └── package.json             # Dépendances frontend
```

### Fichiers clés modifiés lors de la migration

| Fichier | Changements |
|---------|-------------|
| `server/server.js` | ✨ Ajout routes SSO `/auth` et `/auth/check` |
| | ✨ Proxy `/api/apiv6` et `/api/ovh` vers `manager.ovhcloud.com` |
| `frontend/src/services/api.ts` | ✨ `ovhFetch()` utilise cookies au lieu de credentials obligatoires |
| | ✨ Nouvelles fonctions `ovhDirectGet/Post/Put/Delete` |
| | ✅ `credentials: "include"` dans tous les fetch |
| `frontend/src/contexts/AuthContext.tsx` | ✨ `checkAuth()` via `/me` cookie-based |
| | ✅ Suppression gestion manuelle credentials |
| `frontend/src/pages/Login.tsx` | ✨ Bouton redirect vers `/auth` (SSO) |
| | ❌ Suppression formulaire appKey/appSecret |

---

## Différences avec l'ancien manager

| Aspect | Ancien Manager | New Manager (ce projet) |
|--------|----------------|-------------------------|
| **Authentification** | SSO Cookie-based | ✅ SSO Cookie-based (identique) |
| **Dev Server** | Vite plugin + Express | ✅ Express standalone + Vite |
| **API Proxy** | Middleware Express | ✅ http-proxy-middleware |
| **Cookies** | SESSION, SESSION_SS, USERID | ✅ SESSION, SESSION_SS, USERID (identique) |
| **Port dev** | 9000 | 3000 |
| **Auth Flow** | www.ovh.com/auth | ✅ www.ovh.com/auth (identique) |
| **API Target** | manager.ovhcloud.com | ✅ manager.ovhcloud.com (identique) |

**Résultat:** Le nouveau manager utilise **exactement le même système d'authentification** que l'ancien! 🎉

---

## Notes de développement

### API Logging

Tous les appels API sont automatiquement loggés:

**Console navigateur:**
```javascript
[LOG] API | apiv6-direct | GET /me | 200 | 145ms
[LOG] API | apiv6-direct | GET /service | 200 | 892ms
```

**Console serveur:**
```
[PROXY APIv6] Request: GET /api/apiv6/me
[PROXY APIv6] Forwarding cookies to OVH API
[PROXY APIv6] Response: 200
```

### Production

⚠️ **Ce serveur est uniquement pour le développement.**

Pour la production:
1. Build le frontend: `cd frontend && npm run build`
2. Utiliser un serveur Node.js de production (pas Express dev)
3. Configurer HTTPS avec certificats valides
4. Utiliser le SSO production OVH (pas requestDevLogin)
5. Configurer les CORS correctement

### Performance

- **HMR (Hot Module Replacement):** ✅ Fonctionne via WebSocket Vite
- **API Response Time:** Dépend de l'API OVH (~100-500ms)
- **Cache:** Pas de cache (développement)

### Sécurité

✅ **Cookies httpOnly:** SESSION et SESSION_SS inaccessibles via JavaScript
✅ **SameSite=Lax:** Protection CSRF basique
⚠️ **Secure=false:** OK en dev (http://localhost), DOIT être true en prod (https)
⚠️ **CORS:** Permissif en dev, restreindre en production

---

## Prochaines étapes

### Améliorations possibles

- [ ] **Refresh token automatique** - Renouveler session avant expiration
- [ ] **Logout propre** - Endpoint `/auth/logout` qui clear les cookies
- [ ] **Multi-région automatique** - Détecter région depuis compte utilisateur
- [ ] **Session persistence** - Garder session après redémarrage serveur
- [ ] **Error boundary** - Meilleure gestion erreurs auth dans React
- [ ] **Tests E2E** - Tests authentification avec Playwright/Cypress

### Configuration production

- [ ] Variables d'environnement (`.env`)
- [ ] HTTPS avec Let's Encrypt
- [ ] Rate limiting sur routes API
- [ ] Monitoring (logs structurés, métriques)
- [ ] Docker containerization

---

## Support

### Logs utiles pour debug

```bash
# Logs serveur Express
cd aiapp/server
npm run dev:server

# Logs Vite (frontend)
cd aiapp/frontend
npm run dev

# Logs navigateur
DevTools → Console
```

### Commandes utiles

```bash
# Nettoyer tout et redémarrer
lsof -ti:3000 | xargs kill -9
lsof -ti:5173 | xargs kill -9
cd aiapp && npm run dev

# Nettoyer node_modules
cd aiapp
npm run clean
npm run install:all

# Vérifier processus en cours
lsof -ti:3000    # Devrait afficher un PID si serveur tourne
lsof -ti:5173    # Devrait afficher un PID si Vite tourne

# Tester endpoint auth
curl http://localhost:3000/auth
# Doit rediriger vers www.ovh.com

# Tester avec cookies
curl -b "SESSION=xxx" http://localhost:3000/api/apiv6/me
```

---

## Changelog

### v2.1.0 (2026-01-08) - Réorganisation Structure

**📁 Réorganisation:** Séparation claire backend/frontend

**Changed:**
- 📁 Déplacement `server.js` et `package.json` serveur vers `/server`
- 📦 Ajout `package.json` root avec workspaces
- 📚 Mise à jour README avec nouveaux chemins
- ✨ Nouvelle commande `npm run install:all` pour installation globale
- ✨ Nouvelle commande `npm run clean` pour nettoyer node_modules

**Structure avant:**
```
aiapp/
├── server.js
├── package.json (serveur)
└── frontend/
```

**Structure après:**
```
aiapp/
├── package.json (root)
├── server/
│   ├── server.js
│   └── package.json
└── frontend/
```

### v2.0.0 (2026-01-08) - Migration SSO Cookie-based

**🎯 Migration majeure:** Application Keys → SSO Cookie-based

**Added:**
- ✨ Authentification SSO via www.ovh.com/auth
- ✨ Routes `/auth` et `/auth/check` dans Express
- ✨ Gestion automatique cookies SESSION/SESSION_SS/USERID
- ✨ Nouvelles fonctions `ovhDirectGet/Post/Put/Delete`
- ✨ Proxy `/api/apiv6` et `/api/ovh` vers manager.ovhcloud.com

**Changed:**
- 🔄 `ovhFetch()` utilise cookies au lieu de credentials obligatoires
- 🔄 `AuthContext` vérifie auth via `/me` cookie-based
- 🔄 `Login.tsx` redirect vers SSO au lieu de formulaire

**Removed:**
- ❌ Formulaire login avec appKey/appSecret
- ❌ Stockage credentials en sessionStorage
- ❌ Redirect automatique sur 401 (sauf pour AuthContext)

**Fixed:**
- 🐛 Boucle de redirection infinie vers `/auth`
- 🐛 Cookies non envoyés aux API calls
- 🐛 Incompatibilité entre ancien et nouveau système auth

---

## Licence

MIT - OVHcloud

---

**Documentation mise à jour le 2026-01-08**
