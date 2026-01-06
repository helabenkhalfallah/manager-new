# SCREENSHOT: Dashboard vRack Services - Vue d'ensemble d'un service
# NAV1: Network | NAV2: vRack Services | NAV3: General | NAV4: Vue d'ensemble

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ NAV1 - Network                                                      [xx-ovh] │
├──────────────────────────────────────────────────────────────────────────────┤
│ NAV2  [General][Subnet][vRack][vRack Services][Load Balancer][CDN][OVHcloud Co.] │
│                              ▲                                               │
│                              └ ACTIF                                         │
├─────────────────────┬────────────────────────────────────────────────────────┤
│ LEFT (280px)        │ RIGHT PANEL                                            │
│ ┌─────────────────┐ │ ┌────────────────────────────────────────────────────┐ │
│ │ [General]       │ │ │ vRack Services > vs-production-01                 │ │
│ ├─────────────────┤ │ ├────────────────────────────────────────────────────┤ │
│ │ Region      [v] │ │ │ NAV4: [Vue d'ensemble •][Sous-networkx][Endpoints] │ │
│ │ ALL             │ │ ├────────────────────────────────────────────────────┤ │
│ ├─────────────────┤ │ │ ┌─────────────────────────────────────────────┐   │ │
│ │ [Search...] │ │ │ │ Informations generales                      │   │ │
│ ├─────────────────┤ │ │ ├─────────────────────────────────────────────┤   │ │
│ │ • Tous les svc  │ │ │ │ Nom          vs-production-01          [✏️] │   │ │
│ ├─────────────────┤ │ │ │ Statut       [Active]                        │   │ │
│ │ ○ vs-production │◀│ │ │ Région       🇫🇷 France, Gravelines (GRA)   │   │ │
│ │   Active         │ │ │ │ vRack        pn-123456                 [✏️] │   │ │
│ │ ○ vs-staging    │ │ │ │ Creation     15 juin 2024                   │   │ │
│ │   Active         │ │ │ └─────────────────────────────────────────────┘   │ │
│ │ ○ vs-dev        │ │ │                                                    │ │
│ │   Brouillon     │ │ │                                                    │ │
│ └─────────────────┘ │ └────────────────────────────────────────────────────┘ │
└─────────────────────┴────────────────────────────────────────────────────────┘
```

TYPE: a) NAV1: Network | NAV2: vRack Services | NAV3: General / vs-production sélectionné | NAV4: Vue d'ensemble
ETAT: Vue detail d'un vRack Services spécifique
SIDECAR: [NAV3] -> Region -> [Search] -> Tous les svc -> Liste
