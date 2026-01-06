# SCREENSHOT: Load Balancer - Modal Statut server
# NAV1: Network | NAV2: Load Balancer | Modal: Statut server

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ NAV1 - Network                                                      [xx-ovh] │
├──────────────────────────────────────────────────────────────────────────────┤
│ NAV2  [General][Subnet][vRack][Load Balancer][CDN][OVHcloud Connect][Anti-DDoS VAC]   │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   ┌────────────────────────────────────────────────────────────────────┐    │
│   │ Edit le statut du server                                [x]   │    │
│   ├────────────────────────────────────────────────────────────────────┤    │
│   │                                                                    │    │
│   │  Server: web-01                                                   │    │
│   │  IP: 10.0.0.11                                                     │    │
│   │  Statut actuel: [Healthy]                                          │    │
│   │                                                                    │    │
│   │  Nouveau statut                                                    │    │
│   │  ○ Active - Recoit du trafic normalement                            │    │
│   │  ● Drain - N'accepte plus de nouvelles connections                  │    │
│   │  ○ Maintenance - Completement retire du pool                       │    │
│   │                                                                    │    │
│   │  /i\\ Le mode Drain permet de vider progressivement les            │    │
│   │  connections existantes avant une maintenance.                      │    │
│   │                                                                    │    │
│   ├────────────────────────────────────────────────────────────────────┤    │
│   │                                    [Cancel]      [Appliquer]      │    │
│   └────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

TYPE: Modal sur page Load Balancer
