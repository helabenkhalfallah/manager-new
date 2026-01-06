================================================================================
SCREENSHOT: target_.web-cloud.hosting.sites.ftp.svg
================================================================================

NAV1: Web Cloud | NAV2: Hebergement | NAV3: Sites / Liste services (ALL 1er) | NAV4: FTP-SSH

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
├──────────────────────────────┤                   =======                                                           │
│ [Search...]              │                   NAV4=FTP-SSH (ACTIF)                                              │
├──────────────────────────────┤ ────────────────────────────────────────────────────────────────────────────────────┤
│ Filtre: [Tous v] 4 services  │ [+ Creer un user]                                                            │
├──────────────────────────────┤                                                                                     │
│ o Tous les services          │  ┌───────────────────────────────────────────────────────────────────────────────┐  │
│   4 hebergements             │  │ Informations de connexion FTP/SSH                                             │  │
│                              │  ├───────────────────────────────────────────────────────────────────────────────┤  │
│ * monsite.ovh.net            │  │ Serveur FTP    ftp.cluster042.hosting.ovh.net                                 │  │
│   Performance 1              │  │ Port FTP       21 (ou 22 pour SFTP)                                           │  │
│   Active (SELECTIONNE)        │  │ Port SSH       22                                                             │  │
│                              │  └───────────────────────────────────────────────────────────────────────────────┘  │
│ o boutique.example.com       │                                                                                     │
│   Pro                        │  ┌──────────────────────────────────────────────────────────────────────────────┐   │
│   Active                      │  │ User        │ Acces       │ Chemin racine │ Etat   │ Actions         │   │
│                              │  ├────────────────────┼─────────────┼───────────────┼────────┼─────────────────┤   │
│ o blog.monsite.fr            │  │ monsite.ovh.net    │ FTP + SSH   │ /             │ Active  │ [E] [K]         │   │
│   Perso                      │  │ deploy             │ FTP + SSH   │ /www/         │ Active  │ [E] [K] [X]     │   │
│   Active                      │  │ backup             │ FTP seul    │ /backup/      │ Active  │ [E] [K] [X]     │   │
│                              │  └──────────────────────────────────────────────────────────────────────────────┘   │
│ o dev.test.ovh               │                                                                                     │
│   Start                      │  Legende:                                                                           │
│   Maintenance                │  [E] = Edit permissions - [K] = Changer mot de passe - [X] = Delete          │
│                              │                                                                                     │
│                              │  (i) Le compte principal ne peut pas etre supprime.                                 │
│                              │                                                                                     │
│ [+ Commander hebergement]    │                                                                                     │
└──────────────────────────────┴─────────────────────────────────────────────────────────────────────────────────────┘
```

================================================================================
DONNEES MOCK
================================================================================

{
  "server": "ftp.cluster042.hosting.ovh.net",
  "ftpPort": 21,
  "sshPort": 22,
  "users": [
    {"username": "monsite.ovh.net", "access": "FTP + SSH", "rootPath": "/", "status": "active", "isPrimary": true},
    {"username": "deploy", "access": "FTP + SSH", "rootPath": "/www/", "status": "active", "isPrimary": false},
    {"username": "backup", "access": "FTP seul", "rootPath": "/backup/", "status": "active", "isPrimary": false}
  ]
}

================================================================================
