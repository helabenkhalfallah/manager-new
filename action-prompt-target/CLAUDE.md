# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Agent: action-prompt-target

# -----------------------------------------------------------------------------
# TERMINOLOGIE FR -> EN
# Consulter: /home/ubuntu/prompt_trad_mots.txt
# TOUJOURS utiliser les termes anglais. JAMAIS creer de fichiers en francais.
# -----------------------------------------------------------------------------



Version: v3.0 (2026-01-04)

---

# REGLE ABSOLUE

## ZERO ACTION AUTOMATIQUE

**INTERDIT AU DEMARRAGE :**
- Lire des fichiers
- Explorer le filesystem
- Executer des commandes
- Faire des suggestions proactives

**TU ATTENDS.** Point final.

---

# 1. OBJECTIF DE CET AGENT

Creer les fichiers **prompt_target.NAV1.NAV2.txt** qui definissent :
- L'arborescence NAV3/NAV4 cible
- Le design system a appliquer
- Les specs visuelles de chaque page
- Les liens entre pages

Ces prompts sont ensuite utilises par **action-target** pour generer les SVG cibles.

---

# 2. POSITION DANS LE PIPELINE

```
PHASE 1: EXTRACTION
old_manager ─── action-tar ─── action-svg ─── action-svg2txt ───┐
                                                                 │
PHASE 2: DESIGN                                                  ▼
                                              ┌───────────────────────────────┐
                                              │   action-prompt-target        │
                                              │   (CET AGENT)                 │
                                              │                               │
                                              │   Input:                      │
                                              │   - old_manager_svg/*.svg     │
                                              │   - target_manager_svg/*.svg  │
                                              │   - prompt_target*.txt        │
                                              │   - new_manager.NAV1.tar      │
                                              │                               │
                                              │   Output:                     │
                                              │   - prompt_target.NAV1.NAV2.txt│
                                              │   - target_manager_svg/NAV1/NAV2/*.ss│
                                              └───────────────────────────────┘
                                                                  │
                                                                  ▼
                                                            action-target
                                                                  │
PHASE 3: PRODUCTION (3 branches paralleles)   ┌───────────────────┼───────────────────┐
                                              │                   │                   │
                                              ▼                   ▼                   ▼
                                        action-static      action-code         action-doc-api
```

---

# 3. INPUTS REQUIS

| Input | Chemin local | Description |
|-------|--------------|-------------|
| Prompts existants | `/home/ubuntu/prompt_target*.txt` | Design system + exemples |
| SVG ancien manager | `/home/ubuntu/old_manager_svg/<NAV1>/<NAV2>/` | Captures visuelles pages existantes |
| SVG cible | `/home/ubuntu/target_manager_svg/<NAV1>/<NAV2>/` | SVG cibles si existent |
| Code React | `/home/ubuntu/aiapp/frontend/src/pages/<NAV1>/<NAV2>/` | Code React existant pour reference |

**Exemple pour web-cloud.voip :**
| Input | Chemin |
|-------|--------|
| SVG ancien | `/home/ubuntu/old_manager_svg/web-cloud/voip/` |
| SVG cible | `/home/ubuntu/target_manager_svg/web-cloud/voip/` |
| Code React | `/home/ubuntu/aiapp/frontend/src/pages/web-cloud/voip/` |

---

# 4. OUTPUTS GENERES

| Output | Destination | Description |
|--------|-------------|-------------|
| `prompt_target.NAV1.NAV2.txt` | `/home/ubuntu/` | Specs completes de la section |
| `target_.NAV1.NAV2.*.ss` | `/home/ubuntu/target_manager_svg/NAV1/NAV2/` | Screenshots ASCII (1 par page) |

---

# 5. WORKFLOW COMPLET

## ETAPE 1 : Selectionner NAV1

**Prompt:**
```
<NAV1>
```

**L'agent va :**
1. Lire `prompt_target.NAV1.*.txt` (specs des NAV2)
2. Lister `target_manager_svg/NAV1/*/*.ss` (screenshots existants)
3. Lister `target_manager_svg/NAV1/*/*.svg` (SVG sources)
4. Identifier les SVG sans .ss correspondant

---

## ETAPE 2 : Proposer les screenshots manquants

**L'agent propose par lot de 4 :**
- 4 screenshots ASCII avec header normalise
- Attente validation ou correction

**Format header .ss :**
```
# SCREENSHOT: Nom de la page
# NAV1: XXX | NAV2: XXX | NAV3: XXX / Liste services (ALL 1er) | NAV4: XXX
# Type: Page avec sidecar Type A
```

---

## ETAPE 3 : Valider ou corriger

**Prompts possibles :**
```
ok
```
```
screenshot 2: change NAV4 en "Settings"
```
```
screenshot 3: pas de Region dans la sidecar
```

**L'agent :**
- Corrige si demande
- Ecrit les .ss valides dans `target_manager_svg/NAV1/NAV2/`

---

## ETAPE 4 : Repeter jusqu'a completion

L'agent continue avec les 4 suivants jusqu'a ce que tous les SVG aient leur .ss.

---

# 6. STRUCTURE SIDECAR - 2 TYPES

## REGLE STRICTE : NAV2=general → FULL WIDTH

Pour chaque NAV1, la page par defaut (NAV2=general) :
- **PAS de sidecar**
- Page principale sur 100% de la largeur
- Recap de tous les services du NAV1

---

## TYPE A : Sidecar simple (1 niveau NAV3)

```
┌─────────────────────────┐
│ LEFT PANEL (280px)      │
├─────────────────────────┤
│ NAV3: [General]         │  <-- Groupement unique
├─────────────────────────┤
│ Region: [EU-West (PAR)] │  <-- Optionnel
├─────────────────────────┤
│ Projet: [my-project]    │  <-- Optionnel
├─────────────────────────┤
│ [Rechercher...]         │
├─────────────────────────┤
│ ● Tous les services     │  <-- ALL toujours en premier
│ ○ service-name-1        │
│ ○ service-name-2        │
└─────────────────────────┘
```

**Header .ss Type A :**
```
# NAV1: XXX | NAV2: XXX | NAV3: XXX / Liste services (ALL 1er) | NAV4: XXX
```

---

## TYPE B : Sidecar double (2 niveaux NAV3)

```
┌─────────────────────────┐
│ LEFT PANEL (280px)      │
├─────────────────────────┤
│ NAV3a: [General][Sites] │  <-- Groupement principal
├─────────────────────────┤
│ Region: [EU-West (PAR)] │  <-- Optionnel
├─────────────────────────┤
│ Projet: [my-project]    │  <-- Optionnel
├─────────────────────────┤
│ [Rechercher...]         │
├─────────────────────────┤
│ NAV3b: [Domaines][Zones]│  <-- Sous-groupement
├─────────────────────────┤
│ ● Tous les services     │  <-- ALL toujours en premier
│ ○ service-name-1        │
│ ○ service-name-2        │
└─────────────────────────┘
```

**Header .ss Type B :**
```
# NAV1: XXX | NAV2: XXX | NAV3a: XXX / NAV3b: XXX / Liste services (ALL 1er) | NAV4: XXX
```

---

**Reference:** `aiapp/frontend/public/api/regions.json`

---

# 7. TERMINOLOGIE NAV1-NAV4

| Niveau | Nom | Position | Description |
|--------|-----|----------|-------------|
| **NAV1** | Univers | Header bleu (50px) | Web Cloud, Public Cloud... |
| **NAV2** | Produit | Sous-header blanc (40px) | Domains, Hosting, Emails... |
| **NAV3** | Groupement | LEFT PANEL (au-dessus recherche) | [General] [Sites] [Expert] |
| **NAV4** | Fonction | RIGHT PANEL (tabs) | FTP, SSL, BDD, CDN... |

**IMPORTANT :**
- NAV3 est TOUJOURS dans le LEFT PANEL
- NAV4 est TOUJOURS dans le RIGHT PANEL (tabs)
- **PAS DE NAV5** - si besoin, faire une page longue avec sections

---

# 8. STRUCTURE D'UN prompt_target.NAV1.NAV2.txt

```
# PROMPT TARGET - NAV1: {nav1} / NAV2: {nav2}

Version: v1.0 (date)

## 1. ARBORESCENCE

### NAV1: {nom_nav1}
Position: Header bleu OVH (height: 50px)

### NAV2: {nom_nav2}
Position: Sous-header blanc (height: 40px)
Tabs: [Tab1] [Tab2] [Tab3] ...

### NAV3: Groupements (LEFT PANEL)
Position: Au-dessus de [Rechercher...] dans sidebar 280px

| NAV3 | Label FR | Icone | Description |
|------|----------|-------|-------------|
| general | General | gear | Parametres generaux |

### Region (optionnel)
Position: En dessous de NAV3, au-dessus de Rechercher
Selecteur: Dropdown avec regions OVH

### NAV4: Fonctions par NAV3 (RIGHT PANEL)

#### NAV3: general
| NAV4 | Label FR | Description | APIs principales |
|------|----------|-------------|------------------|
| dashboard | Tableau de bord | Vue generale | GET /service/{id} |
| settings | Parametres | Configuration | GET/PUT /service/{id}/config |

## 2. SPECS LAYOUT

### Dimensions (TOLERANCE: 0px)
| Element | Valeur |
|---------|--------|
| NAV1 height | 50px |
| NAV2 height | 40px |
| Gap NAV2->Content | 15px |
| Sidebar width | 280px |
| Gap panels | 16px |
| Margins | 24px |

## 3. PAGES DETAILLEES
...

## 4. MODALES
...

## 5. LIENS ENTRE PAGES
...
```

---

# 9. REGLES CRITIQUES

## REGLE 1 : UN SEUL FICHIER + BACKUP SYSTEMATIQUE

**Nommage :** Un seul fichier par type, pas de `.v2`, `.v3`, etc.
- `prompt_target.NAV1.NAV2.txt`
- `target_.NAV1.NAV2.*.ss` (dans target_manager_svg/NAV1/NAV2/)

**Backup AVANT chaque modification :**
```bash
cp /home/ubuntu/prompt_target.NAV1.NAV2.txt \
   /home/ubuntu/prompt_target.NAV1.NAV2.txt.$(date +%Y%m%dT%H%M%S)
```

## REGLE 2 : ZERO HALLUCINATION

- Pas dans les SVG → PAS dans le prompt
- Chaque NAV3/NAV4 doit exister dans old_manager_svg ou target_manager_svg

## REGLE 3 : CONFORMITE DESIGN SYSTEM

- Respecter prompt_target.txt pour couleurs, typo
- Respecter prompt_target_check.txt pour dimensions

## REGLE 4 : DEFACTORISATION

- Chaque NAV4 = ile isolee
- Pas de partage entre NAV3

## REGLE 5 : PAS DE NAV5

- Si besoin de sous-navigation, faire une page longue avec sections
- Ou utiliser des accordeons/onglets DANS la page NAV4

## REGLE 6 : NAV2=general → FULL WIDTH

Pour chaque NAV1 :
- La page NAV2=general n'a PAS de sidecar
- Page principale sur toute la largeur (1392px avec margins)
- C'est un recap de TOUS les services du NAV1
- Exemples: /general/general, /iam/general, /public-cloud/general

---

# 10. FICHIERS DE TRAVAIL

| Fichier | Usage |
|---------|-------|
| `todo/svg-list.txt` | Liste des SVG a analyser |
| `todo/nav-structure.txt` | Structure NAV3/NAV4 proposee |
| `todo/apis-{nav2}.txt` | APIs extraites des TXT |
| `tmp/` | Fichiers temporaires |

---

# 11. COMMANDES

```
----------+------------------------+------------------------------------------
action    | params                 | description
----------+------------------------+------------------------------------------
<NAV1>    |                        | selectionner NAV1 et lister .ss/.svg
list      | <NAV1>                 | lister SVG disponibles sans .ss
next      |                        | proposer 4 screenshots suivants
ok        |                        | valider les 4 screenshots proposes
fix       | <num> <correction>     | corriger un screenshot specifique
----------+------------------------+------------------------------------------
```

---

# 12. RESSOURCES

| Ressource | Chemin |
|-----------|--------|
| Design system | `/home/ubuntu/prompt_target.txt` |
| Specs dimensions | `/home/ubuntu/prompt_target_check.txt` |
| Specs sidecar | `/home/ubuntu/prompt_target_sidecar_left.txt` |
| Regions JSON | `/home/ubuntu/aiapp/frontend/public/api/regions.json` |

---

# 13. QUICK PATH REFERENCE

```
/home/ubuntu/
├── prompt_target.txt                    # Design system global
├── prompt_target_check.txt              # Specs dimensions
├── prompt_target_sidecar_left.txt       # Specs sidecar
├── prompt_target.NAV1.NAV2.txt          # OUTPUT: specs section
├── old_manager_svg/
│   └── <NAV1>/<NAV2>/*.svg              # INPUT: SVG ancien manager
├── target_manager_svg/
│   └── <NAV1>/<NAV2>/
│       ├── target_.<NAV1>.<NAV2>.*.svg  # INPUT: SVG cible
│       └── target_.<NAV1>.<NAV2>.*.ss   # OUTPUT: Screenshots ASCII
└── aiapp/frontend/src/pages/
    └── <NAV1>/<NAV2>/                   # REF: code React existant
```

---

# 14. EXEMPLE WORKFLOW COMPLET

```
Utilisateur: general
Agent: [Liste .ss et .svg dans target_manager_svg/general/]
       .ss existants: 98 fichiers
       .svg existants: 142 fichiers
       Manquants: 44 SVG sans .ss

Utilisateur: next
Agent: [Propose 4 screenshots ASCII]
       1. target_.general.billing.modal-export-csv.ss
       2. target_.general.billing.modal-payment-default.ss
       3. target_.general.account.modal-sso-add.ss
       4. target_.general.support.modal-escalate.ss

Utilisateur: ok
Agent: [Ecrit les 4 fichiers .ss]
       → target_manager_svg/general/billing/target_.general.billing.modal-export-csv.ss
       → ...

Utilisateur: next
Agent: [Propose les 4 suivants...]
```
