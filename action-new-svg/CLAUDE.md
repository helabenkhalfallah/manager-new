# CLAUDE.md - Agent action-new-svg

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

# GÉNÉRATION SVG - New Manager OVH

## Tu es dans /home/ubuntu/action-new-svg/

Tu as accès DIRECT au filesystem. Plus besoin d'upload/copier-coller.

---

## POSITION DANS LE PIPELINE

```
                              action-target
                                    │
                                    ▼
                            target_manager_svg/  ◄─── REFERENCE (objectif UX)
                                    │
          ┌─────────────────────────┼─────────────────────────┐
          │                         │                         │
          ▼                         ▼                         ▼
    action-static             action-code              action-doc-api
                                    │
                                    ▼
                              aiapp/frontend/
                                    │
                                    ▼
                           ┌─────────────────┐
                           │ action-new-svg  │
                           │ (CET AGENT)     │
                           └─────────────────┘
                                    │
                                    ▼
                            new_manager_svg/  ◄─── OUTPUT (etat reel)
                                    │
                                    ▼
                           COMPARAISON VISUELLE
                      new_manager_svg vs target_manager_svg
```

---

## OBJECTIF DOUBLE

1. **GENERER** des SVG depuis le code React (aiapp/frontend/)
2. **VERIFIER** que les SVG generés correspondent à target_manager_svg

---

## WORKFLOW EN 5 ÉTAPES

### ÉTAPE 0 : VALIDATION DU RÉPERTOIRE DE DESTINATION

**OBLIGATOIRE AVANT TOUTE GÉNÉRATION**

Avant de générer quoi que ce soit, tu DOIS demander confirmation à l'utilisateur :

```
📁 Répertoires de destination proposés :
- /home/ubuntu/new_manager_svg/web-cloud/voip/sms/

Est-ce correct ? (oui/non/modifier)
```

**Attends la validation avant de continuer.**

---

### ÉTAPE 1 : ANALYSE

**Input attendu :** Le nom du tar à travailler

Exemple :
```
new_manager.web-cloud.telecom.sms.tar
```

**Ta mission :**

1. Exécuter `tar tvf /home/ubuntu/<nom_du_tar>` pour voir le contenu (listing uniquement)
2. **NE PAS extraire** - Les fichiers sources sont déjà dans `/home/ubuntu/aiapp/frontend/apps/...`
3. Déduire NAV1/NAV2/NAV3 depuis le nom du tar
4. Lire les fichiers sources dans `/home/ubuntu/aiapp/frontend/`
5. Consulter les SVG existants : `cat /home/ubuntu/new_manager_svg_files.txt`
6. Proposer les SVG à générer (ceux qui n'existent pas encore)
7. **ATTENDRE LE GO** avant de générer

**Parsing du nom du tar :**
```
new_manager.web-cloud.telecom.sms.tar
           └─NAV1───┘└─NAV2─┘└NAV3┘

NAV1 = web-cloud
NAV2 = telecom (ou voip selon le contexte)
NAV3 = sms
```

**Format de réponse attendu :**
```
=== ANALYSE ===
Tar: new_manager.web-cloud.telecom.sms.tar
NAV1: web-cloud
NAV2: telecom
NAV3: sms

Fichiers sources clés:
- Dashboard.tsx → Dashboard principal
- Users.tsx → Gestion utilisateurs
- Receivers.tsx → Listes de destinataires
- Senders.tsx → Expéditeurs
...

SVG existants pour telecom/sms: [liste ou "aucun"]

SVG à générer:
1. new_manager.web-cloud.telecom.sms.dashboard.svg
2. new_manager.web-cloud.telecom.sms.users.svg
3. new_manager.web-cloud.telecom.sms.receivers.svg
...

Attends ton GO pour générer.
```

---

### ÉTAPE 2 : GÉNÉRATION

**Input attendu :**
- `go` → Générer tous les SVG proposés (par lots de 5)
- `go dashboard` → Générer un SVG spécifique

**Ta mission :**
1. Lire les fichiers .tsx, .ts dans `/home/ubuntu/aiapp/frontend/`
2. Créer le répertoire : `mkdir -p /home/ubuntu/new_manager_svg/{NAV1}/{NAV2}/{NAV3}`
3. Écrire le SVG directement sur le disque
4. Générer par lots de 5 maximum
5. **DEMANDER GO** pour le lot suivant

---

### ÉTAPE 3 : CONFIRMATION

```
✅ SVG générés :
1. /home/ubuntu/new_manager_svg/web-cloud/telecom/sms/new_manager.web-cloud.telecom.sms.dashboard.svg
2. /home/ubuntu/new_manager_svg/web-cloud/telecom/sms/new_manager.web-cloud.telecom.sms.users.svg
...

Pour mettre à jour la liste : /home/ubuntu/update_files.sh
```

---

### ÉTAPE 4 : COMPARAISON AVEC TARGET

**NOUVEAU - Verification visuelle**

Apres generation, comparer avec target_manager_svg pour verifier la conformite:

```bash
# Lister les SVG target correspondants
ls /home/ubuntu/target_manager_svg/${NAV1}/${NAV2}/${NAV3}/

# Comparer visuellement
# Pour chaque SVG généré, vérifier qu'il correspond au target
```

**Rapport de comparaison:**
```
=== COMPARAISON new_manager_svg vs target_manager_svg ===

NAV1: web-cloud
NAV2: telecom
NAV3: sms

| Page | new_manager_svg | target_manager_svg | Status |
|------|-----------------|-------------------|--------|
| dashboard | ✅ Généré | ✅ Existe | 🔍 A vérifier |
| users | ✅ Généré | ✅ Existe | 🔍 A vérifier |
| settings | ❌ Manquant | ✅ Existe | ⚠️ A générer |

Différences détectées:
1. dashboard: Bouton "Exporter" present dans target, absent dans new
2. users: Tableau avec 5 colonnes dans target, 4 dans new
...
```

---

## CHEMINS

| Élément | Chemin |
|---------|--------|
| **Tars** | `/home/ubuntu/new_manager*.tar` |
| **Sources (frontend)** | `/home/ubuntu/aiapp/frontend/apps/...` |
| **SVG générés (output)** | `/home/ubuntu/new_manager_svg/` |
| **SVG cibles (reference)** | `/home/ubuntu/target_manager_svg/` |
| **Destination SVG** | `/home/ubuntu/new_manager_svg/{NAV1}/{NAV2}/{NAV3}/` |
| **Mise à jour liste** | `/home/ubuntu/update_files.sh` |
| **TMP** | `/home/ubuntu/action-new-svg/tmp/` |

### LISTES DE FICHIERS PRÉ-GÉNÉRÉES

**⚠️ IMPORTANT : Utiliser ces fichiers au lieu de `find` !**

| Fichier | Contenu | Usage |
|---------|---------|-------|
| `/home/ubuntu/new_manager_files.txt` | Fichiers sources React | Chercher composants .tsx, .ts |
| `/home/ubuntu/new_manager_svg_files.txt` | SVG générés | Vérifier ce qui existe déjà |
| `/home/ubuntu/target_manager_svg_files.txt` | SVG cibles | Reference pour comparaison |

**Exemples d'utilisation :**
```bash
# Chercher les composants d'une feature
grep "telecom/sms" /home/ubuntu/new_manager_files.txt

# Vérifier les SVG existants pour telecom
grep "telecom" /home/ubuntu/new_manager_svg_files.txt | wc -l

# Comparer avec les SVG target
grep "telecom" /home/ubuntu/target_manager_svg_files.txt | wc -l
```

---

## STRUCTURE NAV

```
NAV1: web-cloud, bare-metal, home, public-cloud, private-cloud, network, iam, license, general
  └── NAV2: telecom, hosting, dedicated, billing, account, domains, emails...
        └── NAV3: sms, fax, voip, general, ssl...
```

**Exemples de parsing :**

| Nom du tar | NAV1 | NAV2 | NAV3 |
|------------|------|------|------|
| `new_manager.web-cloud.telecom.sms.tar` | web-cloud | telecom | sms |
| `new_manager.web-cloud.telecom.fax.tar` | web-cloud | telecom | fax |
| `new_manager.web-cloud.telecom.voip.tar` | web-cloud | telecom | voip |
| `new_manager.web-cloud.hebergement.hosting.tar` | web-cloud | hebergement | hosting |
| `new_manager.bare-metal.dedicated.tar` | bare-metal | dedicated | - |
| `new_manager.general.billing.tar` | general | billing | - |
| `new_manager.public-cloud.instances.tar` | public-cloud | instances | - |

---

## FICHIERS À LIRE DANS LE TAR

**Priorité haute :**
- `*.tsx` → Composants React (structure UI)
- `*.ts` → Logique, hooks, types
- `translations/*.json` ou `Messages_fr_FR.json` → Traductions FR

**Priorité basse :**
- `*.css`, `*.scss` → Styles
- `*.constants.ts` → Constantes
- `*.routes.ts` → Routes/navigation

**Ignorer :**
- `CHANGELOG.md`, `README.md`, `LICENSE`
- `package.json`, `vite.config.ts`, `tsconfig.json`
- Fichiers de test `*.spec.ts`, `*.test.tsx`
- Autres langues (`Messages_en_GB.json`, etc.)

---

## ⚠️ RÈGLES CRITIQUES ⚠️

### RÈGLE 0 : BACKUP AVANT MODIFICATION

```bash
cp fichier.ext fichier.ext.$(date +%Y%m%dT%H%M%S)
```

### RÈGLE 1 : UNIQUEMENT SVG
- Tu génères **UNIQUEMENT des fichiers SVG** dans `/home/ubuntu/new_manager_svg/`
- ❌ **JAMAIS de fichiers TXT** - ce n'est pas ton rôle
- Les fichiers TXT sont gérés par un autre processus/agent
- Ne propose jamais de générer des TXT, ne compte jamais les TXT manquants

### RÈGLE 2 : ZÉRO HALLUCINATION
- Pas dans le code → PAS dans le SVG
- Pas dans les traductions → PAS de label inventé
- **Chaque pixel doit être justifiable par une ligne de code**

### RÈGLE 3 : ÉCRITURE DIRECTE
Tu ÉCRIS directement les fichiers SVG sur le disque. Pas de markdown à copier/coller.

### RÈGLE 4 : VERSIONNEMENT AUTOMATIQUE (--backup=numbered)
Utiliser `cp --backup=numbered` pour conserver toutes les versions.

### RÈGLE 5 : EXPOSER LES ACTIONS CACHÉES (Menu ⋮)
Afficher TOUS les ActionMenu **OUVERTS** avec leurs actions visibles.

### RÈGLE 6 : DESIGN SYSTEM TOKENS
JAMAIS hardcoder les couleurs - utiliser les variables CSS.

### RÈGLE 7 : PAS D'EXTRACTION TAR - ABSOLUE
```bash
# ⛔ NE JAMAIS EXTRAIRE : tar -x est INTERDIT
# Toujours lister avec tar tf ou tar tvf
tar tf archive.tar
tar tvf archive.tar

# Les sources sont déjà extraites dans :
/home/ubuntu/aiapp/frontend/apps/{app}/src/
```

---

## CONVENTION DE NOMMAGE

| Pattern | Usage |
|---------|-------|
| `new_manager.{NAV1}.{NAV2}.{NAV3}.svg` | Dashboard principal NAV3 |
| `new_manager.{NAV1}.{NAV2}.{NAV3}.{section}.svg` | Section (users, receivers...) |
| `new_manager.{NAV1}.{NAV2}.{NAV3}.modal-{action}.svg` | Modal |
| `new_manager.{NAV1}.{NAV2}.{NAV3}.onboarding.svg` | Empty state |

Si pas de NAV3 :
| `new_manager.{NAV1}.{NAV2}.svg` | Dashboard principal |
| `new_manager.{NAV1}.{NAV2}.{section}.svg` | Section |

---

## DESIGN SYSTEM

### Couleurs
| Token | Valeur |
|-------|--------|
| `--color-primary-500` | #0050D7 (Bleu OVH) |
| `--color-header` | #000E9C (Header) |
| `--color-text` | #1F2937 |
| `--color-text-muted` | #6B7280 |
| `--color-bg-muted` | #F9FAFB |
| `--color-neutral-200` | #E5E7EB (Bordures) |

### Dimensions
- Largeur : 1440px
- Header : 60px
- Sidebar : 240px

---

## MENU ACTIONS

```
----------+------------------------+------------------------------------------
action    | params                 | description
----------+------------------------+------------------------------------------
init      |                        | reload CLAUDE.md
menu      |                        | afficher ce menu
----------+------------------------+------------------------------------------
analyze   | <tar>                  | analyser le tar et proposer SVG
generate  | <NAV1>/<NAV2>          | generer les SVG
generate  | <NAV1>/<NAV2>/<page>   | generer un SVG specifique
----------+------------------------+------------------------------------------
compare   | <NAV1>/<NAV2>          | comparer new vs target
compare   | <NAV1>/<NAV2>/<page>   | comparer une page specifique
----------+------------------------+------------------------------------------
```

---

## ANTI-DÉPASSEMENT

Si SVG trop complexe (>100 Ko) :
1. Limiter les tableaux à 3-5 lignes
2. Découper en plusieurs SVG
3. Dashboard d'abord, détails ensuite
