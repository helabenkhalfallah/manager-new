================================================================================
SCREENSHOT: target_.web-cloud.wordpress.backups.svg
================================================================================

NAV1: Web Cloud | NAV2: WordPress | NAV3: - (pas de NAV3) / Liste services (ALL 1er) | NAV4: Backups
MESSAGE: API non disponible

================================================================================

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [=] OVHcloud   [Bare Metal] [Public Cloud] [Web Cloud] [Network] [IAM]                              [?] [avatar]  │
│                                             ===========                                                            │
├────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ [General] [Domains] [Hebergements] [Emails] [WordPress] [Acces] [VoIP]                                            │
│                                              =========                                                             │
├──────────────────────────────┬─────────────────────────────────────────────────────────────────────────────────────┤
│ (pas de NAV3 pour WordPress) │ mon-blog.fr                                                                         │
│                              │ WordPress 6.4.2 - Pro                                               [Active]         │
│ [Search...]              ├─────────────────────────────────────────────────────────────────────────────────────┤
├──────────────────────────────┤ [General] [Domains] [Performance] [Extensions] [Backups] [Taches]              │
│ Filtre: [Tous v] 3 sites     │                                                 ===========                         │
├──────────────────────────────┤                                                 NAV4=Backups (ACTIF)            │
│ o Tous les services          │ ────────────────────────────────────────────────────────────────────────────────────┤
│   3 sites WordPress          │                                                                                     │
│                              │                                                                                     │
│ * mon-blog.fr                │                                                                                     │
│   WordPress 6.4.2            │  ┌───────────────────────────────────────────────────────────────────────────────┐  │
│   Pro (SELECTIONNE)          │  │                                                                               │  │
│   [v] Active                  │  │                              [BACKUP]                                         │  │
│                              │  │                                                                               │  │
│ o boutique-mode.com          │  │               Backups non disponibles                                     │  │
│   WordPress 6.4.1            │  │                                                                               │  │
│   Business                   │  │   La gestion des backups n'est pas encore                                │  │
│   [v] Active                  │  │   disponible dans la nouvelle interface.                                     │  │
│                              │  │                                                                               │  │
│ o test-staging.ovh           │  │                      [Ouvrir le Manager OVH ->]                               │  │
│   WordPress 6.3.2            │  │                                                                               │  │
│   Start                      │  └───────────────────────────────────────────────────────────────────────────────┘  │
│   [o] MAJ en cours           │                                                                                     │
│                              │                                                                                     │
│                              │                                                                                     │
│                              │                                                                                     │
│ [+ Nouveau site]             │                                                                                     │
└──────────────────────────────┴─────────────────────────────────────────────────────────────────────────────────────┘
```

================================================================================
DONNEES MOCK
================================================================================

{
  "unavailable": {
    "feature": "backups",
    "message": "Backups non disponibles",
    "description": "La gestion des backups n'est pas encore disponible dans la nouvelle interface.",
    "fallbackUrl": "https://www.ovh.com/manager/web/"
  }
}

================================================================================
