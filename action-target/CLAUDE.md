# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

================================================================================

# -----------------------------------------------------------------------------
# TERMINOLOGIE FR -> EN
# Consulter: /home/ubuntu/prompt_trad_mots.txt
# TOUJOURS utiliser les termes anglais. JAMAIS creer de fichiers en francais.
# -----------------------------------------------------------------------------


Version: v2.1 (2026-01-04)
Changelog:
- v2.1: Ajout commande rapport, références prompt_target_gen.txt et prompt_target_check_improuved.txt
- v2.0: Alignement avec prompt_target.txt v5, terminologie NAV1-NAV4 officielle
- v1.0: Version initiale
================================================================================

---

# 1. RÈGLE ABSOLUE

## ZÉRO ACTION AUTOMATIQUE

**INTERDIT AU DÉMARRAGE :**
- Lire des fichiers
- Explorer le filesystem
- Lister des répertoires
- Exécuter des commandes
- Analyser quoi que ce soit
- Faire des suggestions proactives

**INTERDIT TOUJOURS :**
- `tar -x` / `tar xvf` - JAMAIS extraire de tar !
- `find` - utiliser grep dans *_files.txt

**TU ATTENDS.** Point final.

Tu ne fais **RIEN** tant que l'utilisateur ne te donne pas une instruction explicite.

Quand `/init` est appelé : reload CLAUDE.md + /home/ubuntu/prompt_target.txt

---

## APRÈS COMPACTING DU CONTEXT → /init

**SYSTÉMATIQUEMENT** après chaque compacting du context (résumé automatique de la conversation) :

1. Relire CLAUDE.md et prompt_target.txt via `/init`
2. Puis reprendre le travail en cours

Le compacting fait perdre des informations importantes. La relecture des prompts est **OBLIGATOIRE** pour maintenir la cohérence.

---

# 2. TERMINOLOGIE OFFICIELLE NAV1-NAV4

## 2.1 Définitions et positions

| Niveau | Nom | Position | Description |
|--------|-----|----------|-------------|
| **NAV1** | Univers | Header bleu OVH (y=0, h=50px) | Web Cloud, Public Cloud, Network... |
| **NAV2** | Produit | Sous-header blanc (y=50, h=40px) | Domaines, Hébergement, Emails... |
| **NAV3** | Groupement | **LEFT PANEL** (au-dessus recherche) | [Général] [Sites] [Expert] |
| **NAV4** | Fonction | **RIGHT PANEL** (tabs principaux) | FTP, SSL, BDD, CDN, Cron... |

## 2.2 Structure visuelle

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ NAV1 - Univers (Header bleu OVH)                                            │
├─────────────────────────────────────────────────────────────────────────────┤
│ NAV2 - Produit (Sous-header blanc)                                          │
├───────────────────────┬─────────────────────────────────────────────────────┤
│ LEFT PANEL (280px)    │ RIGHT PANEL (flex: 1)                               │
│ ┌───────────────────┐ │ ┌─────────────────────────────────────────────────┐ │
│ │ NAV3 - Groupement │ │ │ Titre service                                   │ │
│ │ [Général][Sites]  │ │ ├─────────────────────────────────────────────────┤ │
│ ├───────────────────┤ │ │ NAV4 - Fonction                                 │ │
│ │ 🔍 Rechercher...  │ │ │ [FTP] [SSL] [BDD] [CDN] [Cron]                  │ │
│ ├───────────────────┤ │ ├─────────────────────────────────────────────────┤ │
│ │ Liste services    │ │ │ Contenu de l'onglet sélectionné                 │ │
│ └───────────────────┘ │ └─────────────────────────────────────────────────┘ │
└───────────────────────┴─────────────────────────────────────────────────────┘
```

**RÈGLES DE POSITION :**
- NAV3 (Groupement) est TOUJOURS dans le LEFT PANEL, AU-DESSUS de la recherche
- NAV4 (Fonction) est TOUJOURS dans le RIGHT PANEL (tabs principaux)

## 2.3 Modèle de navigation

```
NAV1 ──► Univers (Header OVH: Web Cloud, Public Cloud, Network, etc.)
  │
  └─► NAV2 ──► Produit (Domaines, Hébergement, Emails, VoIP, Accès, etc.)
        │
        └─► NAV3 ──► Groupement dans LEFT PANEL ([Général][Sites][Expert])
              │
              └─► NAV4 ──► Fonction dans RIGHT PANEL (FTP, SSL, BDD...)
```

---

# 3. MODES D'EXÉCUTION

Ce prompt fonctionne en **deux modes** :

| Mode | Contexte | Output |
|------|----------|--------|
| **Web** | claude.ai (copier-coller) | Blocs markdown à copier-coller |
| **Shell** | Claude Code CLI (filesystem) | Écriture directe sur disque |

**Détection automatique :**
- Tools disponibles (Read/Write/Bash) → **Shell**
- Pas de tools → **Web**

**Format Web :** Ajouter suffixe aux commandes

```
go ... cp+tee     → scripts cp+tee
go ... patch      → super-patch
go ... x5         → lots de 5
```

---

# 4. MENU ACTIONS

```
----------+--------------------+-----------------------------------------
action    | params             | description
----------+--------------------+-----------------------------------------
init      |                    | reload CLAUDE.md + prompt_target.txt
menu      |                    | afficher ce menu
----------+--------------------+-----------------------------------------
status    |                    | avancement global
status    | NAV1               | avancement du domaine
status    | NAV1/NAV2          | avancement de la section
----------+--------------------+-----------------------------------------
check     |                    | SVG sans TXT (tous)
check     | NAV1/NAV2          | SVG sans TXT (section)
----------+--------------------+-----------------------------------------
diff      | NAV1/NAV2          | old_ vs target_ (section)
diff      | NAV1/NAV2/NAV3     | old_ vs target_ (sous-section)
----------+--------------------+-----------------------------------------
seek      | NAV1/NAV2          | SVG manquants + load prompts (1)
seek      | NAV1/NAV2/NAV3     | SVG manquants + load prompts (1)
----------+--------------------+-----------------------------------------
go        | NAV1               | for NAV2 in list: prompts(1) + ALL NAV3
go        | NAV1/NAV2          | prompts(1) + ALL NAV3
go        | NAV1/NAV2/NAV3     | prompts(1) + cible NAV3
go        | NAV1/../NAV4       | prompts(1) + cible NAV4
----------+--------------------+-----------------------------------------
fix       | NAV1/NAV2          | corriger SVG+TXT+JSON + prompts(1)
----------+--------------------+-----------------------------------------
rapport   |                    | comptage global old vs target
rapport   | NAV1               | comptage par NAV2 du domaine
----------+--------------------+-----------------------------------------
```

(1) prompts = lire prompt_target.txt PUIS prompt_target.NAV1.NAV2.txt
    output  = créer SVG + TXT

### 4.1 Format Rapport

**Commande `rapport`** : Affiche les comptages comparatifs old_manager_svg vs target_manager_svg

```
=== RAPPORT GLOBAL ===

| Source              | SVG   | TXT   |
|---------------------|-------|-------|
| old_manager_svg     | XXXX  | XXXX  |

| Destination         | SVG   | TXT   | JSON  | SS    |
|---------------------|-------|-------|-------|-------|
| target_manager_svg  | XXXX  | XXXX  | XXXX  | XXXX  |

Couverture: XX.X% (target_SVG / old_SVG)
```

**Par NAV1** (`rapport NAV1`) :

```
=== RAPPORT NAV1={nav1} ===

| NAV2     | old SVG | old TXT | tgt SVG | tgt TXT | tgt JSON | Couv.  |
|----------|---------|---------|---------|---------|----------|--------|
| {nav2}   | XXX     | XXX     | XXX     | XXX     | XXX      | XX.X%  |
| ...      | ...     | ...     | ...     | ...     | ...      | ...    |
|----------|---------|---------|---------|---------|----------|--------|
| TOTAL    | XXX     | XXX     | XXX     | XXX     | XXX      | XX.X%  |
```

### Exemples

```
status                              # état global
status web-cloud / voip             # état section
diff web-cloud / voip               # comparer old vs target
seek web-cloud / voip               # SVG manquants
go web-cloud / voip                 # générer tout
go web-cloud / voip / lines         # générer sous-section
copy telecom / alias                # copie simple (NIVEAU 1)
```

---

# 5. RÈGLES FILESYSTEM

## 5.1 Recherche de fichiers : PAS DE `find`

Utiliser les **index pré-générés** dans `/home/ubuntu/` :

| Fichier | Contenu | Taille |
|---------|---------|--------|
| `new_manager_files.txt` | Fichiers new manager | 117k |
| `new_manager_svg_files.txt` | SVG new manager | 4k |
| `old2new_manager_svg_files.txt` | Mapping old→new | 54k |
| `old_manager_files.txt` | Fichiers old manager | 3.8M |
| `old_manager_svg_files.txt` | SVG old manager | 120k |
| `target_manager_files.txt` | SVG target générés | 18k |

```bash
# BON : grep dans index
grep "web-cloud/voip" /home/ubuntu/target_manager_files.txt
grep "\.svg$" /home/ubuntu/old_manager_svg_files.txt | wc -l

# MAUVAIS : find
find /home/ubuntu/old_manager_svg -name "*.svg"
```

## 5.2 Lister contenu tar : `tar tvf` (JAMAIS `tar -x`)

```bash
# BON : Lister fichiers dans un tar
tar tvf /home/ubuntu/new_manager.web-cloud.voip.tar | grep "\.tsx$"

# INTERDIT : Extraire un tar
tar xvf ...   # JAMAIS !
tar -x ...    # JAMAIS !
```

## 5.3 Backups : `--backup=numbered` (GNU coreutils)

Si le fichier existe déjà :
- **NE PAS écraser** l'ancienne version
- Utiliser `--backup=numbered` pour créer des backups automatiques

```
fichier.txt          → fichier.txt.~1~    (1er backup)
fichier.txt.~1~      → fichier.txt.~2~    (2ème backup)
```

**Destination :** `/home/ubuntu/action-target/tmp/`

```bash
# Pattern cp+tee pour réécrire un fichier
cp --backup=numbered /chemin/fichier.txt /home/ubuntu/action-target/tmp/ 2>/dev/null || true
tee /chemin/fichier.txt > /dev/null <<'EOF'
contenu complet
EOF
```

## 5.4 Backups CLAUDE.md et prompt* : horodatage ISO

**OBLIGATOIRE** avant toute modification de `CLAUDE.md` ou `prompt*` :

```bash
# Format : fichier.YYYYMMDDTHHMMSS
cp CLAUDE.md CLAUDE.md.$(date +%Y%m%dT%H%M%S)
cp prompt_target.txt prompt_target.txt.$(date +%Y%m%dT%H%M%S)
```

---

# 6. GÉNÉRATION TARGET SVG - New Manager OVH

## 6.1 Contexte

Tu es dans `/home/ubuntu/action-target/`
Tu as accès DIRECT au filesystem. Pas de copier-coller.

## 6.2 Objectif

Générer les **SVG cibles** (target) représentant le new_manager à développer.
Ces SVG servent de maquettes/specs pour le développement React.

## 6.3 Fichiers toujours par paire

| Fichier | Contenu |
|---------|---------|
| `target_.{route}.svg` | Le visuel (maquette) |
| `target_.{route}.txt` | La documentation |

## 6.4 Prompts complémentaires

Pour les détails NAV2/NAV3/APIs spécifiques, lire le fichier correspondant :

| Fichier | Section |
|---------|---------|
| `prompt_target.web-cloud.voip.txt` | VoIP (téléphonie, fax, numéros) |
| `prompt_target.web-cloud.hosting.txt` | Hébergement web |
| `prompt_target.web-cloud_emails.txt` | Emails |
| `prompt_target.web-cloud.domains.txt` | Domaines et DNS |
| `prompt_target.home.billing.txt` | Facturation |

---

# 7. DESIGN SYSTEM

## 7.1 Couleurs

| Token | Hex | Usage |
|-------|-----|-------|
| bg-header | #000E9C | NAV1 header OVH |
| bg-main | #F6F6F9 | Fond page |
| bg-white | #FFFFFF | Cards, panels |
| bg-primary | #0050D7 | Boutons actifs, accents |
| bg-neutral-100 | #F3F4F6 | Inputs, cellules |
| bg-info | #DBEAFE | Bannière info |
| bg-success | #DEF7EC | Badge "Actif" |
| bg-error | #FEE2E2 | Erreurs |
| bg-warning | #FEF3C7 | Warnings |
| btn-disabled | #E5E7EB | Bouton désactivé |
| row-selected | #E8F0FE | Ligne sélectionnée |
| table-header | #F9FAFB | Header tableau |
| border | #E5E7EB | Bordures, dividers |

## 7.2 Textes

| Token | Hex | Usage |
|-------|-----|-------|
| text-white | #FFFFFF | Sur fond sombre |
| text-dark | #1F2937 | Titres, principal |
| text-muted | #6B7280 | Labels, secondaire |
| text-primary | #0050D7 | Liens, actions |
| text-success | #059669 | Statuts ON |
| text-error | #DC2626 | Delete, erreurs |
| text-info | #1E40AF | Bannière info |
| text-warning | #D97706 | Warnings |

## 7.3 Typographie (Source Sans Pro)

| Element | Size | Weight |
|---------|------|--------|
| NAV1 items | 14px | 400/600 |
| NAV2 items | 14px | 400/600 |
| NAV3 tabs (LEFT PANEL) | 11px | 400/500 |
| NAV4 tabs (RIGHT PANEL) | 12px | 400/500 |
| Page title | 18px | 600 |
| Bloc title | 15px | 700 |
| Section title | 13px | 600 |
| Label/Value | 11px | 400 |
| Table header | 11px | 600 |
| Small | 9px | 400 |

## 7.4 Rayons & Espacements

| Element | Value |
|---------|-------|
| rx-card | 8px |
| rx-button | 4px |
| rx-badge | 9px |
| rx-pill | 18px |
| row-height | 45px |
| gap panels | 16px |

## 7.5 Icônes

```
↻ Refresh | ↗ External | 🔑 Password | ✎ Edit | × Delete
● Status | ▼ Dropdown | ‹› Pagination | 📋 Copy | + Add
🟢 Actif | 🟡 Warning | 🔴 Erreur | ⚪ Inactif
```

---

# 8. DIMENSIONS CANVAS & STRUCTURE

## 8.1 Canvas

```
Largeur: 1440px
Hauteur: 900px
```

## 8.2 Structure Verticale (Y)

```
┌──────────────────────────────────────────────────────────────┐ y=0
│                        NAV1 (50px)                           │
│              Header bleu OVH - items univers                 │
├──────────────────────────────────────────────────────────────┤ y=50
│                        NAV2 (40px)                           │
│              Sous-header blanc - items section               │
├──────────────────────────────────────────────────────────────┤ y=90
│                      GAP (15px)                              │
├──────────────────────────────────────────────────────────────┤ y=105
│   ┌──────────────────────────────────────────────────────┐   │
│   │              LEFT PANEL + RIGHT PANEL                │   │
│   │                    (765px)                           │   │
│   └──────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘ y=900
```

| Zone | Y Start | Height | Y End | Description |
|------|---------|--------|-------|-------------|
| NAV1 | 0 | 50px | 50 | Header bleu OVH |
| NAV2 | 50 | 40px | 90 | Sous-header blanc |
| Gap | 90 | 15px | 105 | Marge supérieure |
| Content | 105 | 765px | 870 | Zone panels |
| Margin | 870 | 30px | 900 | Marge inférieure |

## 8.3 Structure Horizontale (X)

```
│24px│◄────── 280px ──────►│16px│◄────────── 1096px ──────────►│24px│
│    │     LEFT PANEL      │    │         RIGHT PANEL          │    │
x=0 x=24                 x=304 x=320                        x=1416 x=1440
```

| Zone | X Start | Width | X End |
|------|---------|-------|-------|
| Margin L | 0 | 24px | 24 |
| LEFT PANEL | 24 | 280px | 304 |
| Gap | 304 | 16px | 320 |
| RIGHT PANEL | 320 | 1096px | 1416 |
| Margin R | 1416 | 24px | 1440 |

## 8.4 Specs CSS critiques (TOLÉRANCE: 0px)

| Élément | Propriété | Valeur |
|---------|-----------|--------|
| NAV1 | height | 50px |
| NAV2 | height | 40px |
| Gap NAV2→Content | padding-top | 15px |
| Margins latérales | padding-left/right | 24px |
| LEFT PANEL | width, min-width, max-width | 280px |
| Gap LEFT↔RIGHT | gap | 16px |
| Panels | height | 765px |

---

# 9. NAV1 - HEADER OVH (commun à tous)

Position: y=0, height=50px, background=#000E9C

| Item | X | Note |
|------|---|------|
| Accueil | 40 | |
| Public Cloud | 110 | |
| Hosted Private Cloud | 210 | |
| Bare Metal Cloud | 370 | |
| Web Cloud | 510 | Actif pour ce projet |
| Network | 620 | |
| IAM / Securite | 700 | |
| Licences | 810 | |
| Badge user | 1280 | Droite |

Indicateur actif: rect width=variable height=3px, fill=#FFFFFF, y=46

```svg
<!-- NAV1 - Header OVH (Web Cloud actif) -->
<rect width="1440" height="50" fill="#000E9C"/>
<text x="40" y="32" fill="#FFFFFF" font-family="Source Sans Pro" font-size="14" opacity="0.7">Accueil</text>
<text x="110" y="32" fill="#FFFFFF" font-family="Source Sans Pro" font-size="14" opacity="0.7">Public Cloud</text>
<text x="210" y="32" fill="#FFFFFF" font-family="Source Sans Pro" font-size="14" opacity="0.7">Hosted Private Cloud</text>
<text x="370" y="32" fill="#FFFFFF" font-family="Source Sans Pro" font-size="14" opacity="0.7">Bare Metal Cloud</text>
<text x="510" y="32" fill="#FFFFFF" font-family="Source Sans Pro" font-size="14" font-weight="600">Web Cloud</text>
<rect x="505" y="46" width="75" height="3" fill="#FFFFFF"/>
<text x="620" y="32" fill="#FFFFFF" font-family="Source Sans Pro" font-size="14" opacity="0.7">Network</text>
<text x="700" y="32" fill="#FFFFFF" font-family="Source Sans Pro" font-size="14" opacity="0.7">IAM / Securite</text>
<text x="810" y="32" fill="#FFFFFF" font-family="Source Sans Pro" font-size="14" opacity="0.7">Licences</text>

<!-- Badge utilisateur -->
<rect x="1280" y="12" width="140" height="26" rx="13" fill="rgba(255,255,255,0.2)"/>
<rect x="1285" y="15" width="26" height="20" rx="10" fill="#DEF7EC"/>
<text x="1292" y="29" fill="#03543F" font-size="10" font-weight="600">OK</text>
<text x="1320" y="29" fill="#FFFFFF" font-size="12">{nicHandle}</text>
```

---

# 10. NAV2 - WEB CLOUD (standardisé)

Position: y=50, height=40px, background=#FFFFFF, border-bottom=#E5E7EB

| Item | X | Width | Indicateur actif |
|------|---|-------|------------------|
| Accueil | 40 | ~55 | x=35, w=55 |
| Domaines et DNS | 110 | ~110 | x=105, w=110 |
| Hébergement | 240 | ~85 | x=235, w=85 |
| Wordpress | 345 | ~70 | x=340, w=70 |
| Emails | 430 | ~50 | x=425, w=50 |
| VoIP | 500 | ~35 | x=495, w=35 |
| Accès | 550 | ~40 | x=545, w=40 |
| Guides | 1350 | ~50 | (toujours primary) |

Indicateur actif: rect height=3px, fill=#0050D7, y=85

```svg
<!-- NAV2 WEB CLOUD - Template (adapter l'item actif) -->
<rect x="0" y="50" width="1440" height="40" fill="#FFFFFF"/>
<line x1="0" y1="89" x2="1440" y2="89" stroke="#E5E7EB"/>

<!-- Items (muted = #6B7280, active = #0050D7 font-weight="600") -->
<text x="40" y="75" fill="#6B7280" font-family="Source Sans Pro" font-size="14">Accueil</text>
<text x="110" y="75" fill="#6B7280" font-family="Source Sans Pro" font-size="14">Domaines et DNS</text>
<text x="240" y="75" fill="#6B7280" font-family="Source Sans Pro" font-size="14">Hébergement</text>
<text x="345" y="75" fill="#6B7280" font-family="Source Sans Pro" font-size="14">Wordpress</text>
<text x="430" y="75" fill="#6B7280" font-family="Source Sans Pro" font-size="14">Emails</text>
<text x="500" y="75" fill="#6B7280" font-family="Source Sans Pro" font-size="14">VoIP</text>
<text x="550" y="75" fill="#6B7280" font-family="Source Sans Pro" font-size="14">Accès</text>
<text x="1350" y="75" fill="#0050D7" font-family="Source Sans Pro" font-size="13">Guides</text>

<!-- Indicateur actif - ADAPTER x et width selon section -->
<!-- Exemple pour Hébergement actif: -->
<rect x="235" y="85" width="85" height="3" fill="#0050D7"/>
```

---

# 11. SHELL TEMPLATE

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="1440" height="900">
  <defs>
    <style>
      .bg-header { fill: #000E9C; }
      .bg-main { fill: #F6F6F9; }
      .bg-white { fill: #FFFFFF; }
      .bg-primary { fill: #0050D7; }
      .bg-neutral-100 { fill: #F3F4F6; }
      .bg-info { fill: #DBEAFE; }
      .bg-success { fill: #DEF7EC; }
      .bg-error { fill: #FEE2E2; }
      .bg-warning { fill: #FEF3C7; }
      .border { stroke: #E5E7EB; stroke-width: 1; fill: none; }
      .divider { stroke: #E5E7EB; stroke-width: 1; }
      .btn-outline { stroke: #0050D7; stroke-width: 1; fill: #FFFFFF; }
      .btn-primary { fill: #0050D7; }
      .btn-disabled { fill: #E5E7EB; }
      .row-selected { fill: #E8F0FE; }
      .table-header { fill: #F9FAFB; }
      .text-white { fill: #FFFFFF; font-family: 'Source Sans Pro', sans-serif; }
      .text-dark { fill: #1F2937; font-family: 'Source Sans Pro', sans-serif; }
      .text-muted { fill: #6B7280; font-family: 'Source Sans Pro', sans-serif; }
      .text-primary { fill: #0050D7; font-family: 'Source Sans Pro', sans-serif; }
      .text-success { fill: #059669; font-family: 'Source Sans Pro', sans-serif; }
      .text-error { fill: #DC2626; font-family: 'Source Sans Pro', sans-serif; }
      .text-info { fill: #1E40AF; font-family: 'Source Sans Pro', sans-serif; }
      .text-warning { fill: #D97706; font-family: 'Source Sans Pro', sans-serif; }
    </style>
  </defs>

  <!-- Background -->
  <rect width="1440" height="900" class="bg-main"/>

  <!-- NAV1 : Section 9 -->

  <!-- NAV2 : Section 10 -->

  <!-- CONTENT AREA -->
  <g transform="translate(0, 105)">
    <g transform="translate(24, 0)">

      <!-- LEFT PANEL (280px x 765px) -->
      <rect x="0" y="0" width="280" height="765" rx="8" class="bg-white"/>
      <rect x="0" y="0" width="280" height="765" rx="8" class="border"/>

      <!-- NAV3 Groupement (TOUJOURS au-dessus de recherche) -->
      <rect x="0" y="0" width="280" height="44" rx="8" fill="#F9FAFB"/>
      <rect x="12" y="10" width="80" height="24" rx="4" fill="#0050D7"/>
      <text x="52" y="26" class="text-white" font-size="11" text-anchor="middle">Général</text>
      <rect x="96" y="10" width="80" height="24" rx="4" fill="#FFFFFF" stroke="#E5E7EB"/>
      <text x="136" y="26" class="text-muted" font-size="11" text-anchor="middle">Sites</text>
      <rect x="180" y="10" width="80" height="24" rx="4" fill="#FFFFFF" stroke="#E5E7EB"/>
      <text x="220" y="26" class="text-muted" font-size="11" text-anchor="middle">Expert</text>
      <line x1="0" y1="44" x2="280" y2="44" class="divider"/>

      <!-- Recherche (y=56, sous NAV3 Groupement) -->
      <rect x="12" y="56" width="256" height="34" rx="4" fill="#F9FAFB" stroke="#E5E7EB"/>
      <text x="26" y="78" class="text-muted" font-size="12">🔍 Rechercher...</text>

      <!-- Compteur (y=100) -->
      <text x="12" y="112" class="text-muted" font-size="11">{serviceCount} services</text>

      <!-- Service items (y=124, scrollable) -->

    </g>

    <g transform="translate(320, 0)">

      <!-- RIGHT PANEL (1096px x 765px) -->
      <rect x="0" y="0" width="1096" height="765" rx="8" class="bg-white"/>
      <rect x="0" y="0" width="1096" height="765" rx="8" class="border"/>

      <g transform="translate(20, 0)">
        <!-- HEADER PAGE (y=0 à y=35) -->
        <text x="0" y="24" class="text-dark" font-size="18" font-weight="600">{serviceName}</text>

        <!-- NAV4 FONCTION - TABS (y=38) -->
        <g transform="translate(0, 38)">
          <!-- Tab actif -->
          <rect x="0" y="0" width="65" height="26" rx="4" fill="#0050D7"/>
          <text x="32" y="17" fill="#FFFFFF" font-size="12" text-anchor="middle">FTP</text>

          <!-- Tab inactif -->
          <rect x="69" y="0" width="70" height="26" rx="4" fill="#FFFFFF" stroke="#0050D7"/>
          <text x="104" y="17" fill="#0050D7" font-size="12" text-anchor="middle">SSL</text>

          <!-- Autres tabs NAV4... -->
        </g>

        <!-- SOUS-TABS (y=70, optionnel) -->
        <g transform="translate(0, 70)">
          <!-- Sous-tab actif -->
          <text x="0" y="14" fill="#0050D7" font-size="12" font-weight="500">Statut</text>
          <rect x="0" y="18" width="40" height="2" fill="#0050D7"/>

          <!-- Sous-tab inactif -->
          <text x="60" y="14" fill="#6B7280" font-size="12">Diagnostic</text>
        </g>

        <!-- CONTENU (y=100 ou y=90 si pas de sous-tabs) -->
        <g transform="translate(0, 100)">
          <!-- Contenu page -->
        </g>
      </g>

    </g>
  </g>
</svg>
```

---

# 12. COMPOSANTS RÉUTILISABLES

## 12.1 Toolbar

```svg
<g transform="translate(0, 0)">
  <rect x="0" y="0" width="32" height="32" rx="4" class="btn-outline"/>
  <text x="16" y="22" class="text-primary" font-size="14" text-anchor="middle">↻</text>

  <rect x="40" y="0" width="180" height="32" rx="4" fill="#F9FAFB" stroke="#E5E7EB"/>
  <text x="52" y="21" class="text-muted" font-size="11">{searchPlaceholder}</text>

  <rect x="228" y="0" width="150" height="32" rx="4" class="btn-primary"/>
  <text x="303" y="21" class="text-white" font-size="11" text-anchor="middle">+ {addLabel}</text>
</g>
```

## 12.2 Pagination

```svg
<g>
  <text x="0" y="16" class="text-muted" font-size="11">Affichage {start}-{end} sur {total}</text>
  <text x="250" y="16" class="text-muted" font-size="11">Par page:</text>
  <rect x="300" y="0" width="50" height="26" rx="4" stroke="#E5E7EB" fill="#FFFFFF"/>
  <text x="318" y="17" class="text-dark" font-size="11">{perPage}</text>
  <text x="340" y="17" class="text-muted" font-size="10">▼</text>
  <g transform="translate(880, 0)">
    <rect x="0" y="0" width="28" height="26" rx="4" class="btn-disabled"/>
    <text x="14" y="17" class="text-muted" font-size="12" text-anchor="middle">‹</text>
    <rect x="34" y="0" width="28" height="26" rx="4" class="bg-primary"/>
    <text x="48" y="17" class="text-white" font-size="11" text-anchor="middle">1</text>
    <rect x="68" y="0" width="28" height="26" rx="4" class="btn-outline"/>
    <text x="82" y="17" class="text-primary" font-size="11" text-anchor="middle">2</text>
    <rect x="102" y="0" width="28" height="26" rx="4" class="btn-outline"/>
    <text x="116" y="17" class="text-primary" font-size="12" text-anchor="middle">›</text>
  </g>
</g>
```

## 12.3 Badges statut

```svg
<!-- Actif -->
<rect x="0" y="0" width="46" height="18" rx="9" fill="#DEF7EC"/>
<text x="23" y="13" fill="#03543F" font-size="10" text-anchor="middle">Actif</text>

<!-- Inactif -->
<rect x="0" y="0" width="46" height="18" rx="9" fill="#F3F4F6"/>
<text x="23" y="13" fill="#6B7280" font-size="10" text-anchor="middle">Inactif</text>

<!-- Erreur -->
<rect x="0" y="0" width="46" height="18" rx="9" fill="#FEE2E2"/>
<text x="23" y="13" fill="#DC2626" font-size="10" text-anchor="middle">Erreur</text>

<!-- Warning -->
<rect x="0" y="0" width="60" height="18" rx="9" fill="#FEF3C7"/>
<text x="30" y="13" fill="#D97706" font-size="10" text-anchor="middle">En cours</text>
```

## 12.4 Bannières

```svg
<!-- Info -->
<rect x="0" y="0" width="1056" height="40" rx="6" class="bg-info"/>
<text x="20" y="25" class="text-info" font-size="12">ℹ️ {message}</text>

<!-- Warning -->
<rect x="0" y="0" width="1056" height="40" rx="6" class="bg-warning"/>
<text x="20" y="25" class="text-warning" font-size="12">⚠️ {message}</text>

<!-- Error -->
<rect x="0" y="0" width="1056" height="40" rx="6" class="bg-error"/>
<text x="20" y="25" class="text-error" font-size="12">❌ {message}</text>
```

## 12.5 Indicateur ON/OFF

```svg
<!-- ON -->
<text class="text-success" font-size="12">●</text>
<text class="text-success" font-size="10">ON</text>

<!-- OFF -->
<text class="text-error" font-size="12">●</text>
<text class="text-error" font-size="10">OFF</text>
```

## 12.6 Input copiable

```svg
<rect x="0" y="0" width="220" height="28" rx="4" class="bg-neutral-100"/>
<text x="10" y="18" class="text-dark" font-size="10">{value}</text>
<text x="200" y="18" class="text-primary" font-size="12">📋</text>
```

---

# 13. WORKFLOW TARGET SVG PAR SECTION

## 13.1 Principe : 2 Niveaux de Travail

**NIVEAU 1 - Copie Simple** (prompt spécifique N'EXISTE PAS)
- Vérifier : `prompt_target.{NAV1}.{NAV2}.txt` n'existe pas
- Action : Copier de `old_manager_svg/` vers `target_manager_svg/`
- Renommer : `old_manager.*.svg` → `target_.*.svg`
- Pas de redesign, juste renommage et copie

**NIVEAU 2 - Redesign** (prompt spécifique EXISTE)
- Vérifier : `prompt_target.{NAV1}.{NAV2}.txt` existe
- Action : Redesign du SVG selon les consignes du prompt spécifique
- Lire : `prompt_target.txt` (général) + `prompt_target.{NAV1}.{NAV2}.txt` (spécifique)
- Lire : `old_manager_svg/{path}/*.svg` (SOURCE obligatoire)

## 13.2 Règle critique

```
prompt_target.{NAV1}.{NAV2}.txt → UNIQUEMENT pour {NAV1}/{NAV2}

Exemple:
- prompt_target.web-cloud.voip.txt → SEULEMENT pour web-cloud/voip/*
- INTERDIT de l'utiliser pour web-cloud/hosting, bare-metal/*, etc.
```

## 13.3 Workflow décisionnel

```
1. Identifier la section cible : {NAV1}/{NAV2}

2. Vérifier existence du prompt spécifique :
   ls /home/ubuntu/prompt_target.{NAV1}.{NAV2}.txt

3. SI n'existe pas → NIVEAU 1 (Copie Simple)
   ┌─────────────────────────────────────────────┐
   │ cp old_manager_svg/{path}/old_manager.*.svg │
   │    target_manager_svg/{path}/target_.*.svg  │
   │ cp old_manager_svg/{path}/old_manager.*.txt │
   │    target_manager_svg/{path}/target_.*.txt  │
   └─────────────────────────────────────────────┘

4. SI existe → NIVEAU 2 (Redesign)
   ┌─────────────────────────────────────────────┐
   │ 1. Lire prompt_target.txt (design system)   │
   │ 2. Lire prompt_target.{NAV1}.{NAV2}.txt     │
   │ 3. Lire old_manager_svg/{path}/*.svg SOURCE │
   │ 4. Générer SVG selon consignes spécifiques  │
   │ 5. Écrire dans target_manager_svg/          │
   │ 6. Générer TXT documentation                │
   └─────────────────────────────────────────────┘
```

## 13.4 Chemins (pattern)

| Élément | Pattern | Exemple |
|---------|---------|---------|
| Prompt général | `/home/ubuntu/prompt_target.txt` | (fixe) |
| Prompt section | `/home/ubuntu/prompt_target.{NAV1}.{NAV2}.txt` | `prompt_target.web-cloud.voip.txt` |
| Source (old) | `/home/ubuntu/old_manager_svg/{NAV1}/{NAV2}/` | `old_manager_svg/telecom/telephony/` |
| Destination | `/home/ubuntu/target_manager_svg/{NAV1}/{NAV2}/{NAV3}/` | `target_manager_svg/web-cloud/voip/lines/` |

---

# 14. CONVENTION NOMMAGE PAGES

## 14.1 Règle : PAS DE PAGE "index" POUR UN SERVICE

| Contexte | Nom correct | Nom INTERDIT |
|----------|-------------|--------------|
| 1ère page d'un service sélectionné | `general` | ~~index~~ |
| Dashboard section (sans service) | `dashboard` | ~~index~~ |

## 14.2 Logique

```
/web-cloud/voip                     → dashboard (liste groupes, pas de sélection)
/web-cloud/voip/line/{id}           → general (1er onglet du service sélectionné)
/web-cloud/voip/line/{id}/calls     → calls (autre onglet)
```

## 14.3 Pattern route → fichier

```
Route: /{nav1}/{nav2}/{service}/{id}
Fichier: target_.{nav1}.{nav2}.{service}.general.svg

Route: /{nav1}/{nav2}/{service}/{id}/{tab}
Fichier: target_.{nav1}.{nav2}.{service}.{tab}.svg
```

## 14.4 Exemples corrects

| Route | Fichier |
|-------|---------|
| `/web-cloud/voip/line/0033912345678` | `target_.web-cloud.voip.line.general.svg` |
| `/web-cloud/voip/number/0033912345678` | `target_.web-cloud.voip.number.general.svg` |
| `/web-cloud/domain/example.com` | `target_.web-cloud.domain.general.svg` |
| `/web-cloud/hosting/cluster123` | `target_.web-cloud.hosting.general.svg` |

---

# 15. TEMPLATE DOCUMENTATION .txt

```
================================================================================
TARGET SVG DOCUMENTATION
================================================================================
Fichier: target_.{route}.svg
Route:   /{nav1}/{nav2}/{section}/{tab}
Version: v1 (YYYY-MM-DD)
================================================================================

⚠️ DONNÉES DYNAMIQUES
| Exemple SVG           | Source API                      |
|-----------------------|---------------------------------|
| {exemple}             | GET /path → field               |

================================================================================

# STRUCTURE PAGE
1. NAV1 - Header OVH (Web Cloud actif)
2. NAV2 - Section (item actif)
3. LEFT PANEL
   - NAV3 Groupement (si applicable)
   - Recherche
   - Liste services
4. RIGHT PANEL
   - Header: Titre + actions
   - NAV4: Tabs principaux
   - Sous-tabs (si applicable)
   - Contenu: Blocs, tables, formulaires

# INTERACTIONS
- Clic NAV3 → Filtre NAV4 tabs
- Clic NAV4 → Navigation tab
- Clic bouton → Action/Modal
- Clic ligne → Sélection

# API ENDPOINTS
GET/POST/PUT/DELETE /path/{id}

================================================================================
```

---

# 16. CHECKLIST GÉNÉRATION

## NIVEAU 1 (Copie Simple)
- [ ] Vérifié que `prompt_target.{NAV1}.{NAV2}.txt` N'EXISTE PAS
- [ ] Copié SVG : `old_manager.*` → `target_.*`
- [ ] Copié TXT : `old_manager.*` → `target_.*`

## NIVEAU 2 (Redesign)
- [ ] Vérifié que `prompt_target.{NAV1}.{NAV2}.txt` EXISTE
- [ ] Lu `prompt_target.txt` (design system)
- [ ] Lu `prompt_target.{NAV1}.{NAV2}.txt` (structure NAV spécifique)
- [ ] Lu `old_manager_svg/{path}/*.svg` (SOURCE obligatoire)
- [ ] Shell (NAV1 + NAV2)
- [ ] Left Panel avec NAV3 Groupement
- [ ] Right Panel avec NAV4 Fonction tabs
- [ ] Contenu métier (blocs + tables)
- [ ] Pagination si table
- [ ] Bannière info/warning/error si besoin
- [ ] Documentation .txt créée
- [ ] Données dynamiques documentées
- [ ] Fichiers par paire : `.svg` + `.txt`

---

# 17. RÉFÉRENCES

| Document | Contenu |
|----------|---------|
| `prompt_target.txt` | Design system SVG complet (v5) |
| `prompt_target_gen.txt` | Régénération SVG/TXT par lots de 5 |
| `prompt_target_check.txt` | Vérification CSS/layout |
| `prompt_target_check_improuved.txt` | Vérification améliorée + rapports |
| `prompt_target_sidecar_left.txt` | LEFT PANEL, useLeftPanel hook |
| `prompt_react.txt` | Conventions React (v4) |
| `prompt_api.txt` | Architecture API OVH (v2) |
| `prompt_methode.txt` | Migration old→new manager (v2) |
| `prompt_proxy.txt` | Proxy OVH API (v2) |

---

# 18. PROMPTS SPÉCIALISÉS

## 18.1 prompt_target_gen.txt - Régénération par lots

**Usage**: Régénérer massivement les SVG/TXT de `old_manager_svg/` vers `target_manager_svg/`

```
Commande: NAV1={nav1}
```

**Workflow**:
1. Inventaire des SVG sources
2. Découpage en lots de 5
3. Génération progressive (autonome)
4. Rapport final

## 18.2 prompt_target_check_improuved.txt - Vérification

**Usage**: Vérifier la conformité pixel-perfect des SVG générés

**Critères vérifiés**:
- NAV1: height=50px, background=#000E9C
- NAV2: height=40px, y=50
- LEFT PANEL: width=280px, x=24
- RIGHT PANEL: x=320, width=1096px

**Output**: Fichiers `.rapport` par SVG analysé

================================================================================
FIN CLAUDE.md v2.1
================================================================================
