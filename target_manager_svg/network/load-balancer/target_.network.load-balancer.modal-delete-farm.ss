# SCREENSHOT: Load Balancer - Modal Delete farm
# NAV1: Network | NAV2: Load Balancer | Modal: Delete farm

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ NAV1 - Network                                                      [xx-ovh] │
├──────────────────────────────────────────────────────────────────────────────┤
│ NAV2  [General][Subnet][vRack][Load Balancer][CDN][OVHcloud Connect][Anti-DDoS VAC]   │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   ┌────────────────────────────────────────────────────────────────────┐    │
│   │ Delete la farm de servers                               [x]   │    │
│   ├────────────────────────────────────────────────────────────────────┤    │
│   │                                                                    │    │
│   │  Farm: farm-web                                                    │    │
│   │  Servers: 4                                                       │    │
│   │                                                                    │    │
│   │  /!\\ Attention                                                    │    │
│   │  Cette action deletea la farm et tous les servers associes.   │    │
│   │  Les frontends utilisant cette farm perdront leur backend.        │    │
│   │                                                                    │    │
│   │  Frontends utilisant cette farm:                                  │    │
│   │  • frontend-https (port 443)                                       │    │
│   │  • frontend-http (port 80)                                         │    │
│   │                                                                    │    │
│   ├────────────────────────────────────────────────────────────────────┤    │
│   │                                     [Cancel]      [Delete]     │    │
│   └────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

TYPE: Modal sur page Load Balancer
