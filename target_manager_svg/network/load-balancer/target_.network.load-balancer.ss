# SCREENSHOT: Load Balancer - Vue liste principale
# NAV1: Network | NAV2: Load Balancer | NAV3: General

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ NAV1 - Network                                                      [xx-ovh] │
├──────────────────────────────────────────────────────────────────────────────┤
│ NAV2  [General][Subnet][vRack][Load Balancer][CDN][OVHcloud Connect][Anti-DDoS VAC]   │
│                              ▲                                               │
│                              └ ACTIF                                         │
├─────────────────────┬────────────────────────────────────────────────────────┤
│ LEFT (280px)        │ RIGHT PANEL                                            │
│ ┌─────────────────┐ │ ┌────────────────────────────────────────────────────┐ │
│ │ [General]       │ │ │ Load Balancer                     [+Commander]    │ │
│ ├─────────────────┤ │ ├────────────────────────────────────────────────────┤ │
│ │ Region      [v] │ │ │                                                    │ │
│ │ ALL             │ │ │ ┌────────────────────────────────────────────────┐ │ │
│ ├─────────────────┤ │ │ │ Nom           │ Region │ IP        │ Statut   │ │ │
│ │ [Search...] │ │ │ ├───────────────┼────────┼───────────┼──────────┤ │ │
│ ├─────────────────┤ │ │ │ lb-prod-web   │ GRA    │ 51.210... │ [Active]  │ │ │
│ │ • Tous les svc  │ │ │ │ lb-api        │ SBG    │ 141.94... │ [Active]  │ │ │
│ ├─────────────────┤ │ │ │ lb-staging    │ GRA    │ 57.128... │ [Inactive]│ │ │
│ │ ○ lb-prod-web   │ │ │ └────────────────────────────────────────────────┘ │ │
│ │   GRA           │ │ │                                                    │ │
│ │ ○ lb-api        │ │ │ 3 load balancers                                   │ │
│ │   SBG           │ │ │                                                    │ │
│ │ ○ lb-staging    │ │ │                                                    │ │
│ │   GRA           │ │ │                                                    │ │
│ └─────────────────┘ │ └────────────────────────────────────────────────────┘ │
└─────────────────────┴────────────────────────────────────────────────────────┘
```

TYPE: a) NAV1: Network | NAV2: Load Balancer | NAV3: General | Tous les services selectionne
ETAT: Vue liste de tous les load balancers
SIDECAR: [NAV3] -> Region -> [Search] -> Tous les svc -> Liste
