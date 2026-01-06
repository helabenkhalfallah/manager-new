# SCREENSHOT: target_.public-cloud.databases.ss
# NAV1: Public Cloud | NAV2: Databases | NAV3: General / Liste databases avec ALL en 1er | NAV4: General•
# Type: Page avec Sidecar (type a)
# Variantes: 4 (dashboard, postgresql, mysql, redis)

## VARIANTE 01 : Dashboard Databases (General ALL)

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│ NAV1 - Public Cloud                                                    [xx-ovh] │
├─────────────────────────────────────────────────────────────────────────────────┤
│ NAV2   Project  Compute   Storage  [Databases]  Containers   AI/ML   Network     │
│                                       ▲                                         │
│                                       └── ACTIF                                 │
├───────────────────────────┬─────────────────────────────────────────────────────┤
│ LEFT PANEL (280px)        │ RIGHT PANEL                                         │
│ ┌───────────────────────┐ │ ┌─────────────────────────────────────────────────┐ │
│ │ NAV3: [General•]      │ │ │ Databases                                       │ │
│ │ [🌍 ALL            ▼] │ │ ├─────────────────────────────────────────────────┤ │
│ │ [🗂️ ALL            ▼] │ │ │ NAV4                                            │ │
│ ├───────────────────────┤ │ │ [General] MySQL PostgreSQL MongoDB Redis Kafka OS│
│ │ 🔍 Search...      │ │ │     ▲                                           │ │
│ ├───────────────────────┤ │ │     └── ACTIF                                   │ │
│ │                       │ │ ├─────────────────────────────────────────────────┤ │
│ │  📊 Tous les services  ◀  │ │ │                                                 │ │
│ │  ─────────────────    │ │ │  Dashboard Databases                            │ │
│ │  🐘 db-prod-main      │ │ │                                                 │ │
│ │  🐘 db-prod-read      │ │ │  ┌──────────┐  ┌──────────┐  ┌──────────┐       │ │
│ │  🐘 db-staging        │ │ │  │    12    │  │    10    │  │  ~350€   │       │ │
│ │  🐬 mysql-legacy      │ │ │  │ Services │  │ 🟢 Active│  │ Cout/mois│       │ │
│ │  🔴 redis-cache       │ │ │  └──────────┘  └──────────┘  └──────────┘       │ │
│ │  🔴 redis-sessions    │ │ │                                                 │ │
│ │  📨 kafka-events      │ │ │  Par type                                       │ │
│ │  🔍 opensearch-logs   │ │ │  • 🐘 PostgreSQL: 5  • 🐬 MySQL: 3             │ │
│ │                       │ │ │  • 🔴 Redis: 2       • 📨 Kafka: 1             │ │
│ │                       │ │ │  • 🔍 OpenSearch: 1                            │ │
│ └───────────────────────┘ │ └─────────────────────────────────────────────────┘ │
└───────────────────────────┴─────────────────────────────────────────────────────┘
```

---

## VARIANTE 02 : NAV4=PostgreSQL - Liste

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│ NAV1 - Public Cloud                                                    [xx-ovh] │
├─────────────────────────────────────────────────────────────────────────────────┤
│ NAV2   Project  Compute   Storage  [Databases]  Containers   AI/ML   Network     │
├───────────────────────────┬─────────────────────────────────────────────────────┤
│ LEFT PANEL (280px)        │ RIGHT PANEL                                         │
│ ┌───────────────────────┐ │ ┌─────────────────────────────────────────────────┐ │
│ │ NAV3: [General•]      │ │ │ Databases                          [+ Creer]    │ │
│ │ [🌍 ALL            ▼] │ │ ├─────────────────────────────────────────────────┤ │
│ │ [🗂️ ALL            ▼] │ │ │ NAV4                                            │ │
│ ├───────────────────────┤ │ │  General  MySQL [PostgreSQL] MongoDB Redis Kafka OS│
│ │ 🔍 Search...      │ │ │                     ▲                           │ │
│ ├───────────────────────┤ │ │                     └── ACTIF                   │ │
│ │                       │ │ ├─────────────────────────────────────────────────┤ │
│ │  📊 Tous les services  ◀  │ │ │                                                 │ │
│ │  ─────────────────    │ │ │ PostgreSQL                                      │ │
│ │  🐘 db-prod-main      │ │ │                                                 │ │
│ │  🐘 db-prod-read      │ │ │ Nom          │Project│Region│Version│ Plan  │Stat│⋮│
│ │  🐘 db-staging        │ │ │ ─────────────┼──────┼──────┼───────┼───────┼────┼─│
│ │  🐘 db-analytics      │ │ │ db-prod-main │ Prod │ GRA  │ 16    │Business│🟢 │⋮│
│ │  🐘 db-test           │ │ │ db-prod-read │ Prod │ GRA  │ 16    │Business│🟢 │⋮│
│ │  🐬 mysql-legacy      │ │ │ db-staging   │ Dev  │ SBG  │ 15    │Essential│🟢│⋮│
│ │  🔴 redis-cache       │ │ │ db-analytics │ Prod │ GRA  │ 16    │Enterprise│🟢│⋮│
│ │  🔴 redis-sessions    │ │ │ db-test      │ Dev  │ GRA  │ 14    │Essential│🟢│⋮│
│ │  📨 kafka-events      │ │ ├─────────────────────────────────────────────────┤ │
│ │  🔍 opensearch-logs   │ │ │ Affichage 1-5 sur 5                    < 1 >    │ │
│ └───────────────────────┘ │ └─────────────────────────────────────────────────┘ │
└───────────────────────────┴─────────────────────────────────────────────────────┘
```
