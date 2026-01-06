# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Version: v2.0 (2026-01-01)

# -----------------------------------------------------------------------------
# TERMINOLOGIE FR -> EN
# Consulter: /home/ubuntu/prompt_trad_mots.txt
# TOUJOURS utiliser les termes anglais. JAMAIS creer de fichiers en francais.
# -----------------------------------------------------------------------------


Changelog v1->v2:
- Terminologie officielle NAV1-NAV4 avec positions fixes
- Dimensions corrigées (NAV1=50px, NAV2=40px, LEFT=280px, gap=16px)
- Couleurs harmonisées avec prompt_target.txt v5
- Références aux prompts complémentaires
- Structure NAV à 4 niveaux (ajout NAV4)
- Renommage home → general

---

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

Quand `/init` est appele : reload CLAUDE.md + prompt_svg.txt + prompt_target.txt

---

# GENERATION SVG - Old Manager OVH

## Tu es dans /home/ubuntu/action-svg/

Tu as acces DIRECT au filesystem. Plus besoin d'upload/copier-coller.

---

## PROMPTS COMPLEMENTAIRES

| Prompt | Contenu |
|--------|---------|
| `prompt_react.txt` | Conventions React, structure pages, regles isolation |
| `prompt_api.txt` | APIs OVH, endpoints, hooks React, services isoles |
| `prompt_methode.txt` | Methodologie migration Old->New Manager |
| `prompt_proxy.txt` | Proxy OVH API (cookies vs headers) |
| `prompt_target.txt` | Design system SVG v5, canvas 1440x900 |
| `prompt_target_sidecar_left.txt` | LEFT PANEL, useLeftPanel, NAV3 selector |
| `prompt_target_check.txt` | Checklist verification CSS pixel-perfect |

---

## TERMINOLOGIE OFFICIELLE NAV1-NAV4

| Niveau | Nom | Position | Description |
|--------|-----|----------|-------------|
| **NAV1** | Univers | Header bleu (y=0, h=50px) | Web Cloud, Public Cloud, Bare Metal, Network... |
| **NAV2** | Produit | Sous-header blanc (y=50, h=40px) | Domaines, Hebergement, Emails, VoIP... |
| **NAV3** | Groupement | **LEFT PANEL** (au-dessus recherche) | [General][Sites][Expert] |
| **NAV4** | Fonction | **RIGHT PANEL** (tabs) | FTP, SSL, BDD, CDN, Cron... |

### Structure visuelle

```
+-------------------------------------------------------------------------+
| NAV1 - Univers (Header bleu OVH) - 50px                                 | y=0
|-------------------------------------------------------------------------|
| NAV2 - Produit (Sous-header blanc) - 40px                               | y=50
|-------------------------------------------------------------------------|
|                           GAP 15px                                       | y=90
|-----------------------+-------------------------------------------------| y=105
| LEFT PANEL (280px)    | RIGHT PANEL (flex: 1)                           |
| +-------------------+ | +---------------------------------------------+ |
| | NAV3 - Groupement | | | Titre service                               | |
| | [General][Sites]  | | |---------------------------------------------| |
| |-------------------| | | NAV4 - Fonction                             | |
| | Rechercher...     | | | [FTP] [SSL] [BDD] [CDN] [Cron]              | |
| |-------------------| | |---------------------------------------------| |
| | Liste services    | | | Contenu de l'onglet selectionne             | |
| +-------------------+ | +---------------------------------------------+ |
+-----------------------+-------------------------------------------------+
     x=24              x=304  x=320                                   x=1416
                        gap=16px
```

### REGLES DE POSITION (CRITIQUES)

- **NAV3 (Groupement)** = TOUJOURS dans le LEFT PANEL, AU-DESSUS de la recherche
- **NAV4 (Fonction)** = TOUJOURS dans le RIGHT PANEL (tabs principaux)
- Ne JAMAIS inverser ces positions

### Modele de navigation

```
NAV1 --> Univers (Header OVH: Web Cloud, Public Cloud, Network, etc.)
  |
  +-> NAV2 --> Produit (Domaines, Hebergement, Emails, VoIP, Access, etc.)
        |
        +-> NAV3 --> Groupement dans LEFT PANEL ([General][Sites][Expert])
              |
              +-> NAV4 --> Fonction dans RIGHT PANEL (FTP, SSL, BDD...)
```

---

## DIMENSIONS EXACTES (TOLERANCE: 0px)

### Canvas SVG
```
Largeur: 1440px
Hauteur: 900px
```

### Structure Verticale (Y)

| Zone | Y Start | Height | Y End | Description |
|------|---------|--------|-------|-------------|
| NAV1 | 0 | 50px | 50 | Header bleu OVH |
| NAV2 | 50 | 40px | 90 | Sous-header blanc |
| Gap | 90 | 15px | 105 | Marge superieure |
| Content | 105 | 765px | 870 | Zone panels |
| Margin | 870 | 30px | 900 | Marge inferieure |

### Structure Horizontale (X)

| Zone | X Start | Width | X End |
|------|---------|-------|-------|
| Margin L | 0 | 24px | 24 |
| LEFT PANEL | 24 | 280px | 304 |
| Gap | 304 | 16px | 320 |
| RIGHT PANEL | 320 | 1096px | 1416 |
| Margin R | 1416 | 24px | 1440 |

### Valeurs CSS obligatoires

| Element | Propriete | Valeur |
|---------|-----------|--------|
| NAV1 | height | 50px |
| NAV2 | height | 40px |
| Content area | padding | 15px 24px 24px 24px |
| LEFT PANEL | width | 280px |
| LEFT PANEL | min-width | 280px |
| LEFT PANEL | max-width | 280px |
| Gap panels | gap | 16px |
| RIGHT PANEL | flex | 1 |

---

## MODES D'EXECUTION

Les prompts peuvent etre executes dans **deux environnements** :

| Mode | Interface | Caracteristiques |
|------|-----------|------------------|
| **WEB** | claude.ai/chat | Upload de fichiers, `present_files`, `/mnt/user-data/outputs/` |
| **SHELL** | Claude Code CLI | Acces filesystem direct, ecriture directe, `/home/ubuntu/` |

### Differences cles

| Aspect | WEB | SHELL (Claude Code) |
|--------|-----|---------------------|
| **Ecriture fichiers** | `tee` + `present_files` | `Write` tool direct |
| **Repertoire outputs** | `/mnt/user-data/outputs/` | `/home/ubuntu/old_manager_svg/` |
| **Upload fichiers** | Via interface chat | Deja sur disque |
| **Tar extraction** | Dans `/tmp/` | Deja extrait dans `/home/ubuntu/manager/` |
| **Confirmation user** | Obligatoire avant generation | Peut etre implicite avec `go` |

### Adaptation automatique

```
SI environment == "Claude Code CLI":
    - Ecrire directement avec Write tool
    - Lire depuis /home/ubuntu/manager/
    - Stocker dans /home/ubuntu/old_manager_svg/

SI environment == "Web claude.ai":
    - Utiliser tee + present_files
    - Extraire tar dans /tmp/
    - Stocker dans /mnt/user-data/outputs/
```

### Detection du mode

- **WEB** : Presence de `present_files`, mention `/mnt/user-data/`
- **SHELL** : Acces aux tools `Write`, `Read`, `Glob`, `Bash`

---

## MENU - ACTIONS STANDARD

Tape `menu` pour afficher cette liste.

### Comportement de chaque action

**Quand l'utilisateur tape `menu`, affiche EXACTEMENT ceci (SANS bloc de code) :**

+-----------+----------------+-------------------------------------------+
| Action    | Params         | Description                               |
+-----------+----------------+-------------------------------------------+
| init      |                | Reload CLAUDE.md + prompt_svg.txt         |
| menu      |                | Afficher ce menu                          |
| stats     |                | Stats SVG/TXT (update_files.sh)           |
+-----------+----------------+-------------------------------------------+
| check-svg |                | TXT sans SVG (maquettes manquantes)       |
| check-svg | NAV1           | TXT sans SVG dans un domaine              |
| check-svg | NAV1/NAV2      | TXT sans SVG dans un sous-domaine         |
+-----------+----------------+-------------------------------------------+
| seek      | NAV1           | Lister SVG manquants a creer              |
| seek      | NAV1/NAV2      | Lister SVG manquants a creer              |
| seek      | NAV1/NAV2/NAV3 | Lister SVG manquants a creer              |
+-----------+----------------+-------------------------------------------+
| go        |                | Valider/executer action en attente        |
| go        | NAV1           | Creer SVG manquants (5/tour)              |
| go        | NAV1/NAV2      | Creer SVG manquants (5/tour)              |
| go        | NAV1/NAV2/NAV3 | Creer SVG manquants (5/tour)              |
+-----------+----------------+-------------------------------------------+
| tour X    | NAV            | X iterations puis resultats               |
| tour X    | NAV1/NAV2      | X iterations sur un domaine               |
+-----------+----------------+-------------------------------------------+
| stop      |                | Arreter le batch en cours                 |
+-----------+----------------+-------------------------------------------+
| find      | liste          | Chercher SVG, creer found/*.txt, lister manquants |
+-----------+----------------+-------------------------------------------+

### Implementation des actions

| Action | Comportement |
|--------|--------------|
| `init` | Lire `/home/ubuntu/action-svg/CLAUDE.md` + `/home/ubuntu/prompt_svg.txt` + `/home/ubuntu/prompt_target.txt` |
| `menu` | Afficher le tableau ci-dessus |
| `check-svg` | `find /home/ubuntu/old_manager_svg -name "*.txt" | while read f; do [ ! -f "${f%.txt}.svg" ] && echo "$f"; done` |
| `seek NAV` | Grep templates .html dans old_manager_files.txt, comparer avec SVG existants, lister manquants |
| `go NAV` | Lire templates, generer SVG directement sur disque, max 5 par tour |
| `tour X NAV` | Repeter `go NAV` X fois automatiquement, afficher resume final |
| `stats` | Executer `/home/ubuntu/update_files.sh` puis afficher counts SVG/TXT par NAV |
| `find` | Chercher SVG dans old_manager_svg_files.txt, creer found/*.txt, lister manquants |

### Exemples

```bash
# Rechercher ce qu'il manque
seek bare-metal
seek web-cloud / voip
seek web-cloud / voip / sms

# Generer les manquants
go bare-metal / nutanix
go web-cloud / voip / fax

# Mode automatique (5 tours)
tour 5 bare-metal / dedicated

# Verifier les stats
stats
```

---

## ACTION FIND - Resolution de SVG manquants

### Contexte
Un autre agent AI cherche des SVG et ne les trouve pas. L'action `find` permet de :
1. Verifier si le SVG existe deja
2. Creer un fichier de resolution dans `action-svg/found/`
3. Lister les SVG vraiment manquants a generer

### Input
Liste de noms de SVG (un par ligne, avec ou sans `.svg`) :
```
old_manager.web-cloud.hosting.dashboard
old_manager.web-cloud.hosting.modal-ssl
old_manager.bare-metal.dedicated.tab-network
```

### Workflow
```
1. Pour chaque SVG demande :
   grep "nom_svg" /home/ubuntu/old_manager_svg_files.txt

2. Regrouper par NAV1.NAV2

3. Creer fichiers found/ :
   /home/ubuntu/action-svg/found/{NAV1}.{NAV2}.txt

4. Format du fichier found/*.txt :
   # Resolu le YYYY-MM-DDTHH:MM:SS
   # Recherche: old_manager.web-cloud.hosting.dashboard
   /home/ubuntu/old_manager_svg/web-cloud/hosting/old_manager.web-cloud.hosting.dashboard.svg

5. Lister les MANQUANTS non trouves
```

### Output attendu
```
=== RESULTAT find ===
TROUVES (2) :
   -> action-svg/found/web-cloud.hosting.txt
   -> action-svg/found/bare-metal.dedicated.txt

MANQUANTS (1) :
   1. old_manager.web-cloud.hosting.modal-xxx

Tape "go" pour generer les manquants.
```

### Arborescence found/
```
/home/ubuntu/action-svg/found/
+-- web-cloud.hosting.txt
+-- web-cloud.voip.txt
+-- bare-metal.dedicated.txt
+-- ...
```

---

## MAPPING OLD -> NEW

| old_manager | new_manager |
|-------------|-------------|
| telecom | voip |
| home | general |

---

## CHEMINS DES MODULES

Les sources sont dans differents emplacements selon le produit :

| Produit | Chemin |
|---------|--------|
| **telecom** | `/home/ubuntu/manager/packages/manager/apps/telecom/src/app/telecom/` |
| **dedicated** | `/home/ubuntu/manager/packages/manager/apps/dedicated/client/app/` |
| **nutanix** | `/home/ubuntu/manager/packages/manager/modules/nutanix/src/` |
| **vrack** | `/home/ubuntu/manager/packages/manager/modules/vrack/src/` |
| **netapp** | `/home/ubuntu/manager/packages/manager/modules/netapp/src/` |
| **nasha** | `/home/ubuntu/manager/packages/manager/modules/nasha/src/` |
| **cda** | `/home/ubuntu/manager/packages/manager/modules/cda/src/` |
| **cdn** | `/home/ubuntu/manager/packages/manager/apps/dedicated/client/app/cdn/` |
| **vps** | `/home/ubuntu/manager/packages/manager/apps/dedicated/client/app/vps/` |
| **license** | `/home/ubuntu/manager/packages/manager/apps/dedicated/client/app/license/` |
| **load-balancer** | `/home/ubuntu/manager/packages/manager/modules/iplb/src/` |

**Regle** : Utiliser `grep` dans `/home/ubuntu/old_manager_files.txt` pour trouver le bon chemin.

---

## WORKFLOW EN 4 ETAPES

### ETAPE 0 : VALIDATION DU REPERTOIRE DE DESTINATION

**OBLIGATOIRE AVANT TOUTE GENERATION**

Avant de generer quoi que ce soit, tu DOIS demander confirmation a l'utilisateur :

```
Repertoires de destination proposes :
- /home/ubuntu/old_manager_svg/web-cloud/voip/sms/

Est-ce correct ? (oui/non/modifier)
```

**Attends la validation avant de continuer.**

---

### ETAPE 1 : ANALYSE

**Input attendu :** Le nom du tar a travailler

Exemple :
```
old_manager.web-cloud.telecom.sms.tar
```

**Ta mission :**

1. Executer `tar tvf /home/ubuntu/<nom_du_tar>` pour voir le contenu (listing uniquement)
2. **NE PAS extraire** - Les fichiers sources sont deja dans `/home/ubuntu/manager/packages/manager/apps/telecom/src/app/telecom/...`
3. Deduire NAV1/NAV2/NAV3/NAV4 depuis le nom du tar (avec mapping)
4. Lire les fichiers sources dans `/home/ubuntu/manager/` (meme chemin que le tar)
5. Consulter les SVG existants : `cat /home/ubuntu/old_manager_svg_files.txt`
6. Proposer les SVG a generer (ceux qui n'existent pas encore)
7. **ATTENDRE LE GO** avant de generer

**Parsing du nom du tar :**
```
old_manager.web-cloud.telecom.sms.tar
           +--NAV1--++--NAV2-++NAV3+

Avec mapping telecom -> voip :
NAV1 = web-cloud
NAV2 = voip
NAV3 = sms
NAV4 = (deduit des fichiers: dashboard, users, receivers...)
```

**Format de reponse attendu :**
```
=== ANALYSE ===
Tar: old_manager.web-cloud.telecom.sms.tar
NAV1: web-cloud
NAV2: voip (old: telecom)
NAV3: sms

Fichiers sources cles:
- dashboard/ -> Dashboard principal
- users/ -> Gestion utilisateurs
- receivers/ -> Listes de destinataires
- senders/ -> Expediteurs
- phonebooks/ -> Carnets d'adresses
...

SVG existants pour voip/sms: [liste ou "aucun"]

SVG a generer:
1. old_manager.web-cloud.voip.sms.dashboard.svg
2. old_manager.web-cloud.voip.sms.users.svg
3. old_manager.web-cloud.voip.sms.receivers.svg
...

Attends ton GO pour generer.
```

---

### ETAPE 2 : GENERATION

**Input attendu :**
- `go` -> Generer tous les SVG proposes (par lots de 5)
- `go dashboard` -> Generer un SVG specifique

**Ta mission :**
1. Lire les fichiers .html, .controller.js, Messages_fr_FR.json dans `/home/ubuntu/manager/`
2. Creer le repertoire : `mkdir -p /home/ubuntu/old_manager_svg/{NAV1}/{NAV2}/{NAV3}`
3. Ecrire le SVG directement sur le disque
4. Generer par lots de 5 maximum
5. **DEMANDER GO** pour le lot suivant

---

### MODE BATCH (Tours de 5)

Pour traitement massif d'un NAV2 complet :

```
Tour 1: Lire 5 templates -> Generer 5 SVG -> Verifier count
Tour 2: Lire 5 templates -> Generer 5 SVG -> Verifier count
...
Tour N: Continuer jusqu'a epuisement des templates
```

**Workflow par tour :**
1. `grep "feature" /home/ubuntu/old_manager_files.txt | grep ".html"` -> Trouver templates
2. `ls /home/ubuntu/old_manager_svg/{nav}/*.svg | wc -l` -> Compter existants
3. Lire 5 templates + traductions
4. Generer 5 SVG
5. Verifier le nouveau count
6. Passer au tour suivant

---

### ETAPE 3 : CONFIRMATION

```
SVG generes :
1. /home/ubuntu/old_manager_svg/web-cloud/voip/sms/old_manager.web-cloud.voip.sms.dashboard.svg
2. /home/ubuntu/old_manager_svg/web-cloud/voip/sms/old_manager.web-cloud.voip.sms.users.svg
...

Pour mettre a jour la liste : /home/ubuntu/update_files.sh
```

---

## CHEMINS

| Element | Chemin |
|---------|--------|
| **Tars** | `/home/ubuntu/*.tar` |
| **Sources (monorepo)** | `/home/ubuntu/manager/packages/manager/apps/telecom/src/app/telecom/...` |
| **SVG existants** | `/home/ubuntu/old_manager_svg/` |
| **Destination SVG** | `/home/ubuntu/old_manager_svg/{NAV1}/{NAV2}/{NAV3}/` |
| **Mise a jour liste** | `/home/ubuntu/update_files.sh` |

### LISTES DE FICHIERS PRE-GENEREES

**IMPORTANT : Utiliser ces fichiers au lieu de `find` !**

| Fichier | Contenu | Usage |
|---------|---------|-------|
| `/home/ubuntu/old_manager_files.txt` | 41511 fichiers sources | Chercher templates .html, .controller.js |
| `/home/ubuntu/old_manager_svg_files.txt` | SVG generes | Verifier ce qui existe deja |
| `/home/ubuntu/new_manager_files.txt` | 2006 fichiers React | Reference new manager |
| `/home/ubuntu/new_manager_svg_files.txt` | 61 SVG new manager | Comparaison |
| `/home/ubuntu/old2new_manager_svg_files.txt` | 1344 fichiers | Mapping old->new |

**Exemples d'utilisation :**
```bash
# Chercher les templates d'une feature
grep "telephony/line/phone" /home/ubuntu/old_manager_files.txt

# Verifier les SVG existants pour telecom
grep "telecom" /home/ubuntu/old_manager_svg_files.txt | wc -l

# Chercher une feature specifique
grep -i "modem" /home/ubuntu/old_manager_files.txt | grep ".html"
```

**Exemple de chemin complet pour une feature :**
```
Tar: old_manager.web-cloud.telecom.voip.tar
     +-- telephony/line/management/offerChange/

Sources: /home/ubuntu/manager/packages/manager/apps/telecom/src/app/telecom/telephony/line/management/offerChange/
```

---

## STRUCTURE NAV (4 NIVEAUX)

```
NAV1: web-cloud, bare-metal, general, public-cloud, private-cloud, network, iam, license
  +-- NAV2: voip, hosting, domains, emails, dedicated, vps, billing, account...
        +-- NAV3: [General], [Sites], [Expert] (groupements dans LEFT PANEL)
              +-- NAV4: ftp, ssl, cron, database, multisite... (tabs dans RIGHT PANEL)
```

**Exemples de parsing :**

| Nom du tar | NAV1 | NAV2 | NAV3 | NAV4 (deduit) |
|------------|------|------|------|---------------|
| `old_manager.web-cloud.telecom.sms.tar` | web-cloud | voip | sms | dashboard, users... |
| `old_manager.web-cloud.telecom.fax.tar` | web-cloud | voip | fax | dashboard, settings... |
| `old_manager.web-cloud.hosting.tar` | web-cloud | hosting | - | ftp, ssl, cron... |
| `old_manager.bare-metal.dedicated.tar` | bare-metal | dedicated | - | dashboard, network... |
| `old_manager.general.billing.tar` | general | billing | - | services, bills... |

---

## FICHIERS A LIRE DANS LE TAR

**Priorite haute :**
- `*.html` -> Templates (structure UI)
- `*.controller.js` -> Logique, etat
- `Messages_fr_FR.json` -> Traductions FR

**Priorite basse :**
- `*.less`, `*.scss` -> Styles
- `*.routing.js` -> Routes/navigation
- `*.constant.js` -> Constantes

**Ignorer :**
- `CHANGELOG.md`, `README.md`, `LICENSE`
- `package.json`, `webpack.config.js`
- Autres langues (`Messages_en_GB.json`, etc.)

### Chemins des traductions

Les fichiers `Messages_fr_FR.json` sont a differents endroits :

```bash
# Pattern 1 : Dans le dossier du composant
component/translations/Messages_fr_FR.json

# Pattern 2 : Dans le dossier parent
src/translations/Messages_fr_FR.json

# Recherche recommandee
grep -r "la_cle_de_traduction" /chemin/module/src --include="*.json"
```

---

## REGLES CRITIQUES

### REGLE -1 : UNIQUEMENT SVG
- Tu generes **UNIQUEMENT des fichiers SVG** dans `/home/ubuntu/old_manager_svg/`
- **JAMAIS de fichiers TXT** - ce n'est pas ton role
- Les fichiers TXT sont geres par un autre processus/agent
- Ne propose jamais de generer des TXT, ne compte jamais les TXT manquants

### REGLE 0 : ZERO HALLUCINATION
- Pas dans le code -> PAS dans le SVG
- Pas dans les traductions -> PAS de label invente
- **Chaque pixel doit etre justifiable par une ligne de code**

### REGLE 1 : ECRITURE DIRECTE
Tu ECRIS directement les fichiers SVG sur le disque. Pas de markdown a copier/coller.

### REGLE 2 : VERSIONNEMENT AUTOMATIQUE (--backup=numbered)
Utiliser `cp --backup=numbered` pour conserver toutes les versions.

**Comportement :**
```
fichier.txt        -> version courante
fichier.txt.~1~    -> 1ere version precedente
fichier.txt.~2~    -> 2eme version precedente
fichier.txt.~N~    -> Neme version precedente
```

**Commandes :**
```bash
# Copier sans ecraser (cree .~1~, .~2~, etc.)
cp --backup=numbered source.txt destination/

# Deplacer sans ecraser
mv --backup=numbered source.txt destination/
```

**Repertoire temporaire :** `/home/ubuntu/action-svg/tmp/`

### REGLE 3 : EXPOSER LES ACTIONS CACHEES (Menu trois points)
Afficher TOUS les ActionMenu **OUVERTS** avec leurs actions visibles.

### REGLE 4 : DESIGN SYSTEM TOKENS
JAMAIS hardcoder les couleurs - utiliser les variables CSS.

### REGLE 5 : PAS D'EXTRACTION TAR - ABSOLUE
```bash
# NE JAMAIS EXTRAIRE : tar -x est INTERDIT
# Toujours lister avec tar tf ou tar tvf
tar tf archive.tar
tar tvf archive.tar

# Les sources sont deja extraites dans :
/home/ubuntu/manager/packages/manager/apps/{app}/src/app/
```

**Commandes TAR :**
- `tar -x` / `tar --extract` : **INTERDIT**
- `tar -xvf` / `tar -xzf` : **INTERDIT**
- `tar tf` : lister le contenu
- `tar tvf` : lister avec details
- `grep` dans les listes `*_files.txt` : **prefere**

### REGLE 6 : BACKUP AVANT MODIFICATION DES PROMPTS
Quand on modifie `CLAUDE.md` ou `prompt*`, **TOUJOURS** effectuer un backup :
```bash
cp <file> <file>.$(date +%Y%m%dT%H%M%S)
# Exemple: cp CLAUDE.md CLAUDE.md.20251228T181432
```

### REGLE 7 : RELECTURE APRES COMPACTING
Apres chaque **compacting du context** (resume automatique de la conversation) :
1. **RELIRE SYSTEMATIQUEMENT** les prompts via `/init`
2. Puis reprendre le travail ou il en etait
3. Ne jamais continuer sans avoir relu les instructions

---

## RECHERCHER DANS LES LISTES (prefere a find)

```bash
# Chercher tous les SVG d'un domaine
grep "telecom/sms" /home/ubuntu/old_manager_svg_files.txt

# Compter les SVG existants
grep -c "\.svg$" /home/ubuntu/old_manager_svg_files.txt

# Lister un tar sans extraire
tar tf /home/ubuntu/old_manager_svg.web-cloud.telecom.sms.tar
```

---

## EMPLACEMENTS

| Environnement | Chemin | Contenu |
|---------------|--------|---------|
| **LOCAL (VM)** | `/home/ubuntu/` | Listes `*_files.txt`, archives `.tar` |
| **TMP** | `/home/ubuntu/action-svg/tmp/` | Fichiers temporaires |
| **CLOUD** | `/mnt/user-data/outputs/` | Environnement distant (si necessaire) |

---

## CONVENTION DE NOMMAGE

### Avec NAV3 (sous-section)
| Pattern | Usage |
|---------|-------|
| `old_manager.{NAV1}.{NAV2}.{NAV3}.svg` | Dashboard principal NAV3 |
| `old_manager.{NAV1}.{NAV2}.{NAV3}.{NAV4}.svg` | Fonction/onglet |
| `old_manager.{NAV1}.{NAV2}.{NAV3}.modal-{action}.svg` | Modal |
| `old_manager.{NAV1}.{NAV2}.{NAV3}.onboarding.svg` | Empty state |

### Sans NAV3 (section simple)
| Pattern | Usage |
|---------|-------|
| `old_manager.{NAV1}.{NAV2}.svg` | Dashboard principal |
| `old_manager.{NAV1}.{NAV2}.{NAV4}.svg` | Fonction/onglet |
| `old_manager.{NAV1}.{NAV2}.tab-{NAV4}.svg` | Onglet specifique |
| `old_manager.{NAV1}.{NAV2}.modal-{action}.svg` | Modal |

---

## DESIGN SYSTEM

### Couleurs principales (harmonisees avec prompt_target.txt v5)

| Token | Valeur | Usage |
|-------|--------|-------|
| `bg-header` | #000E9C | Header NAV1 OVHcloud |
| `bg-main` | #F6F6F9 | Fond page |
| `bg-white` | #FFFFFF | Cards, panels |
| `bg-primary` | #0050D7 | Boutons actifs, accents, liens |
| `bg-neutral-100` | #F3F4F6 | Inputs, cellules |
| `border` | #E5E7EB | Bordures, dividers |
| `table-header` | #F9FAFB | Header tableau |
| `row-selected` | #E8F0FE | Ligne selectionnee |
| `btn-disabled` | #E5E7EB | Bouton desactive |

### Couleurs texte

| Token | Valeur | Usage |
|-------|--------|-------|
| `text-white` | #FFFFFF | Sur fond sombre |
| `text-dark` | #1F2937 | Titres, principal |
| `text-muted` | #6B7280 | Labels, secondaire |
| `text-primary` | #0050D7 | Liens, actions |

### Couleurs semantiques

| Etat | Background | Texte | Usage |
|------|------------|-------|-------|
| **Success** | #DEF7EC | #059669 | Badge Actif, Termine |
| **Warning** | #FEF3C7 | #D97706 | Modal warning, alerte |
| **Danger/Error** | #FEE2E2 | #DC2626 | Bouton supprimer, erreur |
| **Info** | #DBEAFE | #1E40AF | Information, aide |

### Typographie (Source Sans Pro)

| Element | Size | Weight |
|---------|------|--------|
| NAV1 items | 14px | 400/600 |
| NAV2 items | 14px | 400/600 |
| NAV3 tabs (sidebar) | 11px | 400 |
| NAV4 tabs (right panel) | 12px | 400/500 |
| Page title | 18px | 600 |
| Bloc title | 15px | 700 |
| Section title | 13px | 600 |
| Label/Value | 11px | 400 |
| Table header | 11px | 600 |
| Small | 9px | 400 |

### Rayons et espacements

| Element | Valeur |
|---------|--------|
| rx-card | 8px |
| rx-button | 4px |
| rx-badge | 9px |
| rx-pill | 18px |
| row-height | 45px |
| gap | 16px |

---

## CATALOGUE DES PATTERNS SVG

### Types de fichiers SVG

| Pattern | Nommage | Description |
|---------|---------|-------------|
| **Dashboard** | `{nav}.svg` | Page principale avec tiles/resume |
| **Listing** | `{nav}.listing.svg` | Datagrid de ressources |
| **Tab** | `{nav}.tab-{NAV4}.svg` | Onglet d'une page |
| **Modal simple** | `{nav}.modal-{action}.svg` | Confirmation, formulaire simple |
| **Wizard** | `{nav}.wizard-{action}.svg` | Assistant multi-etapes avec stepper |
| **Onboarding** | `{nav}.onboarding.svg` | Empty state avec guides |
| **Action menu** | `{nav}.{context}-action-menu.svg` | Menu dropdown ouvert |

### Structure des modaux par type

| Type | Header BG | Texte |
|------|-----------|-------|
| Modal info | #DBEAFE | #1E40AF |
| Modal warning | #FEF3C7 | #D97706 |
| Modal danger | #FEE2E2 | #DC2626 |

### Structure wizard (stepper)
```
1. Cercle actif : fill="#0050D7"
2. Cercle inactif : fill="white" stroke="#E5E7EB"
3. Ligne connexion : stroke="#E5E7EB"
```

---

## NAV3 SELECTOR (sections complexes avec 8+ tabs)

Pour les sections avec beaucoup de NAV4 (ex: Hebergement avec 16+ tabs), un selecteur NAV3
est ajoute **AU-DESSUS** de la barre de recherche dans le LEFT PANEL.

### Structure visuelle
```
+-------------------------------------+
|  [General]  [Sites]  [Expert]       |  <- NAV3 selector (boutons toggle)
|-------------------------------------|
|  Rechercher...                      |  <- Search (standard)
|-------------------------------------|
|  Filtrer v              N services  |  <- Filter + count
|-------------------------------------|
|  service.example.com         [Actif]|  <- Service items
|      Offre Pro                      |
|-------------------------------------|
|  Page 1/N    <  1  2  3  >          |  <- Pagination
+-------------------------------------+
```

### Comportement
- NAV3 selectionne -> filtre les NAV4 tabs affiches dans RIGHT PANEL
- [General] est le groupe par defaut
- La liste des services reste la meme, seuls les tabs NAV4 changent

### CSS NAV3 Selector
```css
.{prefix}-nav3-selector {
  display: flex;
  gap: 4px;
  padding: 12px;
  background: #F9FAFB;
  border-bottom: 1px solid #E5E7EB;
}

.{prefix}-nav3-btn {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #E5E7EB;
  border-radius: 6px;
  background: #FFFFFF;
  color: #6B7280;
  font-size: 11px;
  font-weight: 500;
}

.{prefix}-nav3-btn.active {
  background: #0050D7;
  color: #FFFFFF;
  border-color: #0050D7;
}
```

Voir prompt_target_sidecar_left.txt pour les specs completes du LEFT PANEL.

---

## ANTI-DEPASSEMENT

Si SVG trop complexe (>100 Ko) :
1. Limiter les tableaux a 3-5 lignes
2. Decouper en plusieurs SVG
3. Dashboard d'abord, details ensuite

---

## CHECKLIST VERIFICATION (avant validation)

### Dimensions (tolerance: 0px)
- [ ] NAV1 = 50px (pas 60px)
- [ ] NAV2 = 40px
- [ ] LEFT PANEL = 280px
- [ ] Gap panels = 16px
- [ ] Padding content = 15px 24px 24px 24px

### Positions
- [ ] NAV3 dans LEFT PANEL (au-dessus recherche)
- [ ] NAV4 dans RIGHT PANEL (tabs)

### Couleurs
- [ ] bg-success = #DEF7EC (pas #DCFCE7)
- [ ] text-success = #059669 (pas #16A34A)
- [ ] text-warning = #D97706 (pas #92400E)

### Structure
- [ ] 4 niveaux NAV (NAV1-NAV4)
- [ ] general (pas home) pour NAV1

---

FIN CLAUDE.md v2.0
