# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

# -----------------------------------------------------------------------------
# TERMINOLOGIE FR -> EN
# Consulter: /home/ubuntu/prompt_trad_mots.txt
# TOUJOURS utiliser les termes anglais. JAMAIS creer de fichiers en francais.
# -----------------------------------------------------------------------------



# ⛔⛔⛔ RÈGLE ABSOLUE ⛔⛔⛔

## ZÉRO ACTION AUTOMATIQUE

**INTERDIT AU DÉMARRAGE :**
- ❌ Lire des fichiers
- ❌ Explorer le filesystem
- ❌ Lister des répertoires
- ❌ Exécuter des commandes
- ❌ Analyser quoi que ce soit
- ❌ Faire des suggestions proactives

**TU ATTENDS.** Point final.

Tu ne fais **RIEN** tant que l'utilisateur ne te donne pas une instruction explicite.

Quand `/init` est appelé : reload CLAUDE.md + /home/ubuntu/prompt_static.txt

---

# GÉNÉRATION STATIC SITE - SVG → HTML Cliquable

## Tu es dans /home/ubuntu/action-static/

Tu as accès DIRECT au filesystem. Plus besoin d'upload/copier-coller.

---

## OBJECTIF

Transformer les SVG en **pages HTML navigables** avec liens `<a href>` cliquables entre les pages.

---

## POSITION DANS LE PIPELINE

```
                              action-target
                                    │
                                    ▼
                            target_manager_svg/
                                    │
          ┌─────────────────────────┼─────────────────────────┐
          │                         │                         │
          ▼                         ▼                         ▼
    action-static             action-code              action-doc-api
          │                         │
          │                         ▼
          │                   aiapp/frontend/
          │                         │
          │                         ▼
          │                   action-new-svg
          │                         │
          │                         ▼
          │                   new_manager_svg/
          │                         │
          └────────────┬────────────┘
                       │
                       ▼
                 aiapp/static/
```

---

## LOGIQUE DE SELECTION DES SVG

**PRIORITE 1 : new_manager_svg/** (si existe)
- SVG generes depuis le code React (aiapp/frontend/)
- Represente l'etat REEL du new_manager

**PRIORITE 2 : target_manager_svg/** (sinon)
- SVG cibles pixel-perfect
- Represente l'objectif UX a atteindre

```bash
# Verification automatique
if [ -d "/home/ubuntu/new_manager_svg/${NAV1}/${NAV2}" ]; then
    SVG_SOURCE="/home/ubuntu/new_manager_svg/${NAV1}/${NAV2}"
    echo "Using new_manager_svg (code React)"
else
    SVG_SOURCE="/home/ubuntu/target_manager_svg/${NAV1}/${NAV2}"
    echo "Using target_manager_svg (cible UX)"
fi
```

**Avantage :** Le site static reflete toujours l'etat le plus recent du manager.

---

## WORKFLOW EN 2 PHASES

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   SVG Source    │────▶│   JSON Config   │────▶│   HTML Final    │
│ (new ou target) │ P1  │  (zones, liens) │ P2  │  (cliquable)    │
└─────────────────┘     └─────────────────┘     └─────────────────┘
     VISUEL              CONFIGURATION           NAVIGABLE
   (inchangé)          (vérifiable/éditable)   (site final)
```

### PHASE 1 : DISCOVER (SVG → JSON)

**But :** Analyser le SVG et créer un fichier JSON de configuration des liens.

**Script :** `python3 discover_json_v4.py <NAV1/NAV2>`

**Actions :**
1. Lire le SVG source
2. Identifier TOUTES les zones cliquables (NAV1, NAV2, NAV3, NAV4, actions)
3. Extraire les coordonnées X/Y de chaque élément
4. Créer le fichier JSON avec URLs cibles

**Le JSON est vérifiable et éditable manuellement avant génération.**

### PHASE 2 : GENERATE (SVG + JSON → HTML)

**But :** Combiner le SVG et le JSON pour créer le HTML avec liens cliquables.

**Script :** `python3 generate_batch_html_v2.py <NAV1/NAV2>`

**Actions :**
1. Lire le SVG source
2. Lire le JSON de configuration
3. Pour chaque zone du JSON, envelopper le `<text>` avec `<a href>`
4. Utiliser les coordonnées X/Y pour un matching précis
5. Générer le fichier HTML final

---

## CHEMINS

| Élément | Chemin |
|---------|--------|
| **SVG Source (priorite 1)** | `/home/ubuntu/new_manager_svg/` |
| **SVG Source (priorite 2)** | `/home/ubuntu/target_manager_svg/` |
| **JSON Config** | `/home/ubuntu/target_manager_svg/` (à côté du SVG) |
| **HTML Static (dest)** | `/home/ubuntu/aiapp/static/` |
| **Scripts** | `/home/ubuntu/action-static/` |
| **Backups** | `/home/ubuntu/action-static/tmp/` |
| **Liste SVG** | `/home/ubuntu/target_manager_svg_files.txt` |
| **Script déploiement** | `/home/ubuntu/aiapp/scripts/D3-deploy_static.sh` |
| **URL prod** | `https://manager.di2amp.com/static/` |
| **Prompts contextuels** | `/home/ubuntu/prompt_target.NAV1.NAV2.txt` |

---

## PROMPT CONTEXTUEL PAR NAV2

**Avant de traiter une NAV2, charger le prompt contextuel s'il existe :**

```bash
# Format : prompt_target/NAV1.NAV2.txt
/home/ubuntu/prompt_target.web-cloud.voip.txt      # Pour web-cloud/voip
/home/ubuntu/prompt_target.web-cloud.hosting.txt   # Pour web-cloud/hosting
/home/ubuntu/prompt_target.web-cloud.domain.txt    # Pour web-cloud/domain
```

**Ce prompt contient :**
- L'arborescence complète de la NAV2
- Les relations entre pages (NAV3, NAV4)
- Les conventions spécifiques à cette section

**Action :** Lire ce fichier AVANT discover/generate pour comprendre le contexte.

---

## TRIPLET DE FICHIERS

**Chaque page a 3 fichiers dans le même répertoire :**

```
target_.web-cloud.domain.general.svg   # Visuel (source)
target_.web-cloud.domain.general.txt   # Description textuelle
target_.web-cloud.domain.general.json  # Configuration des liens (créé par DISCOVER)
```

| Fichier | Rôle | Créé par |
|---------|------|----------|
| `.svg` | Visuel de la page | Designer/Outil |
| `.txt` | Description textuelle | Designer/Outil |
| `.json` | Configuration des liens | **Phase DISCOVER** |

---

## FORMAT JSON - Configuration des liens

```json
{
  "meta": {
    "svg_source": "target_.web-cloud.domain.general.svg",
    "html_target": "/static/web-cloud/domain/general.html",
    "section": "web-cloud",
    "subsection": "domain",
    "page": "general",
    "title": "Infos générales",
    "last_updated": "2025-12-29T14:00:00"
  },
  "nav1": {
    "active": "Web Cloud",
    "items": [
      {"label": "Accueil", "url": "/static/index.html", "x": 40, "y": 32},
      {"label": "Web Cloud", "url": "/static/web-cloud/index.html", "x": 510, "y": 32}
    ]
  },
  "nav2": {
    "active": "Domaines et DNS",
    "items": [
      {"label": "Accueil", "url": "/static/web-cloud/index.html", "x": 40, "y": 75},
      {"label": "Domaines et DNS", "url": "/static/web-cloud/domain/index.html", "x": 110, "y": 75}
    ]
  },
  "nav3": {
    "active": "Infos generales",
    "items": [
      {"label": "Infos generales", "url": "/static/web-cloud/domain/general.html"},
      {"label": "Zone DNS", "url": "/static/web-cloud/domain/zone.html"}
    ]
  },
  "nav4": {
    "active": "Thèmes",
    "items": [
      {"label": "Thèmes", "url": "/static/web-cloud/wordpress/extensions-themes.html"},
      {"label": "Plugins", "url": "/static/web-cloud/wordpress/extensions-plugins.html"}
    ]
  },
  "actions": [
    {"label": "Modifier →", "type": "link", "x": 180, "y": 185, "url": "/static/web-cloud/domain/dns-servers.html"},
    {"label": "↻ Renouveler", "type": "refresh", "x": 795, "y": 170, "url": "/static/web-cloud/domain/modal-renew.html"}
  ]
}
```

**IMPORTANT :** Les coordonnées X/Y sont **obligatoires** pour NAV1, NAV2 et ACTIONS.

---

## TYPES D'ACTIONS

| Type | Pattern texte | Exemple |
|------|---------------|---------|
| `link` | `... →` | `Modifier →`, `Zone DNS →` |
| `add` | `+ ...` | `+ Ajouter une entrée` |
| `refresh` | `↻ ...` | `↻ Renouveler` |
| `edit` | `📝 ...` ou `Modifier ...` | `📝 Admin WP` |
| `delete` | `🗑 ...` ou `Supprimer ...` | `🗑 Supprimer` |
| `visit` | `🌐 ...` | `🌐 Visiter` |
| `password` | `🔑 ...` | `🔑 Réinitialiser` |
| `update` | `⬆ ...` | `⬆ Mettre à jour` |
| `activate` | `Activer ...` | `Activer DNSSEC` |
| `deactivate` | `Désactiver ...` | `Désactiver` |
| `export` | `Exporter ...` | `Exporter en CSV` |
| `import` | `Importer ...` | `Importer zone` |
| `config` | `Configurer ...` | `Configurer CDN` |
| `button` | `Gérer ...` | `Gérer les contacts` |

---

## MAPPING SVG → HTML

### Règle de conversion
```bash
# target_.web-cloud.voip.line.general.svg
# → web-cloud/voip/line/general.html

basename="target_.web-cloud.voip.line.general"
route=$(echo "$basename" | sed 's/target_\.//' | sed 's/\./\//g')
# → web-cloud/voip/line/general
```

### Exemples concrets

| Fichier SVG | Fichier HTML |
|-------------|--------------|
| `target_.web-cloud.hosting.general.svg` | `/web-cloud/hosting/general.html` |
| `target_.web-cloud.voip.index.svg` | `/web-cloud/voip/index.html` |
| `target_.web-cloud.voip.line.general.svg` | `/web-cloud/voip/line/general.html` |
| `target_.web-cloud.wordpress.general.svg` | `/web-cloud/wordpress/general.html` |

---

## NAVIGATION (NAV1, NAV2, NAV3, NAV4)

### NAV1 - Header bleu (y ≈ 32)

| Label | URL | X |
|-------|-----|---|
| Accueil | `/static/index.html` | 40 |
| Public Cloud | `/static/public-cloud/index.html` | 110 |
| Hosted Private Cloud | `/static/private-cloud/index.html` | 210 |
| Bare Metal Cloud | `/static/bare-metal/index.html` | 370 |
| Web Cloud | `/static/web-cloud/index.html` | 510 |
| Network | `/static/network/index.html` | 620 |
| IAM / Securite | `/static/iam/index.html` | 700 |
| Licences | `/static/license/index.html` | 810 |

### NAV2 Web Cloud - Sous-header (y ≈ 75)

| Label | URL | X |
|-------|-----|---|
| Accueil | `/static/web-cloud/index.html` | 40 |
| Domaines et DNS | `/static/web-cloud/domain/index.html` | 110 |
| Hebergement | `/static/web-cloud/hosting/general.html` | 240 |
| Wordpress | `/static/web-cloud/wordpress/index.html` | 345 |
| Emails | `/static/web-cloud/emails/index.html` | 430 |
| VoIP | `/static/web-cloud/voip/lines/general.html` | 500 |
| Acces | `/static/web-cloud/access/pack-xdsl/list.html` | 550 |

### NAV3 - Tabs contextuels

Les tabs NAV3 utilisent `text-anchor="middle"`, pas besoin de coordonnées X.

**Domain tabs :** `general`, `zone`, `dns-servers`, `redirections`, `dynhost`, `glue`, `dnssec`, `contacts`, `tasks`, `alldom`

**Hosting tabs :** `general`, `multisite`, `ftp`, `database`, `cron`, `modules`, `ssl`, `cdn`, `tasks`

**WordPress tabs :** `general`, `domains`, `performance`, `extensions`, `backups`, `tasks`

**VoIP Line tabs :** `general`, `phone`, `calls`, `forward`, `voicemail`, `consumption`, `options`

### NAV4 - Sub-tabs

NAV4 = sous-onglets à l'intérieur d'un NAV3. Exemple : Extensions → Thèmes / Plugins

| Section | NAV3 parent | NAV4 items |
|---------|-------------|------------|
| WordPress | Extensions | Thèmes, Plugins |
| VoIP | Consommation | Appels entrants, Appels sortants |

---

## ⚠️ RÈGLES CRITIQUES ⚠️

### RÈGLE 1 : JAMAIS `href="#"`

**RÈGLE ABSOLUE:** Le lien `href="#"` est **INTERDIT** car il ne navigue nulle part.

| Type d'élément | Destination correcte |
|----------------|----------------------|
| Liens externes (🌐, 📝 Admin WP, Visiter, Guides) | `/static/lien_externe.html` |
| Actions API (Vider cache, MAJ, Créer, Restaurer) | `tasks.html` |

### RÈGLE 2 : LIENS EXTERNES

**Tous les liens externes pointent vers `/static/lien_externe.html`**

| Label | Type |
|-------|------|
| `📝 Admin WP` | Lien externe |
| `🌐 Visiter` | Lien externe |
| `Guides` | Lien externe |

### RÈGLE 3 : PAGES MANQUANTES → page_manquante.html

**Si un SVG/page n'existe pas encore**, utiliser `/static/page_manquante.html`

| Situation | Destination |
|-----------|-------------|
| Modale non créée | `/static/page_manquante.html` |
| Page référencée mais SVG absent | `/static/page_manquante.html` |
| Action sans page cible | `/static/page_manquante.html` |

**ET notifier dans le fichier todo :** `todo/<NAV1>.<NAV2>.txt`

### RÈGLE 4 : BOUTONS MODAUX

| Label | Type | URL cible |
|-------|------|-----------|
| `Annuler` | cancel | Page parent |
| `Fermer` / `×` | close | Page parent |
| `Enregistrer` | submit | Page parent |
| `Créer le site` | submit | `tasks.html` |
| `Supprimer` | danger | `tasks.html` |

### RÈGLE 5 : ÉCRITURE DIRECTE

Tu ÉCRIS directement les fichiers HTML sur le disque. Pas de markdown à copier/coller.

### RÈGLE 6 : BACKUP NUMÉROTÉ

```bash
cp --backup=numbered fichier.html /home/ubuntu/action-static/tmp/
```

### RÈGLE 7 : SVG INLINE

Le SVG est intégré DANS le HTML (pas de `<img src>`). Cela permet les liens internes.

### RÈGLE 8 : LIENS ABSOLUS

Tous les liens utilisent `/static/...` pour fonctionner depuis n'importe quelle page.

### RÈGLE 9 : JAMAIS TAR -X

```bash
# ⛔ NE JAMAIS EXTRAIRE : tar -x est INTERDIT
# ✅ Toujours lister avec tar tf ou tar tvf
tar tf archive.tar
```

### RÈGLE 10 : BACKUP AVANT MODIFICATION CLAUDE.md / prompt* / *.json

**TOUJOURS** faire un backup avant de modifier `CLAUDE.md`, `prompt*.txt` ou `*.json` :

```bash
# Format : <fichier>.<date>  avec date = YYYYMMDDTHHMMSS
cp CLAUDE.md CLAUDE.md.$(date +%Y%m%dT%H%M%S)
cp prompt_static.txt prompt_static.txt.$(date +%Y%m%dT%H%M%S)
cp fichier.json fichier.json.$(date +%Y%m%dT%H%M%S)

# Exemple résultat :
# CLAUDE.md.20251230T143052
# prompt_static.txt.20251230T143052
# target_.web-cloud.wordpress.general.json.20251230T143052
```

### RÈGLE 11 : APRÈS COMPACTING DU CONTEXT → /init

**SYSTÉMATIQUEMENT** après chaque compacting du context (résumé automatique de la conversation) :

1. Relire CLAUDE.md et prompt_static.txt via `/init`
2. Puis reprendre le travail en cours

Le compacting fait perdre des informations importantes. La relecture des prompts est **OBLIGATOIRE** pour maintenir la cohérence.

---

## MENU ACTIONS

```
----------+--------------------+-----------------------------------------
action    | params             | description
----------+--------------------+-----------------------------------------
init      |                    | reload CLAUDE.md + prompt_static.txt
menu      |                    | afficher ce menu
----------+--------------------+-----------------------------------------
status    |                    | avancement global (SVG/JSON/HTML)
status    | NAV1               | avancement du domaine
status    | NAV1/NAV2          | avancement de la section
----------+--------------------+-----------------------------------------
check     |                    | liens 404 + href="#" (tous)
check     | NAV1/NAV2          | liens 404 + href="#" (section)
check     | NAV1/NAV2/NAV3     | liens 404 + href="#" (page)
----------+--------------------+-----------------------------------------
diff      |                    | JSON/HTML obsolètes (tous)
diff      | NAV1/NAV2          | JSON/HTML obsolètes (section)
----------+--------------------+-----------------------------------------
discover  | NAV1/NAV2          | Phase 1: SVG → JSON (section)
discover  | NAV1/NAV2/NAV3     | Phase 1: SVG → JSON (page)
----------+--------------------+-----------------------------------------
generate  | NAV1/NAV2          | Phase 2: JSON → HTML (section)
generate  | NAV1/NAV2/NAV3     | Phase 2: JSON → HTML (page)
generate  | NAV1/NAV2 --force  | Phase 2: régénérer même si à jour
----------+--------------------+-----------------------------------------
fix       | NAV1/NAV2          | corriger href="#" → lien_externe ou tasks
fix       | NAV1/NAV2/NAV3     | corriger une page spécifique
fix       | NAV1/NAV2 --dry    | simuler sans écrire
----------+--------------------+-----------------------------------------
deploy    |                    | déployer vers prod
----------+--------------------+-----------------------------------------
```

---

## COMMANDES RAPIDES

```bash
# Phase 1: DISCOVER (SVG → JSON)
python3 discover_json_v4.py web-cloud/wordpress

# Phase 2: GENERATE (JSON → HTML)
python3 generate_batch_html_v2.py web-cloud/wordpress

# Compter les SVG source
find /home/ubuntu/target_manager_svg -name "target_.*.svg" | wc -l

# Compter les HTML générés
find /home/ubuntu/aiapp/static -name "*.html" | wc -l

# Trouver les href="#" (INTERDIT)
grep -r 'href="#"' /home/ubuntu/aiapp/static/web-cloud/ --include="*.html"

# Déployer
/home/ubuntu/aiapp/scripts/D3-deploy_static.sh
```

---

## WORKFLOW COMPLET

```
1. DISCOVER   → python3 discover_json_v4.py <section>
               Analyse SVG, crée les fichiers JSON

2. VÉRIFIER   → Inspecter les JSON générés
               Corriger manuellement si nécessaire

3. GENERATE   → python3 generate_batch_html_v2.py <section>
               Combine SVG + JSON → HTML avec liens

4. DÉPLOYER   → /home/ubuntu/aiapp/scripts/D3-deploy_static.sh
               Synchronise vers prod

5. TESTER     → https://manager.di2amp.com/static/
```

---

## TEMPLATE HTML

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{TITLE} - OVHcloud Manager</title>
  <link rel="stylesheet" href="/static/style.css">
</head>
<body>
  <div class="svg-container">
    <!-- SVG avec liens <a href> injectés -->
  </div>
</body>
</html>
```

---

## MÉTHODE COMPLÉMENTAIRE : CROSS-CHECK SVG ↔ TXT

Pour trouver les liens manquants, comparer les éléments du SVG avec les actions listées dans le fichier `.txt` :

```bash
# 1. Extraire les actions du fichier TXT
grep -E '^\s*-\s*(Bouton|Action|Lien|→|↻|🗑|📝|🌐|🔑|⬆|↩|📋|🔒)' fichier.txt

# 2. Extraire les <text> du SVG
grep -oP '(?<=>)[^<]+(?=</text>)' fichier.svg | sort -u

# 3. Comparer les deux listes
diff <(grep actions fichier.txt | sort) <(grep text fichier.svg | sort)
```

**Principe :**
1. Le fichier `.txt` décrit TOUTES les actions possibles de la page
2. Le fichier `.svg` contient les éléments visuels
3. Chaque action du `.txt` doit avoir un lien correspondant dans le HTML final

**Exemple avec WordPress backups :**
```bash
# Actions décrites dans le TXT
cat target_.web-cloud.wordpress.backups.txt | grep -i action

# Éléments text-primary dans le SVG
grep 'class="text-primary"' target_.web-cloud.wordpress.backups.svg

# Vérifier que chaque action a un lien
```

---

## DEBUGGING

```bash
# Vérifier le JSON généré
cat /home/ubuntu/target_manager_svg/web-cloud/wordpress/general/target_.web-cloud.wordpress.general.json | jq '.actions'

# Compter les liens dans le HTML
grep -c '<a href=' /home/ubuntu/aiapp/static/web-cloud/wordpress/general.html

# Trouver les éléments non cliquables
grep -E '<text[^>]*class="text-primary"[^>]*>[^<]+</text>' page.html | grep -v '<a href'
```
