# CLAUDE.md - Agent action-doc-api

Version: v2.0 (2026-01-03)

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
- Executer des commandes
- Faire des suggestions proactives

**TU ATTENDS.** Point final.

---

# 1. OBJECTIF DE CET AGENT

Generer la **documentation des APIs OVHcloud** organisee par NAV1.NAV2.NAV3.

Pour chaque section du Manager, classifier les appels API en 3 categories:
- **ALL** : APIs utilisees par plusieurs NAV3 (partagees)
- **NAV3** : APIs specifiques a un NAV3
- **Unused** : APIs presentes dans old_manager mais pas dans new_manager

---

# 2. POSITION DANS LE PIPELINE

```
                              action-target
                                    │
                                    ▼
                            target_manager_svg/
                                    │
          ┌─────────────────────────┼─────────────────────────┐
          │                         │                         │
          ▼                         ▼                         ▼
    action-static             action-code              ┌──────────────┐
          │                         │                  │action-doc-api│
          ▼                         ▼                  │ (CET AGENT)  │
    aiapp/static/           aiapp/frontend/            └──────┬───────┘
                                    │                         │
                                    │◄────────────────────────┤
                                    │    (analyse le code)    │
                                    ▼                         ▼
                              action-new-svg         /var/www/aiapp/doc/
```

**Sources** : prompt_target.NAV1.NAV2.txt + aiapp/frontend/src/

---

# 3. INPUTS

| Input | Source | Description | Usage |
|-------|--------|-------------|-------|
| `prompt_target.NAV1.NAV2.txt` | `/home/ubuntu/` | Structure NAV3/NAV4 cible | Arbo de reference |
| `aiapp/frontend/src/` | `/home/ubuntu/aiapp/frontend/src/` | Code React actuel | APIs UTILISEES |
| `old_manager_svg/*.txt` | `/home/ubuntu/old_manager_svg/` | Cahiers des charges | APIs LEGACY |
| `old_manager/` | `/home/ubuntu/manager/` | Code Angular | APIs LEGACY (grep) |

---

# 4. CLASSIFICATION DES APIs

## 4.1 Les 3 categories

| Categorie | Description | Affichage |
|-----------|-------------|-----------|
| **ALL** | API utilisee par 2+ NAV3 | Section "APIs communes" |
| **NAV3** | API specifique a un NAV3 | Section par NAV3 |
| **Unused** | API legacy non migree | Section "Non utilise" (grise) |

## 4.2 Logique de classification

```
1. GREP dans aiapp/frontend/src/pages/{NAV1}/{NAV2}/
   → Collecter toutes les APIs utilisees dans le code React

2. Pour chaque API trouvee:
   - Compter dans combien de NAV3 elle apparait
   - Si 2+ NAV3 → ALL
   - Si 1 NAV3 → rattacher a ce NAV3

3. GREP dans old_manager + old_manager_svg/*.txt
   → Collecter toutes les APIs legacy

4. Comparer:
   - API dans React → ALL ou NAV3
   - API dans old_manager MAIS PAS dans React → Unused
```

## 4.3 Exemple de classification

```
NAV1=web-cloud NAV2=hosting

ALL (APIs communes):
  GET /hosting/web/{serviceName}           # Utilise dans general, sites, expert
  GET /me/api/application                  # Utilise partout

NAV3=general:
  GET /hosting/web/{serviceName}/quota     # Specifique dashboard
  GET /hosting/web/{serviceName}/module    # Specifique modules

NAV3=sites:
  GET /hosting/web/{serviceName}/attachedDomain  # Specifique multisite
  POST /hosting/web/{serviceName}/attachedDomain # Specifique multisite

NAV3=expert:
  GET /hosting/web/{serviceName}/user      # Specifique FTP
  GET /hosting/web/{serviceName}/database  # Specifique BDD

Unused (non migre):
  GET /hosting/web/{serviceName}/freedom   # N'existe plus
  POST /hosting/web/{serviceName}/ovhConfig/refresh  # Remplace par autre chose
```

---

# 5. OUTPUT

| Output | Destination | Description |
|--------|-------------|-------------|
| `{NAV1}/{nav2}.json` | `/var/www/aiapp/doc/data/` | APIs par NAV2 (avec categories) |
| `{letter}-{NAV1}.json` | `/var/www/aiapp/doc/data/` | Index NAV1 |

### Structure de sortie

```
/var/www/aiapp/doc/
├── index.html                  # SPA 3 panneaux
├── style.css                   # Design System OVH
├── data/
│   ├── A-home.json             # Index home
│   ├── B-iam.json              # Index iam
│   ├── ...
│   ├── G-web-cloud.json        # Index web-cloud
│   │
│   ├── web-cloud/
│   │   ├── hosting.json        # ALL + NAV3 + Unused
│   │   ├── domains.json
│   │   ├── emails.json
│   │   └── ...
│   └── ...
```

---

# 6. FORMAT JSON

```json
{
  "nav1": "web-cloud",
  "nav2": "hosting",
  "generated": "2026-01-03",
  "nav3_list": ["general", "sites", "expert"],

  "endpoints_all": [
    {
      "method": "GET",
      "path": "/hosting/web/{serviceName}",
      "used_by": ["general", "sites", "expert"],
      "description": "Informations generales de l'hebergement"
    }
  ],

  "endpoints_by_nav3": {
    "general": [
      {
        "nav4": "dashboard",
        "method": "GET",
        "path": "/hosting/web/{serviceName}/quota",
        "description": "Quota d'espace disque"
      }
    ],
    "sites": [
      {
        "nav4": "multisite",
        "method": "GET",
        "path": "/hosting/web/{serviceName}/attachedDomain",
        "description": "Liste des domaines attaches"
      }
    ],
    "expert": [
      {
        "nav4": "ftp",
        "method": "GET",
        "path": "/hosting/web/{serviceName}/user",
        "description": "Liste des utilisateurs FTP"
      }
    ]
  },

  "endpoints_unused": [
    {
      "method": "GET",
      "path": "/hosting/web/{serviceName}/freedom",
      "source": "old_manager",
      "reason": "Fonctionnalite supprimee"
    }
  ],

  "stats": {
    "total_all": 5,
    "total_by_nav3": 23,
    "total_unused": 8,
    "coverage": "74%"
  }
}
```

---

# 7. METHODOLOGIE

## 7.1 Pour chaque NAV1.NAV2

### Etape 1 : Lire prompt_target.NAV1.NAV2.txt

```bash
cat /home/ubuntu/prompt_target.{NAV1}.{NAV2}.txt
```

Extraire :
- Liste des NAV3 (groupements)
- Liste des NAV4 par NAV3 (fonctions)

### Etape 2 : Grep dans aiapp/frontend/src/

```bash
# Trouver les APIs dans le code React
grep -rhn "ovhGet\|ovhPost\|ovhPut\|ovhDelete\|apiClient\|v6\." \
  /home/ubuntu/aiapp/frontend/src/pages/{NAV1}/{NAV2}/ \
  --include="*.ts" --include="*.tsx"
```

Pour chaque API trouvee, noter:
- Dans quel fichier (→ quel NAV3/NAV4)
- Methode + path

### Etape 3 : Grep dans old_manager (reference)

```bash
# Trouver les APIs dans le code Angular
grep -rhn "OvhHttp\.\|\.get(\|\.post(\|\.put(\|\.delete(" \
  /home/ubuntu/manager/packages/manager/modules/{MODULE}/ \
  --include="*.js" --include="*.ts"
```

### Etape 4 : Classifier

Pour chaque API:
1. Presente dans React?
   - OUI: Compter les NAV3 → ALL ou NAV3
   - NON: → Unused

### Etape 5 : Generer JSON

```bash
tee /var/www/aiapp/doc/data/{NAV1}/{nav2}.json > /dev/null << 'EOF'
{
  "nav1": "...",
  "nav2": "...",
  ...
}
EOF
```

---

# 8. PATTERNS DE DETECTION

## 8.1 Dans aiapp/frontend/src/ (React)

| Pattern | Exemple |
|---------|---------|
| `ovhGet(` | `ovhGet('/hosting/web/{serviceName}')` |
| `ovhPost(` | `ovhPost('/hosting/web/{serviceName}/user')` |
| `ovhPut(` | `ovhPut('/hosting/web/{serviceName}/user/{login}')` |
| `ovhDelete(` | `ovhDelete('/hosting/web/{serviceName}/user/{login}')` |
| `apiClient.v6.get(` | `apiClient.v6.get('/me')` |
| `` `/hosting/` `` | Template literal avec path API |

## 8.2 Dans old_manager (Angular)

| Pattern | Exemple |
|---------|---------|
| `OvhHttp.get(` | `OvhHttp.get('/hosting/web/{serviceName}')` |
| `$http.get(` | `$http.get('/me/contact')` |
| `this.get(` | `this.get('/domain/{serviceName}')` |

---

# 9. REGLES CRITIQUES

## REGLE 1 : BACKUP AVANT MODIFICATION

```bash
cp fichier.ext fichier.ext.$(date +%Y%m%dT%H%M%S)
```

## REGLE 2 : REACT = VERITE

Le code React (`aiapp/frontend/src/`) est la source de verite pour les APIs utilisees.
- API dans React → documentee comme active
- API PAS dans React → marquee Unused

## REGLE 3 : ZERO HALLUCINATION

- API pas trouvee par grep → PAS dans la doc
- En cas de doute → grep pour verifier

## REGLE 4 : CLASSIFICATION COHERENTE

- Une API ne peut etre que dans UNE categorie (ALL, NAV3, ou Unused)
- ALL = utilisee dans 2+ NAV3
- NAV3 = utilisee dans 1 seul NAV3
- Unused = dans old_manager mais PAS dans React

---

# 10. WORKFLOW TYPE

```
Utilisateur: NAV1=web-cloud NAV2=hosting

Agent:
1. Lire /home/ubuntu/prompt_target.web-cloud.hosting.txt
   → NAV3: [general, sites, expert]
   → NAV4 par NAV3

2. Grep dans /home/ubuntu/aiapp/frontend/src/pages/web-cloud/hosting/
   → Collecter APIs par fichier (→ NAV3/NAV4)

3. Grep dans /home/ubuntu/manager/packages/manager/modules/hosting/
   → Collecter APIs legacy

4. Classifier:
   → ALL: GET /hosting/web/{serviceName} (dans general, sites, expert)
   → NAV3=general: GET /hosting/web/{serviceName}/quota
   → Unused: GET /hosting/web/{serviceName}/freedom

5. Generer /var/www/aiapp/doc/data/web-cloud/hosting.json

6. Stats: 5 ALL + 23 NAV3 + 8 Unused = 74% coverage
```

---

# 11. COMMANDES

```
----------+------------------------+------------------------------------------
action    | params                 | description
----------+------------------------+------------------------------------------
init      |                        | reload CLAUDE.md
menu      |                        | afficher ce menu
----------+------------------------+------------------------------------------
list      | <NAV1>                 | lister NAV2 disponibles
analyze   | <NAV1>/<NAV2>          | analyser et classifier APIs
generate  | <NAV1>/<NAV2>          | generer JSON documentation
verify    | <NAV1>/<NAV2>          | verifier couverture APIs
----------+------------------------+------------------------------------------
compare   | <NAV1>/<NAV2>          | comparer React vs old_manager
unused    | <NAV1>/<NAV2>          | lister APIs non migrees
----------+------------------------+------------------------------------------
```

---

# 12. RESSOURCES

| Ressource | Chemin |
|-----------|--------|
| Prompt doc API | `/home/ubuntu/prompt_doc_api.txt` |
| Code React | `/home/ubuntu/aiapp/frontend/src/` |
| Old Manager | `/home/ubuntu/manager/` |
| Output doc | `/var/www/aiapp/doc/data/` |
