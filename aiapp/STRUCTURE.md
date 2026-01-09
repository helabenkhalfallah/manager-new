# Structure du Projet - OVH Manager

## 📁 Nouvelle Organisation (v2.1.0)

Cette structure sépare clairement le backend (Express) et le frontend (React/Vite) dans des dossiers dédiés.

```
aiapp/
├── 📚 README.md              # Documentation complète
├── 📄 STRUCTURE.md           # Ce fichier
├── 📦 package.json           # Root package avec workspaces
│
├── 🚀 server/                # Backend Express
│   ├── server.js             # Serveur avec SSO + proxies API
│   └── package.json          # Dépendances backend
│
└── ⚡ frontend/              # Frontend React
    ├── src/
    │   ├── services/         # API client, logger
    │   ├── contexts/         # AuthContext, autres contexts
    │   ├── pages/            # Pages React
    │   ├── components/       # Composants réutilisables
    │   └── types/            # Types TypeScript
    ├── vite.config.ts        # Configuration Vite
    └── package.json          # Dépendances frontend
```

---

## 🎯 Avantages de cette Structure

### 1. **Séparation Claire** 📂
- Backend et frontend sont clairement séparés
- Facile de comprendre où se trouve chaque partie du code
- Évite la confusion entre les 2 `package.json`

### 2. **Meilleure Scalabilité** 📈
- Facile d'ajouter d'autres packages (mobile, desktop, etc.)
- Structure proche des monorepos professionnels
- Prêt pour Yarn/NPM workspaces

### 3. **Déploiement Indépendant** 🚀
- Backend et frontend peuvent être déployés séparément
- Docker containers séparés possibles
- CI/CD plus simple à configurer

### 4. **Organisation Standard** 📏
- Suit les conventions modernes (Next.js, Nx, Turborepo)
- Plus facile pour les nouveaux développeurs
- Documentation plus claire

---

## 📦 Gestion des Packages

### Package Root (`aiapp/package.json`)

Fichier de coordination avec workspaces NPM:

```json
{
  "name": "ovh-manager-root",
  "workspaces": ["server", "frontend"],
  "scripts": {
    "dev": "cd server && npm run dev",
    "install:all": "cd server && npm install && cd ../frontend && npm install",
    "clean": "rm -rf server/node_modules frontend/node_modules"
  }
}
```

**Commandes disponibles depuis la racine:**
```bash
npm run dev           # Démarre serveur + frontend
npm run dev:server    # Démarre uniquement le serveur
npm run dev:frontend  # Démarre uniquement le frontend
npm run install:all   # Installe toutes les dépendances
npm run clean         # Nettoie tous les node_modules
npm run build         # Build le frontend
```

### Package Server (`server/package.json`)

Backend Express avec SSO:

```json
{
  "name": "ovh-manager-aiapp",
  "dependencies": {
    "express": "^4.18.2",
    "http-proxy-middleware": "^2.0.6",
    "cookie": "^0.6.0",
    "base64url": "^3.0.1"
  },
  "scripts": {
    "dev": "concurrently \"npm run dev:server\" \"npm run dev:frontend\"",
    "dev:server": "node server.js",
    "dev:frontend": "cd ../frontend && npm run dev"
  }
}
```

**Commandes disponibles depuis `server/`:**
```bash
npm run dev           # Démarre serveur + frontend (concurrently)
npm run dev:server    # Démarre uniquement le serveur
npm run dev:frontend  # Démarre uniquement le frontend
```

### Package Frontend (`frontend/package.json`)

Frontend React/Vite:

```json
{
  "name": "new-manager",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

**Commandes disponibles depuis `frontend/`:**
```bash
npm run dev       # Démarre Vite dev server
npm run build     # Build production
npm run preview   # Preview du build
```

---

## 🚀 Workflows de Développement

### Démarrage Rapide (Recommandé)

```bash
# Depuis n'importe où dans le projet
cd aiapp
npm run dev
```

Cette commande unique:
1. ✅ Lance le serveur Express (port 3000)
2. ✅ Lance Vite (port 5173)
3. ✅ Configure les proxies API
4. ✅ Active le HMR (Hot Module Replacement)

### Développement Backend Seul

```bash
cd aiapp/server
npm run dev:server
```

Utile pour:
- 🔧 Débugger les routes Express
- 🔍 Tester les proxies API
- 🔐 Vérifier le flux SSO

### Développement Frontend Seul

```bash
cd aiapp/frontend
npm run dev
```

Utile pour:
- 🎨 Travailler sur l'UI
- ⚡ Tester composants isolés
- 📱 Vérifier le responsive

**⚠️ Note:** Le frontend seul ne pourra pas appeler les API (besoin du proxy Express).

### Développement Séparé (Debugging Avancé)

**Terminal 1 - Backend:**
```bash
cd aiapp/server
npm run dev:server
```

**Terminal 2 - Frontend:**
```bash
cd aiapp/frontend
npm run dev
```

Utile pour:
- 🐛 Débugger en parallèle
- 📊 Voir les logs séparément
- 🔄 Redémarrer indépendamment

---

## 📝 Installation

### Première Installation

```bash
# Depuis la racine
cd aiapp
npm run install:all
```

Cette commande:
1. ✅ Installe dépendances du serveur (`server/node_modules`)
2. ✅ Installe dépendances du frontend (`frontend/node_modules`)

### Mise à Jour Dépendances

**Backend uniquement:**
```bash
cd aiapp/server
npm install <package>
```

**Frontend uniquement:**
```bash
cd aiapp/frontend
npm install <package>
```

**Réinstallation complète:**
```bash
cd aiapp
npm run clean         # Supprime tous les node_modules
npm run install:all   # Réinstalle tout
```

---

## 🔄 Migration depuis l'Ancienne Structure

### Ancienne Structure (≤ v2.0.0)

```
aiapp/
├── server.js          ❌ À la racine
├── package.json       ❌ Serveur à la racine
└── frontend/
    └── package.json
```

### Nouvelle Structure (≥ v2.1.0)

```
aiapp/
├── package.json       ✅ Root workspace
├── server/
│   ├── server.js      ✅ Dans dossier dédié
│   └── package.json   ✅ Dans dossier dédié
└── frontend/
    └── package.json
```

### Étapes de Migration (déjà faites)

1. ✅ Créer dossier `server/`
2. ✅ Déplacer `server.js` → `server/server.js`
3. ✅ Déplacer `package.json` serveur → `server/package.json`
4. ✅ Mettre à jour les chemins dans scripts (`frontend` → `../frontend`)
5. ✅ Créer nouveau `package.json` root avec workspaces
6. ✅ Mettre à jour README avec nouveaux chemins
7. ✅ Tester démarrage depuis racine

**Note:** Si vous tirez les derniers changements du repo, exécutez simplement:
```bash
cd aiapp
npm run install:all
npm run dev
```

---

## 🎯 Bonnes Pratiques

### 1. Toujours Démarrer depuis la Racine

```bash
# ✅ BON
cd aiapp
npm run dev

# ❌ ÉVITER (sauf debug spécifique)
cd aiapp/server
node server.js
```

### 2. Installer Packages au Bon Endroit

```bash
# Dépendance backend (Express, middleware, etc.)
cd aiapp/server
npm install express-rate-limit

# Dépendance frontend (React, UI libs, etc.)
cd aiapp/frontend
npm install @radix-ui/react-dialog
```

### 3. Ne Jamais Commit `node_modules`

Les `.gitignore` sont déjà configurés:
```
server/node_modules/    ✅ Ignoré
frontend/node_modules/  ✅ Ignoré
```

### 4. Documenter les Changements de Structure

Si vous ajoutez un nouveau package (ex: `mobile/`, `shared/`):
1. Mettre à jour `STRUCTURE.md`
2. Ajouter dans `workspaces` du root `package.json`
3. Mettre à jour README
4. Créer un changelog

---

## 🔍 Comparaison Ancienne vs Nouvelle Structure

| Aspect | Ancienne | Nouvelle |
|--------|----------|----------|
| **Organisation** | Backend à la racine | Backend dans `/server` |
| **Clarté** | ⚠️ Confusion 2 package.json | ✅ Séparation claire |
| **Évolutivité** | ⚠️ Difficile d'ajouter packages | ✅ Facile (workspaces) |
| **Déploiement** | ⚠️ Tout ensemble | ✅ Séparé possible |
| **CI/CD** | ⚠️ Build monolithique | ✅ Build séparé |
| **Standards** | ⚠️ Structure custom | ✅ Convention moderne |
| **Onboarding** | ⚠️ Doit expliquer | ✅ Structure évidente |

---

## 📚 Ressources

- [README.md](./README.md) - Documentation complète
- [server/server.js](./server/server.js) - Code serveur Express
- [frontend/vite.config.ts](./frontend/vite.config.ts) - Config Vite

---

## 🤝 Contribution

Lors de l'ajout de nouveaux packages:

1. **Créer le dossier**: `aiapp/nouveau-package/`
2. **Ajouter package.json**: Avec nom et scripts appropriés
3. **Mettre à jour workspaces**: Dans `aiapp/package.json`
4. **Documenter**: Mettre à jour STRUCTURE.md et README.md
5. **Tester**: `npm run install:all && npm run dev`

---

**Structure mise à jour le 2026-01-08 (v2.1.0)**
