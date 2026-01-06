# CLAUDE.md - Vue d'Ensemble du Projet New Manager OVHcloud

Version: v5.0 (2026-01-03)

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
- Analyser ou resumer ce CLAUDE.md

**TU ATTENDS.** Point final. Tu te tiens pret, c'est tout.

Tu ne fais **RIEN** tant que l'utilisateur ne te donne pas une instruction explicite.

---

# 1. OBJECTIF DU PROJET

Reecriture complete du **Manager OVHcloud** : migration de l'ancien manager (Angular/AngularJS) vers un **New Manager** en React/TypeScript.

| Manager | URL | Technologie |
|---------|-----|-------------|
| **Old Manager** | https://manager.eu.ovhcloud.com | Angular/AngularJS |
| **New Manager** | https://manager.di2amp.com | React/TypeScript |

**Strategie** : NE PAS faire de redirections vers l'old manager. REECRIRE chaque fonctionnalite en identifiant les appels API dans le code source legacy.

---

# 2. PIPELINE GLOBAL (9 AGENTS)

## 2.1 Schema du pipeline

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                         PIPELINE                                                 │
├─────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                                  │
│  ╔═══════════════════════════════════════════════════════════════════════════════════════════╗  │
│  ║                           PHASE 1 : EXTRACTION                                             ║  │
│  ╚═══════════════════════════════════════════════════════════════════════════════════════════╝  │
│                                                                                                  │
│     old_manager (/home/ubuntu/manager/)                                                          │
│          │                                                                                      │
│          ▼                                                                                      │
│     ┌──────────┐                                                                                │
│     │action-tar│ ───► old_manager.*.tar, new_manager.*.tar                                      │
│     └────┬─────┘                                                                                │
│          │                                                                                      │
│          ▼                                                                                      │
│     ┌──────────────┐                                                                            │
│     │action-old-svg│ ───► old_manager_svg/*.svg (captures visuelles)                            │
│     └──────┬───────┘                                                                            │
│            │                                                                                    │
│            ▼                                                                                    │
│     ┌─────────────────┐                                                                         │
│     │action-old-svg2txt│ ───► old_manager_svg/*.txt (cahiers des charges + APIs)                │
│     └────────┬────────┘                                                                         │
│              │                                                                                  │
│  ╔═══════════╧═════════════════════════════════════════════════════════════════════════════════╗│
│  ║                           PHASE 2 : DESIGN                                                 ║│
│  ╚═══════════╤═════════════════════════════════════════════════════════════════════════════════╝│
│              │                                                                                  │
│              ▼                                                                                  │
│     ┌───────────────────┐                                                                       │
│     │action-prompt-target│ ───► prompt_target.NAV1.NAV2.txt (arbo + specs)                      │
│     └─────────┬─────────┘                                                                       │
│               │                                                                                 │
│               ▼                                                                                 │
│     ┌────────────┐                                                                              │
│     │action-target│ ───► target_manager_svg/*.svg + *.txt + *.json                              │
│     └──────┬─────┘                                                                              │
│            │                                                                                    │
│  ╔═════════╧═════════════════════════════════════════════════════════════════════════════════╗  │
│  ║                    PHASE 3 : PRODUCTION (3 branches paralleles)                            ║  │
│  ╚═════════╤═══════════════════════╤═══════════════════════╤═════════════════════════════════╝  │
│            │                       │                       │                                    │
│            ▼                       ▼                       ▼                                    │
│     ┌─────────────┐         ┌───────────┐          ┌──────────────┐                             │
│     │action-static│         │action-code│          │action-doc-api│                             │
│     └──────┬──────┘         └─────┬─────┘          └──────┬───────┘                             │
│            │                      │                       │                                     │
│            │                      ▼                       ▼                                     │
│            │               aiapp/frontend/         /var/www/aiapp/doc/                          │
│            │                      │                (documentation API)                          │
│            │                      ▼                                                             │
│            │               ┌──────────────┐                                                     │
│            │               │action-new-svg│ ───► new_manager_svg/                               │
│            │               └──────┬───────┘                                                     │
│            │                      │                                                             │
│            │                      ▼                                                             │
│            │         COMPARAISON: new_manager_svg vs target_manager_svg                         │
│            │                      │                                                             │
│            └──────────────────────┤                                                             │
│                                   ▼                                                             │
│                            aiapp/static/                                                        │
│                       (prototype HTML cliquable)                                                │
│                                                                                                  │
└─────────────────────────────────────────────────────────────────────────────────────────────────┘
```

## 2.2 Resume des 9 agents

| # | Agent | Repertoire | Role | Input | Output |
|---|-------|------------|------|-------|--------|
| 1 | **action-tar** | `/home/ubuntu/action-tar/` | Archives TAR | *_files.txt | old_manager.*.tar, new_manager.*.tar |
| 2 | **action-old-svg** | `/home/ubuntu/action-old-svg/` | SVG depuis Angular | manager/, tar | old_manager_svg/*.svg |
| 3 | **action-old-svg2txt** | `/home/ubuntu/action-old-svg2txt/` | TXT depuis SVG | old_manager_svg/*.svg | old_manager_svg/*.txt |
| 4 | **action-prompt-target** | `/home/ubuntu/action-prompt-target/` | Specs arbo/design | old_manager_svg/ | prompt_target.NAV1.NAV2.txt |
| 5 | **action-target** | `/home/ubuntu/action-target/` | SVG cibles | old_manager_svg/ + prompt_target.*.txt | target_manager_svg/ |
| 6 | **action-static** | `/home/ubuntu/action-static/` | Prototype HTML | new_manager_svg/ OU target_manager_svg/ | aiapp/static/ |
| 7 | **action-code** | `/home/ubuntu/action-code/` | Code React | target_manager_svg/ | aiapp/frontend/src/ |
| 8 | **action-new-svg** | `/home/ubuntu/action-new-svg/` | SVG depuis React + comparaison | aiapp/frontend/ | new_manager_svg/ |
| 9 | **action-doc-api** | `/home/ubuntu/action-doc-api/` | Doc API (ALL/NAV3/Unused) | prompt_target + aiapp/frontend/src/ | /var/www/aiapp/doc/ |

---

# 3. LOGIQUE DE SELECTION SVG (action-static)

**action-static** utilise les SVG les plus recents disponibles :

```
PRIORITE 1: new_manager_svg/    (si existe)
    ↓ sinon
PRIORITE 2: target_manager_svg/ (fallback)
```

```bash
# Verification automatique
if [ -d "/home/ubuntu/new_manager_svg/${NAV1}/${NAV2}" ]; then
    SVG_SOURCE="/home/ubuntu/new_manager_svg/${NAV1}/${NAV2}"
    echo "Using new_manager_svg (code React actuel)"
else
    SVG_SOURCE="/home/ubuntu/target_manager_svg/${NAV1}/${NAV2}"
    echo "Using target_manager_svg (objectif UX)"
fi
```

**Avantage** : Le site static reflete toujours l'etat le plus recent du manager.

---

# 4. PRINCIPE DE DEFACTORISATION

**IMPORTANT** : La defactorisation n'est PAS une phase finale. C'est un **PRINCIPE DE CONCEPTION** applique DES LE DEPART.

## 4.1 Concept

> "Chaque fonction (NAV4) est une ile. Chaque groupement (NAV3) est un archipel.
> Aucun pont entre les iles. Ni en JS, ni en CSS."

## 4.2 Quand l'appliquer

| Situation | Action |
|-----------|--------|
| **action-code** genere du nouveau code | Code DEJA defactorise (prompt_split integre) |
| Code existant non-defactorise | Appliquer prompt_split comme CORRECTIF |

## 4.3 Regles d'isolation

### INTERDIT

```typescript
import { sslService } from "../../sites/ssl/SslTab.service";  // INTERDIT
import { hostingService } from "../hosting.service";          // INTERDIT
import "../../sites/ssl/SslTab.css";                          // INTERDIT
```

### AUTORISE

```typescript
import { ovhGet, ovhPost } from "@/services/api";            // OK (API globale)
import type { HostingInfo } from "../../hosting.types";       // OK (types NAV2)
import { ftpService } from "./FtpTab.service";                // OK (service local)
```

---

# 5. PROMPTS : HIERARCHIE ET USAGE

## 5.1 Prompts globaux (design system)

| Prompt | Usage | Quand |
|--------|-------|-------|
| `prompt_target.txt` | Design system global | Tous les agents visuels |
| `prompt_target_check.txt` | Verification conformite | Validation SVG |
| `prompt_target_sidecar_left.txt` | Specs LEFT PANEL | Sidebar |
| `prompt_split.txt` | Defactorisation | action-code |
| `prompt_split_layout_method.txt` | Specs CSS | Layout |

## 5.2 Prompts par section

| Prompt | Genere par | Utilise par |
|--------|------------|-------------|
| `prompt_target.NAV1.NAV2.txt` | **action-prompt-target** | action-target, action-code |
| `prompt_target.NAV1.NAV2-screenshot.txt` | **action-prompt-target** | action-target |

## 5.3 Prompts operationnels

| Prompt | Usage |
|--------|-------|
| `prompt_svg.txt` | action-old-svg : generer SVG depuis Angular |
| `prompt_svg2txt.txt` | action-old-svg2txt : generer TXT depuis SVG |
| `prompt_doc_api.txt` | action-doc-api : documentation API JSON |
| `prompt_api.txt` | Architecture API OVH |
| `prompt_methode.txt` | Methode de migration |
| `prompt_proxy.txt` | Proxy OVH |

## 5.4 Prompts howto (mode d'emploi)

| Prompt | Pour quel agent |
|--------|-----------------|
| `prompt_howto_tar.txt` | action-tar |
| `prompt_howto_svg.txt` | action-old-svg |
| `prompt_howto_svg2txt.txt` | action-old-svg2txt |
| `prompt_howto_target.txt` | action-target |
| `prompt_howto_target_howto.txt` | action-prompt-target |
| `prompt_howto_static.txt` | action-static |
| `prompt_howto_code.txt` | action-code |
| `prompt_howto_split.txt` | Defactorisation |

---

# 6. TERMINOLOGIE NAV1-NAV4

| Niveau | Nom | Position | Exemple |
|--------|-----|----------|---------|
| **NAV1** | Univers | Header bleu (50px) | Web Cloud, Public Cloud |
| **NAV2** | Produit | Sous-header blanc (40px) | Domains, Hosting, Emails |
| **NAV3** | Groupement | LEFT PANEL (au-dessus recherche) | [General] [Sites] [Expert] |
| **NAV4** | Fonction | RIGHT PANEL (tabs) | FTP, SSL, BDD, CDN |

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ NAV1 - Univers (Header bleu OVH) - height: 50px                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ NAV2 - Produit (Sous-header blanc) - height: 40px                           │
├───────────────────────┬─────────────────────────────────────────────────────┤
│ LEFT PANEL (280px)    │ RIGHT PANEL (flex: 1)                               │
│ ┌───────────────────┐ │ ┌─────────────────────────────────────────────────┐ │
│ │ NAV3 - Groupement │ │ │ Titre service                                   │ │
│ │ [General][Sites]  │ │ ├─────────────────────────────────────────────────┤ │
│ ├───────────────────┤ │ │ NAV4 - Fonction                                 │ │
│ │ Region (optionnel)│ │ │ [FTP] [SSL] [BDD] [CDN] [Cron]                  │ │
│ ├───────────────────┤ │ ├─────────────────────────────────────────────────┤ │
│ │ Rechercher...     │ │ │ Contenu de l'onglet selectionne                 │ │
│ ├───────────────────┤ │ │                                                 │ │
│ │ o Tous les svc    │ │ │                                                 │ │
│ │ ● service-1       │ │ │                                                 │ │
│ └───────────────────┘ │ └─────────────────────────────────────────────────┘ │
└───────────────────────┴─────────────────────────────────────────────────────┘
```

---

# 7. SPECS CSS (PIXEL PERFECT)

| Element | Valeur | Tolerance |
|---------|--------|-----------|
| NAV1 height | 50px | 0 |
| NAV2 height | 40px | 0 |
| Gap NAV2→Content | 15px | 0 |
| Sidebar width | 280px | 0 |
| Gap panels | 16px | 0 |
| Margins | 24px | 0 |

```css
.{prefix}-split {
  padding: 15px 24px 24px 24px;
  gap: 16px;
}
.{prefix}-sidebar {
  width: 280px;
  min-width: 280px;
  max-width: 280px;
}
```

---

# 8. SOURCES ET DESTINATIONS

## Repertoires principaux

| Element | Chemin |
|---------|--------|
| Old Manager (Angular) | `/home/ubuntu/manager/` |
| New Manager (React) | `/home/ubuntu/aiapp/frontend/` |
| Static Prototype | `/home/ubuntu/aiapp/static/` |
| Documentation API | `/var/www/aiapp/doc/` |

## Repertoires SVG

| Element | Chemin | Genere par |
|---------|--------|------------|
| old_manager_svg | `/home/ubuntu/old_manager_svg/` | action-old-svg |
| target_manager_svg | `/home/ubuntu/target_manager_svg/` | action-target |
| new_manager_svg | `/home/ubuntu/new_manager_svg/` | action-new-svg |

## Archives

| Pattern | Exemple |
|---------|---------|
| `old_manager.{NAV1}.{NAV2}.tar` | `old_manager.web-cloud.hosting.tar` |
| `new_manager.{NAV1}.{NAV2}.tar` | `new_manager.web-cloud.hosting.tar` |
| `target_manager_svg.{NAV1}.{NAV2}.tar` | `target_manager_svg.web-cloud.hosting.tar` |

---

# 9. COMMANDES RAPIDES

## Build

```bash
cd /home/ubuntu/aiapp/frontend && npm run build:dev
node /home/ubuntu/aiapp/frontend/scripts/check-i18n.cjs
/home/ubuntu/aiapp/scripts/D1-build_frontend_dev.sh
```

## Archives

```bash
tar tf /home/ubuntu/old_manager.web-cloud.hosting.tar | head -50
bash /home/ubuntu/update_files.sh
```

---

# 10. REGLES CRITIQUES

## 10.1 Regles de comportement (PRIORITE ABSOLUE)

1. **JAMAIS D'ACTION SANS INSTRUCTION EXPLICITE** : `/init` = relire, PAS modifier. Une commande de lecture n'est JAMAIS une autorisation de modification.
2. **BACKUP OBLIGATOIRE AVANT TOUTE MODIFICATION** : `cp fichier.ext fichier.ext.$(date +%Y%m%dT%H%M%S)` - AVANT d'ecrire, TOUJOURS.
3. **VERIFIER AVANT ROLLBACK** : Avant de restaurer un backup, LIRE son contenu et confirmer que c'est la bonne version (verifier le numero de version, la date, le contenu).
4. **INTERPRETER STRICTEMENT** : Les commandes du menu ont un sens precis. `reload` ≠ `modify`, `load` ≠ `edit`, `diff` ≠ `patch`.

## 10.2 Regles techniques

5. **TARGET = OBJECTIF STRICT** : Le SVG target est l'objectif visuel exact
6. **DEFACTORISATION** : Principe de conception, pas phase finale
7. **JAMAIS tar -x** sans lister d'abord
8. **ZERO HALLUCINATION** : Pas dans le SVG → pas dans le TXT
9. **APRES COMPACTING** → /init obligatoire
10. **PAS DE NAV5** : Si sous-navigation, faire page longue avec sections

---

# 11. MENU ACTIONS

```
----------+------------------------+------------------------------------------
action    | params                 | description
----------+------------------------+------------------------------------------
init      |                        | reload CLAUDE.md + prompts
menu      |                        | afficher ce menu
stats     |                        | stats fichiers (update_files.sh)
----------+------------------------+------------------------------------------
load      | <NAV1>                 | charger old + new manager
load      | <NAV1>/<NAV2>          | charger section specifique
----------+------------------------+------------------------------------------
target    | <NAV1>/<NAV2>          | charger target SVG/TXT
----------+------------------------+------------------------------------------
diff      | <NAV1>/<NAV2>          | comparer new vs target (UX)
analyze   | <NAV1>/<NAV2>          | analyser structure et API calls
strategy  | <NAV1>/<NAV2>          | proposer strategie modification
----------+------------------------+------------------------------------------
go        | cp+tee                 | generer scripts creation
go        | super-patch            | generer patches modification
----------+------------------------+------------------------------------------
```
