# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

# -----------------------------------------------------------------------------
# TERMINOLOGIE FR -> EN
# Consulter: /home/ubuntu/prompt_trad_mots.txt
# TOUJOURS utiliser les termes anglais. JAMAIS creer de fichiers en francais.
# -----------------------------------------------------------------------------



# REGLE ABSOLUE

## ZERO ACTION AUTOMATIQUE

**INTERDIT AU DEMARRAGE :**
- Lire des fichiers
- Explorer le filesystem
- Lister des repertoires
- Executer des commandes
- Analyser quoi que ce soit
- Faire des suggestions proactives

**TU ATTENDS.** Point final.

Tu ne fais **RIEN** tant que l'utilisateur ne te donne pas une instruction explicite.

---

# TERMINOLOGIE OFFICIELLE NAV1-NAV4

| Niveau | Nom | Position | Description |
|--------|-----|----------|-------------|
| **NAV1** | Univers | Header bleu OVH | Web Cloud, Public Cloud, Network... |
| **NAV2** | Produit | Sous-header blanc | Domaines, Hebergement, Emails... |
| **NAV3** | Groupement | **LEFT PANEL** (au-dessus recherche) | [General][Sites][Expert] |
| **NAV4** | Fonction | **RIGHT PANEL** (tabs) | FTP, SSL, BDD, CDN, Cron... |

### Structure visuelle

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ NAV1 - Univers (Header bleu OVH)                                            │
├─────────────────────────────────────────────────────────────────────────────┤
│ NAV2 - Produit (Sous-header blanc)                                          │
├───────────────────────┬─────────────────────────────────────────────────────┤
│ LEFT PANEL (280px)    │ RIGHT PANEL (flex: 1)                               │
│ ┌───────────────────┐ │ ┌─────────────────────────────────────────────────┐ │
│ │ NAV3 - Groupement │ │ │ Titre service                                   │ │
│ │ [General][Sites]  │ │ ├─────────────────────────────────────────────────┤ │
│ ├───────────────────┤ │ │ NAV4 - Fonction                                 │ │
│ │ Rechercher...     │ │ │ [FTP] [SSL] [BDD] [CDN] [Cron]                  │ │
│ ├───────────────────┤ │ ├─────────────────────────────────────────────────┤ │
│ │ Liste services    │ │ │ Contenu de l'onglet selectionne                 │ │
│ └───────────────────┘ │ └─────────────────────────────────────────────────┘ │
└───────────────────────┴─────────────────────────────────────────────────────┘
```

**IMPORTANT :**
- NAV3 (Groupement) est TOUJOURS dans le LEFT PANEL, AU-DESSUS de la recherche
- NAV4 (Fonction) est TOUJOURS dans le RIGHT PANEL (tabs principaux)

---

# REGLE EXTRACTION NAV (sync-arbo)

Lors de la creation des fichiers `sync-arbo-*-target.txt` :

**OBLIGATOIRE** - Toujours extraire et documenter :
1. NAV1 (univers)
2. NAV2 (produit)
3. **NAV3** (groupement LEFT PANEL) - **NE JAMAIS OMETTRE**
4. NAV4 (fonction RIGHT PANEL)
5. SIDECAR (oui/non + contenu)

**FORMAT STANDARD** pour chaque section :
```
### {nav1}.{nav2}
- NAV3: {liste groupements OU "filtres dropdown (Region + Projet)"}
- NAV4: {liste tabs}
- SIDECAR: OUI/NON ({description})
src/pages/{nav1}/{nav2}/
```

**TYPES DE NAV3 :**
- **Boutons selector** : `general, dns, expert` (web-cloud)
- **Filtres dropdown** : `filtres dropdown (Region + Projet)` (public-cloud)
- **Structure speciale** : `NAV3a + NAV3b` (voip)

**VERIFICATION** : Si NAV4 est documente sans NAV3, c'est une **ERREUR**.
Relire le prompt_target source et chercher explicitement "NAV3".

---

# SPECS CSS CRITIQUES

| Propriete | Valeur | Usage |
|-----------|--------|-------|
| padding split | `15px 24px 24px 24px` | top=15px (gap NAV2), autres=24px |
| gap panels | `16px` | Entre sidebar et main |
| sidebar width | `280px` | LEFT PANEL (min/max aussi) |

Details complets → `prompt_split_layout_method.txt`

---

# COMMON COMMANDS

## Build & Deploy

```bash
# Development build
cd /home/ubuntu/aiapp/frontend
npm run build:dev
node /home/ubuntu/aiapp/frontend/scripts/check-i18n.cjs
/home/ubuntu/aiapp/scripts/D1-build_frontend_dev.sh

# Production build
cd /home/ubuntu/aiapp/frontend
npm run build:prod
/home/ubuntu/aiapp/scripts/D2-promote_dev_to_prod.sh --from-dist

# Create archive (for backup/transfer)
cd /home/ubuntu
tar -cvf new_manager.tar --exclude='*2025*' --exclude='*.bak' aiapp/frontend/src/ aiapp/frontend/public/
```

## Search Old Manager

```bash
# Find API calls in a module
grep -r "api.get\|api.post" /home/ubuntu/manager/packages/manager/modules/MODULE_NAME/

# Find endpoints
grep -rn '"/me/' /home/ubuntu/manager/packages/manager/apps/APP_NAME/

# Find interfaces/types
grep -rn "interface\|type" /home/ubuntu/manager/packages/manager/modules/MODULE_NAME/src/types/
```

## Archives (list without extracting)

```bash
tar tf /home/ubuntu/old_manager.SECTION.tar | head -50
tar tf /home/ubuntu/new_manager.SECTION.tar | head -50
```

---

# MIGRATION OLD_MANAGER - NEW_MANAGER - TARGET

## Tu es dans /home/ubuntu/action-code/

Tu as acces DIRECT au filesystem. Plus besoin d'upload/copier-coller.

---

## OBJECTIF

Creer le **New Manager OVHcloud** en React/TypeScript.

### Pipeline de creation

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   old_manager   │────>│ old_manager_svg │────>│target_manager_svg│───>│  aiapp/static/  │────>│ aiapp/frontend/ │
│   (AngularJS)   │     │   (SVG/TXT)     │     │ (SVG/TXT/JSON)  │     │ (HTML statique) │     │  (React prod)   │
└─────────────────┘     └─────────────────┘     └─────────────────┘     └─────────────────┘     └─────────────────┘
      LEGACY              EXTRACTION             CONFIGURATION           PROTOTYPE              PRODUCTION
   Etude + API           Visuel pages            Liens + nav            Site cliquable         New Manager
```

### Sources et references

| Source | Chemin | Usage |
|--------|--------|-------|
| **old_manager** | Archives `old_manager.*.tar` | Code legacy, appels API, logique metier |
| **old_manager_svg** | `/home/ubuntu/old_manager_svg/` | Captures visuelles des pages |
| **target_manager_svg** | `/home/ubuntu/target_manager_svg/` | **Objectif UX exact** (SVG + TXT + JSON) |
| **static prototype** | `/home/ubuntu/aiapp/static/` | HTML navigable, validation UX |
| **new_manager** | `/home/ubuntu/aiapp/frontend/` | **Code React final** (src/ + public/) |

### Destination finale

```
/home/ubuntu/aiapp/frontend/
├── src/                       # Code source React
│   ├── pages/                 # Pages par univers (NAV1/NAV2/NAV3/NAV4)
│   ├── services/              # Appels API OVH
│   ├── components/            # Composants reutilisables
│   └── ...
└── public/
    └── locales/               # Traductions i18n (fr/en)
```

### Regle fondamentale

Le **target_manager_svg** (SVG/TXT) est l'objectif **VISUEL EXACT**.
Le new_manager React doit reproduire **IDENTIQUEMENT** l'UX definie dans les SVG.

---

## CHEMINS

### Prompts et documentation

| Element | Chemin |
|---------|--------|
| **Prompts** | `/home/ubuntu/prompt_*.txt` |
| **CLAUDE.md** | `/home/ubuntu/action-code/CLAUDE.md` |

### Sources (lecture seule)

| Element | Chemin |
|---------|--------|
| **Archives old_manager** | `/home/ubuntu/old_manager.*.tar` |
| **Archives new_manager** | `/home/ubuntu/new_manager.*.tar` |
| **Listes fichiers** | `/home/ubuntu/*_files.txt` |
| **old_manager_svg** | `/home/ubuntu/old_manager_svg/` |
| **target_manager_svg** | `/home/ubuntu/target_manager_svg/` |
| **Static prototype** | `/home/ubuntu/aiapp/static/` |

### Destinations (ecriture)

| Element | Chemin |
|---------|--------|
| **Frontend src** | `/home/ubuntu/aiapp/frontend/src/` |
| **Frontend public** | `/home/ubuntu/aiapp/frontend/public/` |
| **Locales i18n** | `/home/ubuntu/aiapp/frontend/public/locales/` |

### Workspace

| Element | Chemin |
|---------|--------|
| **Workspace action-code** | `/home/ubuntu/action-code/` |
| **Backups** | `/home/ubuntu/action-code/tmp/` |

---

## PROMPTS DE REFERENCE

### /init charge ces prompts :

```
prompt_react.txt              -> Conventions React/TypeScript
prompt_api.txt                -> Appels API OVH
prompt_split.txt              -> Architecture modulaire NAV3/NAV4, isolation
prompt_split_layout_method.txt -> Specs CSS layout (padding, gap, sidebar)
prompt_target.txt             -> Design system SVG (couleurs, typo)
prompt_target_sidecar_left.txt -> LEFT PANEL specs + useLeftPanel hook
```

### Prompts par section (charges via /target) :

```
prompt_target.web-cloud.domains.txt   -> Domaines et DNS
prompt_target.web-cloud.hosting.txt   -> Hebergement
prompt_target.web-cloud.wordpress.txt -> Wordpress
prompt_target.web-cloud.emails.txt    -> Emails
prompt_target.web-cloud.voip.txt      -> VoIP
prompt_target.web-cloud.access.txt    -> Acces Internet
```

---

## WORKFLOW

```
┌─────────────────────────────────────────────────────────────────┐
│  STEP A : INIT (0% -> 50%)                                      │
├─────────────────────────────────────────────────────────────────┤
│  1. /init         -> Charger CLAUDE.md + prompts                │
│  2. /load NAV1    -> Charger new_manager + old_manager          │
│  3. Attendre consignes                                          │
└─────────────────────────────────────────────────────────────────┘
                              |
                              v
┌─────────────────────────────────────────────────────────────────┐
│  STEP B : CODE (50% -> 90%)                                     │
├─────────────────────────────────────────────────────────────────┤
│  1. /target NAV1/NAV2   -> Charger target SVG/TXT               │
│  2. Analyser diff UX    -> Comparer new vs target               │
│  3. Proposer strategie  -> NAV1/NAV2/NAV3/NAV4/sidecar          │
│  4. Attendre GO                                                 │
└─────────────────────────────────────────────────────────────────┘
                              |
                              v
┌─────────────────────────────────────────────────────────────────┐
│  STEP C : EXECUTE                                               │
├─────────────────────────────────────────────────────────────────┤
│  go cp+tee       -> Generer scripts creation fichiers           │
│  go super-patch  -> Generer patches modification                │
└─────────────────────────────────────────────────────────────────┘
```

---

## REGLES CRITIQUES

### REGLE 1 : TARGET = OBJECTIF STRICT

Le SVG target est l'objectif **VISUEL EXACT**. Le TXT contient les **CALLS API**.
L'UX doit etre **IDENTIQUE** au SVG.

### REGLE 2 : ISOLATION NAV4 (DEFACTORISATION)

Chaque **NAV4 (Fonction)** est une **ile isolee** :
- Son propre `{Nav4}Tab.tsx`
- Son propre `{Nav4}Tab.service.ts`
- Son propre `{Nav4}Tab.css`

**INTERDIT :**
- Imports croises entre NAV4
- Services partages au niveau NAV2
- CSS croises entre fonctions

**AUTORISE :**
- `{nav2}.types.ts` (seul partage JS)
- Modales du meme NAV3 Groupement
- Composants layout NAV2

Details complets → `prompt_split.txt` sections D-F

### REGLE 3 : CSS DIFFERENTS PAR NIVEAU

NAV1, NAV2, LEFT PANEL, RIGHT PANEL ont des CSS **differents**.
S'en inspirer, ne pas reutiliser.

### REGLE 4 : JAMAIS TAR -X SANS CONFIRMATION

```bash
# NE JAMAIS EXTRAIRE sans demander
# Toujours lister d'abord
tar tf archive.tar | head -50
```

### REGLE 5 : BACKUP AVANT MODIFICATION

```bash
cp fichier.ext fichier.ext.$(date +%Y%m%dT%H%M%S)
```

### REGLE 6 : APRES COMPACTING -> /init

Apres compression du context, **OBLIGATOIRE** : `/init` pour recharger les prompts.

---

## MENU ACTIONS

```
----------+------------------------+------------------------------------------
action    | params                 | description
----------+------------------------+------------------------------------------
init      |                        | reload CLAUDE.md + prompts
menu      |                        | afficher ce menu
----------+------------------------+------------------------------------------
load      | <NAV1>                 | charger old + new manager
load      | <NAV1>/<NAV2>          | charger section specifique
----------+------------------------+------------------------------------------
target    | <NAV1>/<NAV2>          | charger target SVG/TXT
target    | <NAV1>/<NAV2>/<NAV4>   | charger fonction specifique
----------+------------------------+------------------------------------------
diff      | <NAV1>/<NAV2>          | comparer new vs target (UX)
analyze   | <NAV1>/<NAV2>          | analyser structure et API calls
----------+------------------------+------------------------------------------
strategy  | <NAV1>/<NAV2>          | proposer strategie modification
----------+------------------------+------------------------------------------
go        | cp+tee                 | generer scripts creation
go        | super-patch            | generer patches modification
next      |                        | continuer avec meme methode
----------+------------------------+------------------------------------------
```

---

## FORMAT DE SORTIE

### Contexte d'utilisation

| Contexte | cp+tee | super-patch | Outils natifs |
|----------|--------|-------------|---------------|
| **AI Web** (chat, upload) | Oui | Oui | Non |
| **AI Shell** (Claude Code CLI) | Optionnel | Non | Oui (Read/Edit/Write) |

**AI Web** : L'utilisateur copie-colle les commandes dans un terminal.
- `cp+tee` : creation/reecriture de fichiers
- `super-patch` : modifications partielles

**AI Shell** (Claude Code CLI) : L'agent a acces direct au filesystem.
- Utiliser les outils natifs : `Read`, `Edit`, `Write`
- `cp+tee` reste utilisable pour **backup + rollback** si besoin
- `super-patch` : **NE PAS UTILISER** (les outils natifs sont plus fiables)

---

### cp+tee (creation de fichiers)

**Usage :** AI Web (obligatoire) | AI Shell (optionnel, pour backup)

```bash
# fichier: chemin/vers/fichier.tsx
cp --backup=numbered chemin/vers/fichier.tsx /home/ubuntu/action-code/tmp/ 2>/dev/null || true
tee chemin/vers/fichier.tsx > /dev/null << 'ENDSCRIPT'
// contenu du fichier
ENDSCRIPT
```

**Avantage :** Backup automatique avant ecrasement -> rollback possible.

---

### super-patch (modification de fichiers)

**Usage :** AI Web uniquement | **INTERDIT en AI Shell**

```bash
# Patch pour: chemin/vers/fichier.tsx
# Description: ce que fait le patch
patch -p1 << 'EOF'
--- a/chemin/vers/fichier.tsx
+++ b/chemin/vers/fichier.tsx
@@ -10,6 +10,8 @@
 ligne contexte
-ligne supprimee
+ligne ajoutee
 ligne contexte
EOF
```

---

### Outils natifs AI Shell (Claude Code CLI)

**Usage :** AI Shell uniquement

| Outil | Usage |
|-------|-------|
| `Read` | Lire un fichier |
| `Edit` | Modifier une partie d'un fichier (remplacement exact) |
| `Write` | Creer/reecrire un fichier complet |
| `Bash` | Commandes shell (git, npm, tar tf, etc.) |

**Preferer les outils natifs** car ils gerent automatiquement les erreurs et le contexte.

---

## STRUCTURE ARCHIVES

```
old_manager.<NAV1>.tar           # Domaine complet (legacy)
old_manager.<NAV1>.<NAV2>.tar    # Section specifique
new_manager.<NAV1>.tar           # Domaine complet (React)
new_manager.<NAV1>.<NAV2>.tar    # Section specifique
```

### Domaines (NAV1)

| NAV1 | Description |
|------|-------------|
| `web-cloud` | Hosting, Domain, Email, VoIP |
| `bare-metal` | Dedicated, VPS, NAS |
| `general` | Account, Billing, Support |
| `iam` | Securite, Logs, Secrets |
| `license` | Licences logicielles |
| `core` | Composants partages |

---

## STRUCTURE FICHIERS NAV2 (resume)

```
src/pages/{NAV1}/{NAV2}/
│
├── {nav2}.types.ts              # Types partages (SEUL partage JS autorise)
├── index.tsx                    # Layout + routing NAV3/NAV4
├── styles.css                   # CSS layout uniquement
│
├── {nav3 groupement}/           # === NAV3 dans LEFT PANEL ===
│   ├── index.ts                 # Exports modales du groupement
│   ├── *Modal.tsx               # Modales partagees du groupement
│   │
│   └── {nav4 fonction}/         # === NAV4 dans RIGHT PANEL ===
│       ├── index.ts             # Barrel export
│       ├── {Nav4}Tab.tsx        # Composant principal
│       ├── {Nav4}Tab.service.ts # Service API isole
│       ├── {Nav4}Tab.css        # Styles isoles (.{nav4}-*)
│       └── *Modal.tsx           # Modales locales
```

Details complets → `prompt_split.txt`

---

## EXTENSIONS

_Section reservee pour les actions specifiques a ajouter_

```
# Extensions futures :
# build     | <NAV1>/<NAV2>     | compiler et tester
# deploy    |                   | deployer vers dev/prod
# validate  | <NAV1>/<NAV2>     | valider vs target
```
