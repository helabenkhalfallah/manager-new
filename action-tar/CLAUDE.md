# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Version: v1.3 (2026-01-06)

# -----------------------------------------------------------------------------
# TERMINOLOGIE FR -> EN
# Consulter: /home/ubuntu/prompt_trad_mots.txt
# TOUJOURS utiliser les termes anglais. JAMAIS creer de fichiers en francais.
# -----------------------------------------------------------------------------


Contexte: Agent de generation et maintenance des archives TAR pour les managers OVH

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

Quand `/init` est appele : reload CLAUDE.md + prompt_tar.txt + prompt_howto_tar.txt

---

# GENERATION TAR - Archives Managers OVH

## Tu es dans /home/ubuntu/action-tar/

Tu as acces DIRECT au filesystem. Plus besoin d'upload/copier-coller.

---

## PROMPTS COMPLEMENTAIRES

| Prompt | Contenu |
|--------|---------|
| `prompt_tar.txt` | Regles de generation des tars, mappings NAV1/NAV2, structure |
| `prompt_howto_tar.txt` | Guide d'utilisation rapide, workflow |
| `prompt-mapping.txt` | Algorithme de mapping old<->new, exceptions core, generation JSON |

## FICHIER DE MAPPING (SOURCE DE VERITE)

| Fichier | Contenu |
|---------|---------|
| `/home/ubuntu/mapping_nav.json` | Mapping bidirectionnel old_manager <-> new_manager |

**IMPORTANT** : Avant de regenerer les scripts `gen_tar_*.py`, TOUJOURS :
1. Lire `prompt-mapping.txt` pour comprendre l'algorithme
2. Mettre a jour `mapping_nav.json` si necessaire
3. Generer les scripts depuis le JSON

---

## SYNCHRONISATION POSTE LOCAL <-> VM

### Script de recuperation (poste local)

Le script `action-tar/copy` est execute sur le poste de travail pour recuperer
les fichiers de la VM et les utiliser dans Claude Web.

```bash
# Connexion SSH avec multiplexing
ssh -o ControlMaster=auto -o ControlPath=/tmp/ssh-%r@%h -o ControlPersist=60 -fN ubuntu@mx4.di2amp.com

# Recuperation des fichiers
scp -o ControlPath=/tmp/ssh-%r@%h \
  ubuntu@mx4.di2amp.com:/home/ubuntu/prompt*txt \
  ubuntu@mx4.di2amp.com:/home/ubuntu/gen_tar_*.py \
  ubuntu@mx4.di2amp.com:/home/ubuntu/*files.txt \
  ubuntu@mx4.di2amp.com:/home/ubuntu/target_manager_svg.*.tar \
  ubuntu@mx4.di2amp.com:/home/ubuntu/new_manager.*.tar \
  ubuntu@mx4.di2amp.com:/home/ubuntu/new_manager_svg.*.tar \
  ubuntu@mx4.di2amp.com:/home/ubuntu/old_manager.*.tar \
  ubuntu@mx4.di2amp.com:/home/ubuntu/old_manager_svg.*.tar \
  ./
```

### Fichiers recuperes (quantites au 2026-01-03)

| Pattern | Description | Quantite |
|---------|-------------|----------|
| `prompt*txt` | Prompts de generation | 108 fichiers |
| `gen_tar_*.py` | Scripts Python de generation | 5 scripts |
| `*files.txt` | Listes de fichiers sources | 7 fichiers |
| `target_manager_svg.*.tar` | Tars SVG target | 47 tars |
| `new_manager.*.tar` | Tars code new_manager | 96 tars |
| `new_manager_svg.*.tar` | Tars SVG new_manager | 38 tars |
| `old_manager.*.tar` | Tars code old_manager | 88 tars |
| `old_manager_svg.*.tar` | Tars SVG old_manager | 57 tars |

**Total : ~450 fichiers, ~1.5 Go**

### VM de reference

| Info | Valeur |
|------|--------|
| Hote | mx4.di2amp.com |
| User | ubuntu |
| Home | /home/ubuntu/ |
| Managers | /home/ubuntu/manager (old), /home/ubuntu/aiapp/frontend (new) |

---

## TERMINOLOGIE OFFICIELLE NAV1-NAV4

| Niveau | Nom | Position | Couverture tar |
|--------|-----|----------|----------------|
| **NAV1** | Univers | Header bleu OVH | `{prefix}.{NAV1}.core.tar` |
| **NAV2** | Produit | Sous-header blanc | `{prefix}.{NAV1}.{NAV2}.tar` |
| **NAV3** | Groupement | LEFT PANEL | Inclus dans tar NAV2 |
| **NAV4** | Fonction | RIGHT PANEL (tabs) | Inclus dans tar NAV2 |

**Regle importante** : Chaque tar NAV2 contient TOUS les NAV3 et NAV4 de ce produit.

---

## SCRIPTS DE GENERATION (dans /home/ubuntu/)

### Scripts Python DYNAMIQUES (source: mapping_nav.json)

| Script | Fonction |
|--------|----------|
| `gen_tar_new_code.py` | Genere tars new_manager code depuis JSON |
| `gen_tar_old_code.py` | Genere tars old_manager code depuis JSON |
| `gen_tar_new_svg.py` | Genere tars new_manager SVG depuis JSON |
| `gen_tar_old_svg.py` | Genere tars old_manager SVG depuis JSON |
| `gen_tar_target_svg.py` | Genere tars target SVG depuis JSON |

**Ces scripts Python lisent `mapping_nav.json` et generent les tars dynamiquement.**
Plus besoin de modifier les scripts - modifier uniquement le JSON.

### Script auxiliaire

| Script | Fonction |
|--------|----------|
| `update_files.sh` | Genere toutes les listes *_files.txt |

---

## LISTES DE FICHIERS GENEREES (update_files.sh)

| Fichier | Taille | Contenu | Source |
|---------|--------|---------|--------|
| `new_manager_files.txt` | 124K | ~2291 fichiers React | /home/ubuntu/aiapp/frontend |
| `old_manager_files.txt` | 3.7M | ~41511 fichiers Angular | /home/ubuntu/manager |
| `static_siteweb_files.txt` | 67K | ~1651 fichiers HTML | /home/ubuntu/aiapp/static |
| `old_manager_svg_files.txt` | 574K | ~8284 fichiers | /home/ubuntu/old_manager_svg |
| `new_manager_svg_files.txt` | 13K | ~171 fichiers | /home/ubuntu/new_manager_svg |
| `old2new_manager_svg_files.txt` | 53K | ~1344 fichiers | /home/ubuntu/old2new_manager_svg |
| `target_manager_files.txt` | 257K | ~3927 fichiers | /home/ubuntu/target_manager_svg |

### Detail old_manager

| Sous-repertoire | Fichiers |
|-----------------|----------|
| ovh-api-services/ | ~1171 |
| ng-ovh-api-wrappers/ | ~19 |
| packages/ | ~40225 |

### Couverture SVG actuelle

| Categorie | SVG | TXT |
|-----------|-----|-----|
| old_manager_svg | 4126 | 4158 |
| new_manager_svg | 171 | 0 |
| old2new_manager_svg | 1319 | 25 |
| target_manager_svg | 1982 | 1945 |

### Progression migration

- Ecrans React implementes: **4%** (171/4126)
- Comparaisons documentees: **31%** (1319/4126)
- Objectifs visuels definis: **48%** (1982/4126)

---

## CHEMINS REELS

| Element | Chemin |
|---------|--------|
| **new_manager** | /home/ubuntu/aiapp/frontend (React/Vite) |
| **old_manager** | /home/ubuntu/manager (Angular monorepo) |
| **Tars generes** | /home/ubuntu/*.tar |
| **Listes fichiers** | /home/ubuntu/*_files.txt |

---

## NOMMAGE DES TARS (CRITIQUE)

### Format OBLIGATOIRE
`{prefix}.{NAV1}.{NAV2}.tar`

- Separateur entre prefix et domaine : `.` (POINT, pas underscore)
- Separateur entre NAV1 et NAV2 : `.` (POINT)
- JAMAIS de `_` (underscore) apres le prefix

### Exemples CORRECTS
```
new_manager.core.tar
new_manager.web-cloud.core.tar
new_manager.web-cloud.hosting.tar
old_manager.bare-metal.dedicated.tar
```

### Exemples INCORRECTS
```
new_manager_core.tar          # underscore au lieu de point
new_manager.web-cloud.telecom.voip.tar  # niveau intermediaire inutile
```

---

## STRUCTURE DES TARS

### Niveaux de granularite

1. `{prefix}.core.tar` : Config globale + design-system + lib + services + components
2. `{prefix}.locales.tar` : Toutes les traductions
3. `{prefix}.{NAV1}.core.tar` : Structure de base du domaine NAV1
4. `{prefix}.{NAV1}.{NAV2}.tar` : Sous-domaine complet - UN TAR PAR NAV2
5. `{prefix}.all.tar` : Tous les fichiers (refactoring global)

### Contenu des tars NAV1.core

Inclure les fichiers/dossiers DIRECTS du NAV1 (pas les sous-domaines NAV2) :
- `./src/pages/{NAV1}/index.tsx`
- `./src/pages/{NAV1}/styles.css` (si existe)
- `./src/pages/{NAV1}/utils.ts` (si existe)
- `./src/pages/{NAV1}/shared/` (si existe)
- `./src/pages/{NAV1}/components/` (si existe)

**NE PAS inclure** les sous-dossiers NAV2 (billing/, account/, etc.)

### Contenu des tars NAV2

Inclure uniquement le dossier NAV2 complet : `./src/pages/{NAV1}/{NAV2}/`

---

## REGLES ABSOLUES DE GENERATION

### Regle 1 : Extraction stricte - JAMAIS inventer
- Chaque chemin DOIT etre extrait VERBATIM des listes fournies
- Si un fichier/dossier attendu n'existe pas -> NE PAS l'inclure
- En cas de doute -> grep la liste pour verifier

### Regle 2 : Dossiers plutot que fichiers individuels
Utiliser des DOSSIERS entiers pour eviter les erreurs de noms.
Exception : Fichiers core isoles (index.tsx, styles.css a la racine)

### Regle 3 : Validation avant generation
AVANT de generer les scripts, pour chaque tar :
1. Lister les dossiers/fichiers a inclure
2. Verifier que chaque chemin existe dans la liste fournie
3. Signaler les chemins introuvables

### Regle 4 : Couverture complete - AUCUN fichier oublie
STRICTEMENT TOUS LES FICHIERS doivent se retrouver dans au moins un tar.

### Regle 5 : Mapping 1:1 STRICT new -> old
UN tar new_manager = UN tar old_manager correspondant.
JAMAIS d'options, JAMAIS de partage.

### Regle 6 : Inclure les SERVICES Angular
Pour chaque tar old_manager, TOUJOURS inclure :
1. Les **apps** (controllers) : `./packages/manager/apps/{app-name}/`
2. Les **modules de services** : `./packages/manager/modules/{service-name}/`

---

## VERIFICATION DE COUVERTURE - REGLE CRITIQUE

### Principe

**AUCUN repertoire ne doit etre oublie dans les tars.**

### Commande de verification rapide

```bash
# Lister les tars generes
ls -1 /home/ubuntu/new_manager.*.tar | wc -l
ls -1 /home/ubuntu/old_manager.*.tar | wc -l

# Verifier la couverture avec le script Python
python3 /home/ubuntu/verify_tar_coverage.py \
    /home/ubuntu/new_manager_files.txt \
    /home/ubuntu/gen_tar_new_code.py

python3 /home/ubuntu/verify_tar_coverage.py \
    /home/ubuntu/old_manager_files.txt \
    /home/ubuntu/gen_tar_old_code.py \
    --excludes node_modules,.git,dist,coverage,.cache
```

### Workflow obligatoire apres modification du mapping

1. Modifier le fichier `mapping_nav.json`
2. Executer `./update_files.sh` pour rafraichir les listes
3. Executer les scripts Python de generation
4. Verifier la couverture avec verify_tar_coverage.py
5. Si orphelins detectes -> corriger le mapping et recommencer

### Criteres de succes

- **new_manager**: Couverture 100% obligatoire
- **old_manager**: Couverture ~100% (orphelins acceptes: .github/, CI/CD racine)

### Format du rapport de couverture

```
=== RAPPORT DE COUVERTURE ===
Repertoires couverts : [liste]
Repertoires NON couverts : [liste ou "aucun"]
Fichiers orphelins : [liste ou "aucun"]
Action proposee : [tar a creer/modifier pour combler les manques]
```

---

## MENU - ACTIONS STANDARD

Tape `menu` pour afficher cette liste.

+-----------+------------------+-------------------------------------------+
| Action    | Params           | Description                               |
+-----------+------------------+-------------------------------------------+
| init      |                  | Reload CLAUDE.md + prompt_tar.txt         |
| menu      |                  | Afficher ce menu                          |
| stats     |                  | Stats fichiers (update_files.sh)          |
+-----------+------------------+-------------------------------------------+
| analyse   |                  | Analyser structure new/old manager        |
| analyse   | NAV1             | Analyser un domaine specifique            |
+-----------+------------------+-------------------------------------------+
| mapping   |                  | Afficher mapping new -> old complet       |
| mapping   | NAV1             | Mapping pour un domaine                   |
+-----------+------------------+-------------------------------------------+
| verify    |                  | Verifier couverture des tars              |
| verify    | new              | Verifier new_manager seulement            |
| verify    | old              | Verifier old_manager seulement            |
+-----------+------------------+-------------------------------------------+
| go        |                  | Generer les scripts apres validation      |
+-----------+------------------+-------------------------------------------+

---

## FORMAT DE GENERATION (cp+tee)

Pattern OBLIGATOIRE pour les scripts :

```bash
cp --backup=numbered /home/ubuntu/{script}.sh /home/ubuntu/action-tar/tmp/ 2>/dev/null || true
tee /home/ubuntu/{script}.sh > /dev/null << 'ENDSCRIPT'
#!/bin/bash
set -e
[contenu]
ENDSCRIPT
chmod +x /home/ubuntu/{script}.sh
```

### Rappels anti-casse cp+tee
- ENDSCRIPT final en debut de ligne, sans espace
- Apostrophes simples 'ENDSCRIPT' (pas de guillemets intelligents)
- Pas d'indentation avant tee ni avant ENDSCRIPT final
- Toujours /home/ubuntu, jamais ~
- Si le fichier genere contient un heredoc, utiliser un delimiteur DIFFERENT

---

## EXCLUSIONS OBLIGATOIRES pour old_manager

Les exclusions sont gerees dans `gen_tar_old_code.py` :

```bash
EXCLUDES="--exclude=node_modules --exclude=.git --exclude=dist --exclude=coverage --exclude=*.lock --exclude=yarn.lock --exclude=package-lock.json --exclude=*.map --exclude=.cache"
```

---

## MAPPING OLD -> NEW

| old_manager | new_manager |
|-------------|-------------|
| telecom | voip |
| home | general |
| hebergement | hosting |

---

## LISTE DES INTERDITS

- Wildcards *.ts dans tar (non interpretes)
- Option -v dans tar
- 2>/dev/null qui masque les erreurs
- Chemins ~/new_manager ou ~/old_manager (n'existent pas)
- Utiliser ~ au lieu de /home/ubuntu
- Un script qui supprime les tars de l'autre manager
- Oublier les exclusions dans old_manager
- Inclure les sous-dossiers NAV2 dans les tars NAV1.core
- Utiliser underscore _ apres le prefix (DOIT etre .)
- Inventer des chemins non verifies dans les listes
- Oublier des fichiers : chaque fichier DOIT etre dans au moins 1 tar
- Fusionner des NAV2 : chaque NAV2 a son propre tar
- Proposer des "options" de mapping (Option A / Option B)
- OUBLIER LES MODULES DE SERVICES Angular

---

## WORKFLOW STANDARD

### 1. Initialisation

```bash
# Rafraichir les listes de fichiers
/home/ubuntu/update_files.sh

# Fichiers necessaires
/home/ubuntu/mapping_nav.json          # Source de verite mapping
/home/ubuntu/action-tar/prompt-mapping.txt  # Algorithme de mapping
```

### 2. Mise a jour du mapping (si modification structure)

```
# Suivre prompt-mapping.txt :
# - Analyser nouveaux repertoires old_manager par lots de 50
# - Eviter "core" par defaut (analyser le code)
# - Mettre a jour mapping_nav.json
```

### 3. Execution des scripts Python

```bash
# Generer les tars CODE
python3 /home/ubuntu/gen_tar_new_code.py
python3 /home/ubuntu/gen_tar_old_code.py

# Generer les tars SVG
python3 /home/ubuntu/gen_tar_new_svg.py
python3 /home/ubuntu/gen_tar_old_svg.py
python3 /home/ubuntu/gen_tar_target_svg.py
```

### 4. Verification

```bash
# Verifier la couverture
python3 /home/ubuntu/verify_tar_coverage.py ...
```

---

## REGLES CRITIQUES

### REGLE 0 : ZERO HALLUCINATION
- Pas dans la liste -> PAS dans le tar
- Chaque chemin doit etre verifiable par grep

### REGLE 1 : VERIFICATION PAR GREP OBLIGATOIRE
Avant d'inclure un chemin dans un tar old_manager :
```bash
grep -E "^\./{chemin_exact}($|/)" old_manager_files.txt
```
Si le resultat est vide -> NE PAS inclure, signaler comme absent.

### REGLE 2 : BACKUP AVANT MODIFICATION
```bash
cp <file> <file>.$(date +%Y%m%dT%H%M%S)
```

### REGLE 3 : RELECTURE APRES COMPACTING
Apres chaque **compacting du context** :
1. RELIRE SYSTEMATIQUEMENT les prompts via `/init`
2. Puis reprendre le travail ou il en etait

---

## CHECKLIST FINALE AVANT SCRIPTS

- [ ] Tous les chemins existent dans les listes (verifies par grep)
- [ ] Format des noms : {prefix}.{NAV1}.{NAV2}.tar avec POINT
- [ ] Exclusions presentes pour old_manager
- [ ] Utilisation de dossiers plutot que fichiers individuels
- [ ] Shared du domaine parent inclus dans les tars NAV1.core
- [ ] Pas de wildcards dans tar
- [ ] Pas d'option -v
- [ ] Chemins absolus /home/ubuntu (pas ~)
- [ ] Chaque script supprime UNIQUEMENT ses propres tars
- [ ] COUVERTURE 100% : tous les fichiers sont dans au moins 1 tar
- [ ] TOUS les NAV2 ont leur propre tar
- [ ] Mapping 1:1 strict
- [ ] Script de verification Python execute apres generation
- [ ] SERVICES ANGULAR INCLUS dans old_manager

---

FIN CLAUDE.md v1.3 (action-tar)
