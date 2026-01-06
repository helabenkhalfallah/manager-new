# SCREENSHOT: Liste des vRack Services - Tableau avec menu actions
# NAV1: Network | NAV2: vRack Services | NAV3: General | NAV4: -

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
│ │ [General]       │ │ │ vRack Services                                    │ │
│ ├─────────────────┤ │ │ Le produit vRack Services vous permet de          │ │
│ │ Region      [v] │ │ │ bénéficier de services network sur le vRack.       │ │
│ │ ALL             │ │ │                                                    │ │
│ ├─────────────────┤ │ │ [+ Activer vRack Services]                        │ │
│ │ [Search...] │ │ ├────────────────────────────────────────────────────┤ │
│ ├─────────────────┤ │ │ ┌────────────────────────────────────────────────┐ │ │
│ │ • Tous les svc  │◀│ │ │ Nom          │Statut │Région    │vRack │Date│⋮│ │ │
│ ├─────────────────┤ │ │ ├────────────────────────────────────────────────┤ │ │
│ │ ○ vs-production │ │ │ │vs-production │[Active]│🇫🇷 GRA   │pn-123│15/06│⋮│ │ │
│ │   Active         │ │ │ │vs-staging    │[Active]│🇩🇪 LIM   │pn-789│20/08│⋮│ │ │
│ │ ○ vs-staging    │ │ │ │vs-dev        │[Broui]│🇨🇦 BHS   │  -   │10/12│⋮│ │ │
│ │   Active         │ │ │ │              │       │          │      │     │ │ │ │
│ │ ○ vs-dev        │ │ │ └────────────────────────────────────────────────┘ │ │
│ │   Brouillon     │ │ │                              ┌─────────────┐       │ │
│ │                 │ │ │                              │ Edit    │       │ │
│ │                 │ │ │                              ├─────────────┤       │ │
│ │                 │ │ │                              │ Delete   │       │ │
│ └─────────────────┘ │ │                              └─────────────┘       │ │
└─────────────────────┴────────────────────────────────────────────────────────┘
```

TYPE: a) NAV1: Network | NAV2: vRack Services | NAV3: General / Tous les svc sélectionné | NAV4: -
ETAT: Liste des vRack Services avec menu actions ouvert
SIDECAR: [NAV3] -> Region -> [Search] -> Tous les svc -> Liste
