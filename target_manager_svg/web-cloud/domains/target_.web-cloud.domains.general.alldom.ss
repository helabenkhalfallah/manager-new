================================================================================
SCREENSHOT: target_.web-cloud.domains.general.alldom.svg
================================================================================

NAV1: Web Cloud | NAV2: Domains et DNS | NAV3: General / Liste services (ALL 1er) | NAV4: Alldom

================================================================================

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ [=] OVHcloud   [Bare Metal] [Public Cloud] [Web Cloud] [Network] [IAM]                              [?] [avatar]  │
│                                             ===========                                                            │
├────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ [General] [Domains et DNS] [Hebergements] [Emails] [WordPress] [Acces] [VoIP]                                     │
│            =================                                                                                       │
├──────────────────────────────┬─────────────────────────────────────────────────────────────────────────────────────┤
│ [General][DNS][Expert]       │ example.com                                                                         │
│  ========                    │ [.com] [Active] [DNSSEC ok]                                                          │
│  NAV3=General (ACTIF)        ├─────────────────────────────────────────────────────────────────────────────────────┤
├──────────────────────────────┤ [Infos generales] [Contacts] [Alldom]                                               │
│ [Search...]              │                               ======                                                │
├──────────────────────────────┤                               NAV4=Alldom (ACTIF)                                   │
│ Filtre: [Tous v] 5 services  ├─────────────────────────────────────────────────────────────────────────────────────┤
├──────────────────────────────┤                                                                                     │
│ o Tous les services          │  Packs AllDom                                                                       │
│   5 domains                 │  Gerez vos packs multi-extensions                                                   │
│                              │                                                                                     │
│ * example.com          [.com]│  ┌───────────────────────────────────────────────────────────────────────────────┐  │
│   Active (SELECTIONNE)        │  │ Pack FRENCH                                                        [Active]    │  │
│                              │  ├───────────────────────────────────────────────────────────────────────────────┤  │
│ o mon-site.fr          [.fr] │  │ Domains inclus:                                                              │  │
│   Active                      │  │   * example.fr        Active   exp. 15/12/2025                                 │  │
│                              │  │   * example.com       Active   exp. 15/12/2025                                 │  │
│ o boutique.shop       [.shop]│  │   * example.eu        Active   exp. 15/12/2025                                 │  │
│   Expire bientot             │  │   * example.be        Active   exp. 15/12/2025                                 │  │
│                              │  │   * example.ch        Active   exp. 15/12/2025                                 │  │
│ o api.example.com            │  │                                                                               │  │
│   Zone seule                 │  │ Renouvellement: 15/12/2025                           [> Gerer le pack]        │  │
│                              │  └───────────────────────────────────────────────────────────────────────────────┘  │
│ o legacy.org         [.org]  │                                                                                     │
│   Expire                     │  ┌───────────────────────────────────────────────────────────────────────────────┐  │
│                              │  │ Pack INTERNATIONAL                                                 [Active]    │  │
│                              │  ├───────────────────────────────────────────────────────────────────────────────┤  │
│                              │  │ Domains inclus:                                                              │  │
│                              │  │   * mon-site.com      Active   exp. 01/06/2025                                 │  │
│                              │  │   * mon-site.net      Active   exp. 01/06/2025                                 │  │
│                              │  │   * mon-site.org      Active   exp. 01/06/2025                                 │  │
│                              │  │                                                                               │  │
│                              │  │ Renouvellement: 01/06/2025                           [> Gerer le pack]        │  │
│                              │  └───────────────────────────────────────────────────────────────────────────────┘  │
│                              │                                                                                     │
│ [+ Commander domain]        │                                                                                     │
└──────────────────────────────┴─────────────────────────────────────────────────────────────────────────────────────┘
```

================================================================================
DONNEES MOCK
================================================================================

{
  "packs": [
    {
      "name": "FRENCH",
      "status": "active",
      "renewalDate": "2025-12-15",
      "domains": [
        {"name": "example.fr", "status": "active", "expiration": "2025-12-15"},
        {"name": "example.com", "status": "active", "expiration": "2025-12-15"},
        {"name": "example.eu", "status": "active", "expiration": "2025-12-15"},
        {"name": "example.be", "status": "active", "expiration": "2025-12-15"},
        {"name": "example.ch", "status": "active", "expiration": "2025-12-15"}
      ]
    },
    {
      "name": "INTERNATIONAL",
      "status": "active",
      "renewalDate": "2025-06-01",
      "domains": [
        {"name": "mon-site.com", "status": "active", "expiration": "2025-06-01"},
        {"name": "mon-site.net", "status": "active", "expiration": "2025-06-01"},
        {"name": "mon-site.org", "status": "active", "expiration": "2025-06-01"}
      ]
    }
  ]
}

================================================================================
