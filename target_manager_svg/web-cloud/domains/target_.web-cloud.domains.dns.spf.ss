================================================================================
SCREENSHOT: target_.web-cloud.domains.dns.spf.svg
================================================================================

NAV1: Web Cloud | NAV2: Domains et DNS | NAV3: DNS / Liste services (ALL 1er) | NAV4: SPF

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
│          ===                 │ [.com] [Active] [DNSSEC ok]                                                          │
│          NAV3=DNS (ACTIF)    ├─────────────────────────────────────────────────────────────────────────────────────┤
├──────────────────────────────┤ ...[Zone DNS][DNSSEC][SPF][DKIM][DMARC][ARC][BIMI][CAA][DynHost][Anycast]           │
│ [Search...]              │                       ===                                                           │
├──────────────────────────────┤                       NAV4=SPF (ACTIF)                                              │
│ Filtre: [Tous v] 5 services  ├─────────────────────────────────────────────────────────────────────────────────────┤
├──────────────────────────────┤                                                                                     │
│ o Tous les services          │  ┌───────────────────────────────────────────────────────────────────────────────┐  │
│   5 domains                 │  │ Configuration SPF                                             [v] Configure   │  │
│                              │  ├───────────────────────────────────────────────────────────────────────────────┤  │
│ * example.com          [.com]│  │                                                                               │  │
│   Active (SELECTIONNE)        │  │ Enregistrement TXT actuel:                                                    │  │
│                              │  │ ┌─────────────────────────────────────────────────────────────────────────┐   │  │
│ o mon-site.fr          [.fr] │  │ │ v=spf1 include:mx.ovh.com include:spf.ovh.net ~all                      │   │  │
│   Active                      │  │ └─────────────────────────────────────────────────────────────────────────┘   │  │
│                              │  │                                                                               │  │
│ o boutique.shop       [.shop]│  │                                            [Edit]   [Aide SPF]           │  │
│   Expire bientot             │  └───────────────────────────────────────────────────────────────────────────────┘  │
│                              │                                                                                     │
│ o api.example.com            │  ┌───────────────────────────────────────────────────────────────────────────────┐  │
│   Zone seule                 │  │ Assistant de configuration                                                    │  │
│                              │  ├───────────────────────────────────────────────────────────────────────────────┤  │
│ o legacy.org         [.org]  │  │                                                                               │  │
│   Expire                     │  │ [v] Autoriser les serveurs MX du domain                                      │  │
│                              │  │ [v] Autoriser les serveurs OVH                                                │  │
│                              │  │ [ ] Autoriser Google Workspace                                                │  │
│                              │  │ [ ] Autoriser Microsoft 365                                                   │  │
│                              │  │ [ ] Autoriser Mailjet                                                         │  │
│                              │  │                                                                               │  │
│                              │  │ IP supplementaires: [                                               ]         │  │
│                              │  │                                                                               │  │
│                              │  │ Politique:                                                                    │  │
│                              │  │ (*) ~all (soft fail - recommande)                                             │  │
│                              │  │ ( ) -all (hard fail - strict)                                                 │  │
│                              │  │ ( ) ?all (neutral)                                                            │  │
│                              │  │                                                                               │  │
│                              │  │                                       [Appliquer la configuration]            │  │
│                              │  └───────────────────────────────────────────────────────────────────────────────┘  │
│                              │                                                                                     │
│ [+ Commander domain]        │                                                                                     │
└──────────────────────────────┴─────────────────────────────────────────────────────────────────────────────────────┘
```

================================================================================
DONNEES MOCK
================================================================================

{
  "spfRecord": "v=spf1 include:mx.ovh.com include:spf.ovh.net ~all",
  "configured": true,
  "options": {
    "allowMx": true,
    "allowOvh": true,
    "allowGoogle": false,
    "allowMicrosoft": false,
    "allowMailjet": false,
    "policy": "softfail"
  }
}

================================================================================
