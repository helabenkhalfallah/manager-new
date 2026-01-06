# SCREENSHOT: CDN - Modal Delete certificat SSL
# NAV1: Network | NAV2: CDN | Modal: Delete SSL

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ NAV1 - Network                                                      [xx-ovh] │
├──────────────────────────────────────────────────────────────────────────────┤
│ NAV2  [General][Subnet][vRack][Load Balancer][CDN][OVHcloud Connect][Anti-DDoS VAC]   │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   ┌────────────────────────────────────────────────────────────────────┐    │
│   │ Delete le certificat SSL                                  [x]   │    │
│   ├────────────────────────────────────────────────────────────────────┤    │
│   │                                                                    │    │
│   │  Domain: cdn.example.com                                          │    │
│   │  Certificat: Let's Encrypt                                         │    │
│   │  Expiration: 15/03/2026                                            │    │
│   │                                                                    │    │
│   │  /!\\ Attention                                                    │    │
│   │  La deletion du certificat SSL desactivera HTTPS pour ce        │    │
│   │  domain. Les visiteurs ne pourront plus acceder au contenu        │    │
│   │  de maniere securisee.                                             │    │
│   │                                                                    │    │
│   │  Tapez "SUPPRIMER" pour confirm:                                 │    │
│   │  ┌────────────────────────────────────────────────────────────┐   │    │
│   │  │                                                            │   │    │
│   │  └────────────────────────────────────────────────────────────┘   │    │
│   │                                                                    │    │
│   ├────────────────────────────────────────────────────────────────────┤    │
│   │                                     [Cancel]      [Delete]     │    │
│   └────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

TYPE: Modal sur page CDN
