# SCREENSHOT: target_.public-cloud.databases.modal-create.ss
# NAV1: Public Cloud | NAV2: Databases | NAV3: General | NAV4: (wizard)
# Type: Page wizard full-width

## Wizard Creer un Service Database

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│ NAV1 - Public Cloud                                                    [xx-ovh] │
├─────────────────────────────────────────────────────────────────────────────────┤
│ NAV2   Project  Compute   Storage  [Databases]  Containers   AI/ML   Network     │
├─────────────────────────────────────────────────────────────────────────────────┤
│                                                                                 │
│  ← Retour   Create un service de base de données                                 │
│                                                                                 │
│  ┌────────────────────────────────────────────┐  ┌──────────────────────────┐   │
│  │ FORMULAIRE                                 │  │ RÉCAPITULATIF            │   │
│  ├────────────────────────────────────────────┤  ├──────────────────────────┤   │
│  │                                            │  │                          │   │
│  │ Moteur de base de données *                │  │ Moteur: PostgreSQL 16    │   │
│  │ ┌────────────┐ ┌────────────┐              │  │ Plan: Business           │   │
│  │ │🐘 Post-   •│ │🐬 MySQL    │              │  │ Flavor: db1-7            │   │
│  │ │  greSQL    │ │            │              │  │ Storage: 160 Go         │   │
│  │ └────────────┘ └────────────┘              │  │ Nodes: 3                 │   │
│  │ ┌────────────┐ ┌────────────┐              │  │ Region: GRA              │   │
│  │ │🍃 MongoDB  │ │🔴 Redis    │              │  │                          │   │
│  │ └────────────┘ └────────────┘              │  │ ────────────────────     │   │
│  │                                            │  │ Estimation: ~120€/mois   │   │
│  │ Version *    [16 (latest)              ▼]  │  │                          │   │
│  │                                            │  │                          │   │
│  │ Plan *                                     │  │  [Commander]             │   │
│  │ ○ Essential (1 node, pas de HA)           │  │                          │   │
│  │ ● Business (3 nodes, HA)                  │  │                          │   │
│  │ ○ Enterprise (3+ nodes, HA, support)      │  └──────────────────────────┘   │
│  │                                            │                                 │
│  │ Flavor *     [db1-7 (2 vCPU, 7 Go)     ▼]  │                                 │
│  │ Storage *   [160 Go                   ▼]  │                                 │
│  │ Region *     [GRA (Gravelines)         ▼]  │                                 │
│  │ Nom *        [prod-postgresql            ]  │                                 │
│  │                                            │                                 │
│  └────────────────────────────────────────────┘                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
```
