# SCREENSHOT: target_.public-cloud.block-storage.ss
# NAV1: Public Cloud | NAV2: Storage | NAV3: Block Storage / Liste de volumes avec ALL en 1er | NAV4: General•
# Type: Page avec Sidecar (type a)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│ ┌────────┐                                                                      │
│ │OVHcloud│ [Bare Metal] [Hosted Private] [Public Cloud•] [Web Cloud] [Telecom] │
│ └────────┘                                                     [🔔][❓][xx-ovh▼]│
├─────────────────────────────────────────────────────────────────────────────────┤
│ [General] [Project] [Compute] [Storage•] [Databases] [Containers] [AI/ML] [Network]│
├───────────────────────────┬─────────────────────────────────────────────────────┤
│ LEFT PANEL (280px)        │ RIGHT PANEL                                         │
│                           │                                                     │
│ ┌───────────────────────┐ │ ┌─────────────────────────────────────────────────┐ │
│ │ NAV3:                 │ │ │ NAV4: [General•] [Settings]                     │ │
│ │ [Object Storage]      │ │ └─────────────────────────────────────────────────┘ │
│ │ [Block Storage•]      │ │                                                     │
│ │ [Cold Archive]        │ │ Block Storage - Vue d'ensemble      [+ Creer volume]│
│ │ [Snapshots]           │ │ ═══════════════════════════════════════════════════ │
│ └───────────────────────┘ │                                                     │
│                           │ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐│
│ ┌───────────────────────┐ │ │   12     │ │  1.2TB   │ │   10     │ │   85€    ││
│ │ Project:            ▼  │ │ │ Volumes  │ │  Total   │ │ Attached │ │ Cout/mois││
│ │ Mon Project Prod       │ │ └──────────┘ └──────────┘ └──────────┘ └──────────┘│
│ └───────────────────────┘ │                                                     │
│                           │ Par type                                            │
│ ┌───────────────────────┐ │ ┌─────────────────────────────────────────────────┐│
│ │ 🌍 Region: ALL      ▼ │ │ │ 💾 Classic: 8 │ ⚡ High Speed: 3 │ 🚀 IOPS: 1  ││
│ └───────────────────────┘ │ └─────────────────────────────────────────────────┘│
│                           │                                                     │
│ ┌───────────────────────┐ │ Tous les volumes                                   │
│ │ 🔍 Search...      │ │ ┌───────────────────────────────────────────────┐  │
│ └───────────────────────┘ │ │ Nom          │Type    │Size │Attached to│Stat│  │
│                           │ ├──────────────┼────────┼─────┼───────────┼────┤  │
│ ● Tous les volumes (12)   │ │ vol-db-prod  │HighSpd │200GB│ db-prod-01│ 🟢 │  │
│ ○ vol-db-prod        💾   │ │ vol-web-data │Classic │100GB│ web-prod-01│🟢 │  │
│ ○ vol-web-data       💾   │ │ vol-logs     │Classic │500GB│ logs-srv  │ 🟢 │  │
│ ○ vol-logs           💾   │ │ vol-backup   │Classic │200GB│ (detached)│ ⚪ │  │
│ ○ vol-backup         💾   │ │ vol-test     │Classic │50GB │ test-srv  │ 🟢 │  │
│ ○ vol-test           💾   │ └───────────────────────────────────────────────┘  │
│ ...                       │                                                     │
└───────────────────────────┴─────────────────────────────────────────────────────┘
```

## STRUCTURE SIDECAR
- NAV3: [Object Storage] [Block Storage] [Cold Archive] [Snapshots]
- Project: Selecteur de project
- Region: Selecteur de region (optionnel)
- [Search...]
- Tous les volumes (ALL en premier)
- Liste des volumes individuels avec icone type
