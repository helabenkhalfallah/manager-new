================================================================================
SCREENSHOT: target_.web-cloud.hosting.sites.multisite.svg
================================================================================

NAV1: Web Cloud | NAV2: Hebergement | NAV3: Sites / Liste services (ALL 1er) | NAV4: Multisite

================================================================================

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [=] OVHcloud   [Bare Metal] [Public Cloud] [Web Cloud] [Network] [IAM]                              [?] [avatar]  │
│                                             ===========                                                            │
├────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ [General] [Domains] [Hebergements] [Emails] [WordPress] [Acces] [VoIP]                                            │
│                       =============                                                                                │
├──────────────────────────────┬─────────────────────────────────────────────────────────────────────────────────────┤
│ [General][Sites][Offre]      │ monsite.ovh.net                                                                     │
│          =====               │ Performance 1 - gra3                                                    [Active]     │
│  [Expert]                    ├─────────────────────────────────────────────────────────────────────────────────────┤
│  NAV3=Sites (ACTIF)          │ [Multisite] [SSL] [FTP-SSH] [BDD] [CDN]                                             │
├──────────────────────────────┤  =========                                                                          │
│ [Search...]              │  NAV4=Multisite (ACTIF)                                                             │
├──────────────────────────────┤ ────────────────────────────────────────────────────────────────────────────────────┤
│ Filtre: [Tous v] 4 services  │ [+ Add un domain]                                    Filtre: [Tous v]          │
├──────────────────────────────┤                                                                                     │
│ o Tous les services          │  ┌──────────────────────────────────────────────────────────────────────────────┐   │
│   4 hebergements             │  │ Domain                  │ Chemin     │ SSL │ CDN │ Firewall │ Actions      │   │
│                              │  ├──────────────────────────┼────────────┼─────┼─────┼──────────┼──────────────┤   │
│ * monsite.ovh.net            │  │ monsite.ovh.net          │ /www/      │ [v] │ [v] │ [v]      │ [E] [?] [X]  │   │
│   Performance 1              │  │ www.monsite.ovh.net      │ /www/      │ [v] │ [v] │ [v]      │ [E] [?] [X]  │   │
│   Active (SELECTIONNE)        │  │ boutique.monsite.ovh.net │ /boutique/ │ [v] │ [x] │ [v]      │ [E] [?] [X]  │   │
│                              │  │ api.monsite.ovh.net      │ /api/      │ [v] │ [x] │ [x]      │ [E] [?] [X]  │   │
│ o boutique.example.com       │  └──────────────────────────────────────────────────────────────────────────────┘   │
│   Pro                        │                                                                                     │
│   Active                      │  ┌───────────────────────────────────────────────────────────────────────────────┐  │
│                              │  │ (i) Vous pouvez attacher jusqu'a 100 domains sur cet hebergement.           │  │
│ o blog.monsite.fr            │  │     4 domains actuellement attaches.                                        │  │
│   Perso                      │  └───────────────────────────────────────────────────────────────────────────────┘  │
│   Active                      │                                                                                     │
│                              │  Legende:                                                                           │
│ o dev.test.ovh               │  [E] = Edit - [?] = Diagnostic - [X] = Detacher                                 │
│   Start                      │                                                                                     │
│   Maintenance                │                                                                                     │
│                              │                                                                                     │
│ [+ Commander hebergement]    │                                                                                     │
└──────────────────────────────┴─────────────────────────────────────────────────────────────────────────────────────┘
```

================================================================================
DONNEES MOCK
================================================================================

{
  "domains": [
    {"domain": "monsite.ovh.net", "path": "/www/", "ssl": true, "cdn": true, "firewall": true},
    {"domain": "www.monsite.ovh.net", "path": "/www/", "ssl": true, "cdn": true, "firewall": true},
    {"domain": "boutique.monsite.ovh.net", "path": "/boutique/", "ssl": true, "cdn": false, "firewall": true},
    {"domain": "api.monsite.ovh.net", "path": "/api/", "ssl": true, "cdn": false, "firewall": false}
  ],
  "maxDomains": 100,
  "currentDomains": 4
}

================================================================================
