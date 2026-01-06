# CLAUDE.md - Agent SVG2TXT

Version: v2.0 (2026-01-01)
Remplace: CLAUDE.md (v1)


# -----------------------------------------------------------------------------
# TERMINOLOGIE FR -> EN
# Consulter: /home/ubuntu/prompt_trad_mots.txt
# TOUJOURS utiliser les termes anglais. JAMAIS creer de fichiers en francais.
# -----------------------------------------------------------------------------


Changelog v1->v2:
- Terminologie officielle NAV1-NAV4 avec positions fixes
- Schema visuel LEFT/RIGHT PANEL ajoute
- References aux prompts complementaires
- Dimensions pixel-perfect integrees
- Mapping OLD -> NEW complete
- Alignement avec prompt_target.txt v5

---

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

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

Quand `/init` est appele : reload CLAUDE.md + /home/ubuntu/prompt_svg2txt.txt

---

# REGLES OPERATIONNELLES

## BACKUP AVANT MODIFICATION

**Avant de modifier** `CLAUDE.md` ou tout fichier `prompt*` :
```bash
cp <fichier> <fichier>.$(date +%Y%m%dT%H%M%S)
```

**Exemple :**
```bash
cp CLAUDE.md CLAUDE.md.20251230T021500
cp prompt_howto_svg2txt.txt prompt_howto_svg2txt.txt.20251230T021500
```

## APRES COMPACTING DU CONTEXT

**SYSTEMATIQUEMENT** apres chaque compacting/resume du contexte :

1. **Relire** `/init` (ce fichier CLAUDE.md)
2. **Puis** reprendre le travail en cours

Ne JAMAIS continuer sans avoir relu les instructions.

---

# TERMINOLOGIE OFFICIELLE NAV1-NAV4

## Definition des niveaux

| Niveau | Nom        | Position                  | Exemples                        |
|--------|------------|---------------------------|---------------------------------|
| NAV1   | Univers    | Header bleu OVH           | Web Cloud, Public Cloud, Network|
| NAV2   | Produit    | Sous-header blanc         | Domaines, Hebergement, Emails   |
| NAV3   | Groupement | LEFT PANEL (au-dessus)    | [General][Sites][Expert]        |
| NAV4   | Fonction   | RIGHT PANEL (tabs)        | FTP, SSL, BDD, CDN, Cron        |

## Regles de position

```
+-----------------------------------------------------------------------------+
| NAV1 - Univers (Header bleu OVH)                                            |
|-----------------------------------------------------------------------------|
| NAV2 - Produit (Sous-header blanc)                                          |
|-----------------------+-----------------------------------------------------|
| LEFT PANEL (280px)    | RIGHT PANEL (flex: 1)                               |
| +-------------------+ | +-------------------------------------------------+ |
| | NAV3 - Groupement | | | Titre service                                   | |
| | [General][Sites]  | | |-------------------------------------------------| |
| |-------------------| | | NAV4 - Fonction                                 | |
| | Rechercher...     | | | [FTP] [SSL] [BDD] [CDN] [Cron]                  | |
| |-------------------| | |-------------------------------------------------| |
| | Liste services    | | | Contenu de l'onglet selectionne                 | |
| +-------------------+ | +-------------------------------------------------+ |
+-----------------------+-----------------------------------------------------+
```

**IMPORTANT :**
- NAV3 (Groupement) = TOUJOURS dans LEFT PANEL, AU-DESSUS de la recherche
- NAV4 (Fonction) = TOUJOURS dans RIGHT PANEL (tabs principaux)

## Parsing des noms de fichiers SVG

```
old_manager.{NAV1}.{NAV2}.{NAV3}.{NAV4}.svg
            |      |      |      |
            v      v      v      v
          Univers Produit Group  Fonction
```

**Exemples de parsing :**

| Nom du SVG                                     | NAV1      | NAV2    | NAV3    | NAV4      |
|------------------------------------------------|-----------|---------|---------|-----------|
| old_manager.web-cloud.hosting.expert.ftp.svg   | web-cloud | hosting | expert  | ftp       |
| old_manager.web-cloud.hosting.sites.ssl.svg    | web-cloud | hosting | sites   | ssl       |
| old_manager.web-cloud.emails.general.tasks.svg | web-cloud | emails  | general | tasks     |
| old_manager.web-cloud.domains.dns.zone.svg     | web-cloud | domains | dns     | zone      |
| old_manager.bare-metal.dedicated.general.svg   | bare-metal| dedicated| general| -         |
| old_manager.home.billing.tab-invoices.svg      | home      | billing | -       | invoices  |

**Cas particuliers :**
- Si seulement 3 niveaux : NAV4 = "-" ou implicite (dashboard)
- Prefixes `tab-`, `modal-`, `wizard-` = type de composant, pas un niveau NAV

---

# DIMENSIONS CIBLES (pixel-perfect)

Referentiel : prompt_target.txt v5

## Canvas SVG

| Element           | Valeur     |
|-------------------|------------|
| Largeur           | 1440px     |
| Hauteur           | 900px      |

## Structure verticale

| Zone      | Y Start | Height | Y End |
|-----------|---------|--------|-------|
| NAV1      | 0       | 50px   | 50    |
| NAV2      | 50      | 40px   | 90    |
| Gap       | 90      | 15px   | 105   |
| Content   | 105     | 765px  | 870   |
| Margin    | 870     | 30px   | 900   |

## Structure horizontale

| Zone        | X Start | Width  | X End |
|-------------|---------|--------|-------|
| Margin L    | 0       | 24px   | 24    |
| LEFT PANEL  | 24      | 280px  | 304   |
| Gap         | 304     | 16px   | 320   |
| RIGHT PANEL | 320     | 1096px | 1416  |
| Margin R    | 1416    | 24px   | 1440  |

## Valeurs critiques (tolerance 0px)

| Element              | Propriete      | Valeur              |
|----------------------|----------------|---------------------|
| LEFT PANEL (sidebar) | width          | 280px               |
| LEFT PANEL (sidebar) | min-width      | 280px               |
| LEFT PANEL (sidebar) | max-width      | 280px               |
| Gap LEFT-RIGHT       | gap            | 16px                |
| Content area         | padding        | 15px 24px 24px 24px |

---

# PROMPTS COMPLEMENTAIRES

Cet agent s'appuie sur plusieurs prompts de reference :

## Prompts principaux

| Fichier                        | Usage                                    |
|--------------------------------|------------------------------------------|
| `CLAUDE.md`                    | Configuration agent (ce fichier)         |
| `prompt_howto_svg2txt.txt`     | Guide mode web (claude.ai)               |

## Prompts de reference (design system)

| Fichier                        | Contenu                                  |
|--------------------------------|------------------------------------------|
| `prompt_target.txt`            | Design system SVG, couleurs, composants  |
| `prompt_target_sidecar_left.txt`| Specs LEFT PANEL, useLeftPanel hook     |
| `prompt_target_check.txt`      | Verification layout pixel-perfect        |

## Prompts de reference (React)

| Fichier                        | Contenu                                  |
|--------------------------------|------------------------------------------|
| `prompt_react.txt`             | Conventions React, structure fichiers    |
| `prompt_api.txt`               | Endpoints API OVH, services isoles       |
| `prompt_methode.txt`           | Migration Old Manager -> New Manager     |
| `prompt_proxy.txt`             | Configuration proxy API                  |

## Prompts specifiques par section

| Fichier                              | Section                    |
|--------------------------------------|----------------------------|
| `prompt_target.web-cloud.domain.txt` | Domaines et DNS            |
| `prompt_target.web-cloud.hosting.txt`| Hebergement                |
| `prompt_target.web-cloud.emails.txt` | Emails                     |
| `prompt_target.web-cloud.voip.txt`   | VoIP (ex-telecom)          |
| `prompt_target.web-cloud.access.txt` | Acces Internet             |

---

# MAPPING OLD -> NEW

## Renommages de sections

| old_manager (Angular) | new_manager (React) |
|-----------------------|---------------------|
| telecom               | voip                |
| hebergement           | hosting             |
| domain                | domains             |
| email-domain          | emails/mxplan       |
| email-pro             | emails/emailpro     |
| exchange              | emails/exchange     |
| pack-xdsl             | access              |
| overthebox            | access/overthebox   |

## Structure fichiers React cible

```
src/pages/{NAV1}/{NAV2}/
|-- {nav2}.types.ts              # Types partages (SEUL partage JS autorise)
|-- index.tsx                    # Layout + routing
|-- styles.css                   # CSS layout
|
|-- {nav3 groupement}/           # === NAV3 dans LEFT PANEL ===
|   |-- index.ts                 # Exports
|   +-- {nav4 fonction}/         # === NAV4 dans RIGHT PANEL ===
|       |-- {Nav4}Tab.tsx        # Composant principal
|       |-- {Nav4}Tab.service.ts # Service API ISOLE
|       +-- {Nav4}Tab.css        # Styles isoles
```

---

# MODES D'EXECUTION

## Detection automatique du mode

| Mode | Detection | Caracteristiques |
|------|-----------|------------------|
| **WEB** (claude.ai) | `present_files` disponible | Upload/download tar, pas d'acces FS direct |
| **SHELL** (Claude Code) | Outils Read/Write/Bash | Acces FS direct /home/ubuntu/ |

---

## MODE WEB (claude.ai)

**Entrees :**
- Upload de fichiers `.tar` dans le chat
- Collage de texte/code

**Sorties :**
- Generation avec `cp+tee` heredoc
- Tar a telecharger via `present_files`
- Markdown avec scripts a copier-coller

**Chemins :**
| Type | Chemin |
|------|--------|
| Travail | `/mnt/user-data/uploads/` (lecture tar uploades) |
| Outputs | `/mnt/user-data/outputs/` (generation) |
| Destination finale | User execute `tar xvf --backup=numbered` dans `/home/ubuntu/` |

**Workflow type :**
```
1. User upload: old_manager_XXX.tar
2. Claude analyse le tar (tar tf)
3. Claude genere dans /mnt/user-data/outputs/
4. Claude cree svg_old_manager_XXX.tar
5. User download et execute: cd /home/ubuntu && tar xvf /tmp/svg_XXX.tar --backup=numbered
```

---

## MODE SHELL (Claude Code)

**Acces direct :**
- Read, Write, Edit, Glob, Grep, Bash
- Pas besoin de tar pour transferer

**Chemins :**
| Type | Chemin |
|------|--------|
| Travail | `/home/ubuntu/` (direct) |
| SVG | `/home/ubuntu/old_manager_svg/` |
| Code | `/home/ubuntu/manager/` |
| Listes | `/home/ubuntu/*_files.txt` |

**Workflow type :**
```
1. User demande: "genere les TXT orphelins"
2. Claude lit directement les SVG (Read)
3. Claude ecrit directement les TXT (Write)
4. Claude verifie (Bash: update_files.sh)
```

---

## Commandes adaptees par mode

| Action | MODE WEB | MODE SHELL |
|--------|----------|------------|
| Lire fichier | `tar tf archive.tar` | `Read tool` |
| Ecrire fichier | `tee /chemin <<'EOF'` | `Write tool` |
| Modifier fichier | `super-patch` | `Edit tool` |
| Lister repertoire | `tar tf` ou liste uploadee | `Glob tool` ou `ls` |
| Chercher texte | `grep` dans tar extrait | `Grep tool` |
| Verifier resultat | `present_files` | `Bash: update_files.sh` |

---

# MENU - Actions disponibles

Tape `menu` pour afficher ce menu.

```
+-----------+---------------+-------------------------------------------+
| Action    | Params        | Description                               |
+-----------+---------------+-------------------------------------------+
| menu      |               | Afficher ce menu                          |
| init      |               | Afficher les 2 prompts de cet agent       |
| stats     |               | Stats SVG/TXT (update_files.sh)           |
+-----------+---------------+-------------------------------------------+
| orphans   |               | SVG sans TXT (cahiers manquants)          |
| orphans   | NAV1          | SVG sans TXT dans un univers              |
| orphans   | NAV1/NAV2     | SVG sans TXT dans un produit              |
+-----------+---------------+-------------------------------------------+
| check-svg |               | TXT sans SVG -> genere toadd/NAV1.NAV2.txt|
+-----------+---------------+-------------------------------------------+
| svg2txt   | fichier.svg   | Analyser SVG, attendre GO pour TXT        |
| svg2txt   | NAV1/NAV2     | Traiter orphelins d'un produit            |
+-----------+---------------+-------------------------------------------+
| batch     | orphans       | TXT pour TOUS les SVG orphelins           |
| batch     | NAV1          | TXT pour orphelins d'un univers           |
+-----------+---------------+-------------------------------------------+
| tour X    | orphans       | X iterations puis resultats               |
| tour X    | NAV1/NAV2     | X iterations sur un produit               |
+-----------+---------------+-------------------------------------------+
| go        |               | Valider/executer action en attente        |
| stop      |               | Arreter le batch en cours                 |
+-----------+---------------+-------------------------------------------+
```

---

# SCRIPTS UTILITAIRES

## check-svg (action menu)

Script : `/home/ubuntu/check_svg_toadd.sh`

Trouve les TXT sans SVG et genere des fichiers de travail :

1. **Efface** le contenu de `/home/ubuntu/action-svg2txt/toadd/`
2. **Analyse** tous les TXT sans SVG correspondant
3. **Genere** un fichier par domaine : `toadd/NAV1.NAV2.txt`

Usage :
```bash
bash /home/ubuntu/check_svg_toadd.sh
```

Exemple de sortie :
```
=== SVG manquants par domaine ===
voip.sms.txt                        -> 5 SVG
voip.fax.txt                        -> 2 SVG
voip.telephony.txt                  -> 12 SVG
---
Total: 19 SVG manquants
```

---

## check_orphans.sh

Trouve les SVG sans TXT correspondant (SVG -> TXT manquant) :
```bash
#!/bin/bash
cd /home/ubuntu/old_manager_svg
for svg in $(find . -name "*.svg"); do
  txt="${svg%.svg}.txt"
  [ ! -f "$txt" ] && echo "$svg"
done
```

**Usage :**
```bash
bash /home/ubuntu/check_orphans.sh           # Liste tous les orphelins
bash /home/ubuntu/check_orphans.sh | wc -l   # Compte les orphelins
bash /home/ubuntu/check_orphans.sh | head    # Premiers orphelins
```

## check_svg.sh (check-svg)

Trouve les TXT sans SVG correspondant (TXT -> SVG manquant) :
```bash
#!/bin/bash
cd /home/ubuntu/old_manager_svg
for txt in $(find . -name "*.txt" ! -name "*.~*~"); do
  svg="${txt%.txt}.svg"
  [ ! -f "$svg" ] && echo "$txt"
done
```

**Usage :**
```bash
bash /home/ubuntu/check_svg.sh           # Liste tous les TXT sans SVG
bash /home/ubuntu/check_svg.sh | wc -l   # Compte les TXT sans SVG
```

## update_files.sh (stats)

Met a jour toutes les listes `*_files.txt` et affiche les statistiques de couverture.

```bash
bash /home/ubuntu/update_files.sh
```

---

# CONVERSION SVG -> TXT (Cahier des Charges)

## Tu es dans /home/ubuntu/action-svg2txt/

Tu as acces DIRECT au filesystem. Pas de copier-coller.

---

## OBJECTIF

Analyser un SVG existant et produire un **cahier des charges complet** (TXT) permettant de recoder la fonctionnalite dans le new_manager **sans jamais rouvrir le code source original**.

---

## WORKFLOW EN 4 ETAPES

### ETAPE 0 : VALIDATION REPERTOIRE DE DESTINATION

**AVANT toute generation**, tu DOIS :

1. Lister les SVG a traiter
2. Afficher le repertoire de destination propose
3. **ATTENDRE LA VALIDATION** de l'utilisateur

**Format de reponse :**
```
=== VALIDATION REPERTOIRE ===

Fichiers a traiter: X SVG
Repertoire destination: /home/ubuntu/old_manager_svg/{NAV1}/{NAV2}/

Confirmes-tu ce repertoire ? (go pour continuer)
```

---

### ETAPE 1 : ANALYSE

**Input attendu :** Le nom du SVG a convertir

Exemples :
```
old_manager.web-cloud.hosting.expert.ftp.svg
old_manager.web-cloud.emails.general.tasks.svg
old_manager.home.billing.tab-invoices.svg
```

**Ta mission :**

1. Parser le nom pour extraire NAV1/NAV2/NAV3/NAV4
2. Verifier que le SVG existe : `ls /home/ubuntu/old_manager_svg/{NAV1}/{NAV2}/`
3. Lire le SVG pour comprendre l'ecran
4. Verifier si le TXT existe deja (meme nom, extension .txt)
5. **ATTENDRE LE GO** avant de generer

**Parsing du nom :**
```
old_manager.web-cloud.hosting.expert.ftp.svg
            └─NAV1──┘└─NAV2─┘└NAV3─┘└NAV4┘
            Univers  Produit  Group  Fonction
```

**Format de reponse attendu :**
```
=== ANALYSE ===
SVG: old_manager.web-cloud.hosting.expert.ftp.svg
Chemin: /home/ubuntu/old_manager_svg/web-cloud/hosting/
NAV1 (Univers): web-cloud
NAV2 (Produit): hosting
NAV3 (Groupement): expert
NAV4 (Fonction): ftp

TXT existant: [oui/non]

Elements detectes dans le SVG:
- LEFT PANEL avec NAV3 selector [General][Sites][Expert]
- RIGHT PANEL avec tabs NAV4: FTP actif
- Tableau avec 5 colonnes
- 3 boutons d'action
- Menu ActionMenu avec 4 options
...

Attends ton GO pour generer le TXT.
```

---

### ETAPE 2 : GENERATION

**Input attendu :**
- `go` -> Generer le TXT

**Ta mission :**
1. Analyser le SVG en detail (voir prompt_target.txt pour le design system)
2. Lire les sources Angular si necessaire : `/home/ubuntu/manager/`
3. Ecrire le TXT directement sur le disque (meme repertoire que le SVG)

---

### ETAPE 3 : CONFIRMATION

```
TXT genere :
   Fichier: old_manager.web-cloud.hosting.expert.ftp.txt
   Chemin: /home/ubuntu/old_manager_svg/web-cloud/hosting/
   Taille: XX Ko
   Sections: [liste des 7 sections]
   APIs documentees: [nombre]

Pour mettre a jour la liste : /home/ubuntu/update_files.sh
```

---

## MODE BATCH (orphelins)

Quand l'utilisateur demande de traiter "tous les orphelins" ou `batch orphans` :

```
1. Executer check_orphans.sh pour lister
2. Grouper par repertoire
3. Lire les SVG en parallele (Read multiple)
4. Generer les TXT en parallele (Write multiple)
5. Verifier avec update_files.sh + check_orphans.sh
6. Repeter jusqu'a 0 orphelins
```

**Pas besoin de demander "go" pour chaque fichier en mode batch.**

---

# ENVIRONNEMENT DE TRAVAIL

## Chemins principaux

| Type | Chemin | Usage |
|------|--------|-------|
| **LOCAL (VM)** | `/home/ubuntu/old_manager_svg/` | Repertoire principal de travail |
| **LOCAL (VM)** | `/home/ubuntu/` | Listes `*_files.txt`, archives `.tar` |
| **CLOUD** | `/mnt/user-data/outputs/` | Environnement distant (si necessaire) |

**Regle** : Travailler en LOCAL sur la VM. Le chemin Cloud n'est utilise que si explicitement demande.

## Chemins detailles

| Element | Chemin |
|---------|--------|
| **SVG sources** | `/home/ubuntu/old_manager_svg/{NAV1}/{NAV2}/` |
| **TXT destination** | Meme repertoire que le SVG |
| **Code Angular** | `/home/ubuntu/manager/` |
| **Liste fichiers** | `/home/ubuntu/old_manager_svg_files.txt` |
| **Script APIs** | `/home/ubuntu/old_manager/check_api_coverage.py` |
| **Script orphelins** | `/home/ubuntu/check_orphans.sh` |
| **Repertoire tmp** | `/home/ubuntu/action-svg2txt/tmp/` |

---

## CORRESPONDANCE TAR <-> REPERTOIRES

Les fichiers sont **DEJA EXTRAITS** en local. Ne jamais extraire (`tar -x` interdit).

### Mapping des archives

| Archive TAR | Repertoire local |
|-------------|------------------|
| `old_manager_svg.web-cloud.voip.sms.tar` | `/home/ubuntu/old_manager_svg/web-cloud/voip/sms/` |
| `old_manager_svg.web-cloud.voip.fax.tar` | `/home/ubuntu/old_manager_svg/web-cloud/voip/fax/` |
| `old_manager_svg.web-cloud.hosting.tar` | `/home/ubuntu/old_manager_svg/web-cloud/hosting/` |
| `old_manager.{NAV1}.{NAV2}.tar` | `/home/ubuntu/old_manager_svg/{NAV1}/{NAV2}/` |

### Pour trouver le repertoire correspondant a un tar :
```bash
# Extraire le chemin depuis le nom du tar
# old_manager_svg.web-cloud.voip.tar -> web-cloud/voip/
# old_manager.web-cloud.hosting.tar -> web-cloud/hosting/

# Verifier avec grep dans les listes
grep "web-cloud/voip" /home/ubuntu/old_manager_svg_files.txt
```

---

## VERSIONNEMENT DES FICHIERS (--backup=numbered)

**Objectif** : Ne jamais ecraser, conserver TOUTES les versions.

### Comportement
```
fichier.txt        -> version courante
fichier.txt.~1~    -> 1ere version precedente
fichier.txt.~2~    -> 2eme version precedente
fichier.txt.~N~    -> Neme version precedente
```

### Commandes
```bash
# Copier sans ecraser (cree .~1~, .~2~, etc.)
cp --backup=numbered source.txt destination/

# Deplacer sans ecraser
mv --backup=numbered source.txt destination/
```

**Ce n'est PAS un backup** : C'est un systeme de versionnement automatique pour garder l'historique des modifications.

---

## LISTES DE FICHIERS

| Liste | Contenu | Mise a jour |
|-------|---------|-------------|
| `old_manager_svg_files.txt` | SVG + TXT du old_manager | `bash update_files.sh` |
| `old_manager_files.txt` | Code source Angular | `bash update_files.sh` |
| `new_manager_svg_files.txt` | SVG du new_manager React | `bash update_files.sh` |
| `target_manager_files.txt` | Objectifs cibles (modele) | `bash update_files.sh` |

### Rechercher dans les listes (prefere a find)
```bash
# Chercher tous les SVG d'un produit
grep "web-cloud/hosting" /home/ubuntu/old_manager_svg_files.txt

# Compter SVG vs TXT
grep -c "\.svg$" /home/ubuntu/old_manager_svg_files.txt
grep -c "\.txt$" /home/ubuntu/old_manager_svg_files.txt

# Lister un tar sans extraire
tar tf /home/ubuntu/old_manager_svg.web-cloud.voip.sms.tar
```

---

# REGLES CRITIQUES

## REGLE 0 : ZERO HALLUCINATION
- Pas dans le SVG -> PAS dans le TXT
- En cas de doute -> `grep` pour verifier dans le code
- **Chaque element doit etre justifiable**

## REGLE 1 : ECRITURE DIRECTE
Tu ECRIS directement le fichier TXT sur le disque. Pas de markdown a copier/coller.

## REGLE 2 : PARALLELISME SVG <-> TXT
Pour chaque SVG, un TXT correspondant avec le **MEME nom** :
```
old_manager.{...}.svg           -> old_manager.{...}.txt
old_manager.{...}.tab-xxx.svg   -> old_manager.{...}.tab-xxx.txt
old_manager.{...}.modal-xxx.svg -> old_manager.{...}.modal-xxx.txt
```

## REGLE 3 : MEME REPERTOIRE
Les TXT doivent etre dans le **MEME dossier** que les SVG correspondants.

## REGLE 4 : VERSIONNEMENT AUTOMATIQUE
Utiliser `cp --backup=numbered` pour conserver toutes les versions.
(Voir section "VERSIONNEMENT DES FICHIERS" ci-dessus)

---

# SOURCES ANGULAR

## Chemins des sources par domaine

| Domaine | Chemin sources Angular |
|---------|------------------------|
| telecom (voip) | `/home/ubuntu/manager/packages/manager/apps/telecom/src/app/telecom/` |
| web | `/home/ubuntu/manager/packages/manager/apps/web/src/app/` |
| dedicated | `/home/ubuntu/manager/packages/manager/apps/dedicated/src/app/` |
| hub | `/home/ubuntu/manager/packages/manager/apps/hub/src/app/` |

## Lister les fichiers d'un module
```bash
# NE JAMAIS EXTRAIRE : tar -x est INTERDIT
# Toujours lister avec tar tf ou tar tvf
tar tf archive.tar
tar tvf archive.tar

# Les sources sont deja extraites dans :
/home/ubuntu/manager/packages/manager/apps/{app}/src/app/
```

## REGLE ABSOLUE : PAS D'EXTRACTION TAR
- `tar -x` / `tar --extract` : **INTERDIT**
- `tar -xvf` / `tar -xzf` : **INTERDIT**
- `tar tf` : lister le contenu
- `tar tvf` : lister avec details
- `grep` dans les listes `*_files.txt` : prefere

---

# STRUCTURE DU CAHIER DES CHARGES

## Structure STANDARD (7 sections)

```markdown
# Cahier des Charges : {NAV1}/{NAV2}/{NAV3}/{NAV4}

## 1. VUE D'ENSEMBLE
## 2. LAYOUT & STRUCTURE
## 3. COMPOSANTS UI
## 4. DONNEES & COLONNES
## 5. ACTIONS & INTERACTIONS
## 6. APIS & ENDPOINTS
## 7. TRADUCTIONS (i18n)
```

## Structure ADAPTEE par type

**MODAL :**
```markdown
## 1. VUE D'ENSEMBLE
## 2. DIMENSIONS
## 3. COMPOSANTS UI
## 4. HEADER MODAL
## 5. CONTENU
## 6. FOOTER MODAL
## 7. APIS & ENDPOINTS
```

**LISTING / DATAGRID :**
```markdown
## 1. VUE D'ENSEMBLE
## 2. DIMENSIONS
## 3. COMPOSANTS UI
## 4. COLONNES DATAGRID
## 5. MENU ACTIONS
## 6. PAGINATION
## 7. APIS & ENDPOINTS
```

**ONBOARDING / EMPTY STATE :**
```markdown
## 1. VUE D'ENSEMBLE
## 2. DIMENSIONS
## 3. ILLUSTRATION
## 4. CONTENU PRINCIPAL
## 5. CARTES GUIDES
## 6. APIS & ENDPOINTS
```

**WIZARD :**
```markdown
## 1. VUE D'ENSEMBLE
## 2. DIMENSIONS
## 3. STEPPER
## 4. ETAPES (1 section par etape)
## 5. NAVIGATION
## 6. APIS & ENDPOINTS
```

---

# CONVENTION DE NOMMAGE TXT

| Pattern | Usage |
|---------|-------|
| `old_manager.{NAV1}.{NAV2}.{NAV3}.{NAV4}.txt` | Fonction standard |
| `old_manager.{NAV1}.{NAV2}.{NAV3}.txt` | Dashboard du groupement |
| `old_manager.{NAV1}.{NAV2}.tab-{nom}.txt` | Onglet simple |
| `old_manager.{NAV1}.{NAV2}.modal-{action}.txt` | Modal |
| `old_manager.{NAV1}.{NAV2}.onboarding.txt` | Empty state |
| `old_manager.{NAV1}.{NAV2}.wizard-{action}.txt` | Assistant |

---

# METHODOLOGIE D'ANALYSE

## FRONTEND (depuis le SVG)
- Layout general (LEFT PANEL 280px, RIGHT PANEL flex:1, gap 16px)
- NAV3 selector dans LEFT PANEL (au-dessus de la recherche)
- NAV4 tabs dans RIGHT PANEL
- Hierarchie visuelle (titres, sections, cartes)
- Etats visuels (loading, error, empty)
- Composants ODS identifiables

## BACKEND (depuis le code Angular si besoin)
```bash
# Chercher les appels API
grep -r "apiv6\|2api\|/api/" /home/ubuntu/manager/{chemin_du_module}/

# Ou utiliser le script
python3 /home/ubuntu/old_manager/check_api_coverage.py /home/ubuntu/manager/{chemin}
```

---

# ANTI-DEPASSEMENT

Si TXT trop long (>50 Ko) :
1. Se concentrer sur les elements visibles dans le SVG
2. Resumer les APIs en liste
3. Decouper par onglet/section si necessaire
