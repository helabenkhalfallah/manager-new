================================================================================
SCREENSHOT - Private Cloud > Nutanix > Modal: Redéployer le cluster
================================================================================

Route: /private-cloud/nutanix?id=nutanix-prod-001 (modal)
Fichier SVG: target_.private-cloud.nutanix.modal-redeploy.svg

NAV1: private-cloud | NAV2: nutanix | MODAL: Redéploiement du cluster

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│  ┌─────────────────────────────────────────────────────────────────────────────────────────────┐ │
│  │  🏠 Accueil  Bare Metal  Hosted Private Cloud•  Public Cloud  Web Cloud  Network  ...      │ │
│  └─────────────────────────────────────────────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────────────────────────────────────────────┐ │
│  │  General   VMware   Nutanix•   Managed Bare Metal   SAP   Veeam   Storage                   │ │
│  │                     ═══════                                                                 │ │
│  └─────────────────────────────────────────────────────────────────────────────────────────────┘ │
├──────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                                  │
│           ┌────────────────────────────────────────────────────────────────────┐                 │
│           │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│                 │
│           │▓ ⚠️ Redéploiement du cluster                                  [✕] ▓│                 │
│           │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│                 │
│           ├────────────────────────────────────────────────────────────────────┤                 │
│           │                                                                    │                 │
│           │  Vous conservez vos nodes physiques et votre facturation reste    │                 │
│           │  inchangée.                                                        │                 │
│           │                                                                    │                 │
│           │  ⚠️ **Attention, en redéployant votre cluster :**                  │                 │
│           │                                                                    │                 │
│           │  • toutes les données présentes sur votre cluster seront effacées │                 │
│           │  • vos codes d'accès Prism Central seront regénérés               │                 │
│           │  • vos configurations dans Prism Central seront effacées          │                 │
│           │  • la configuration network sera réinitialisée (IP, vRack, etc.)   │                 │
│           │                                                                    │                 │
│           │  ┌────────────────────────────────────────────────────────────┐   │                 │
│           │  │ ● Configuration initiale                                   │   │                 │
│           │  │   Redéployer la configuration initiale à l'identique       │   │                 │
│           │  └────────────────────────────────────────────────────────────┘   │                 │
│           │  ┌────────────────────────────────────────────────────────────┐   │                 │
│           │  │ ○ Personnaliser                                            │   │                 │
│           │  │   Personnaliser la configuration                           │   │                 │
│           │  └────────────────────────────────────────────────────────────┘   │                 │
│           │                                                                    │                 │
│           ├────────────────────────────────────────────────────────────────────┤                 │
│           │                                  [Cancel]       [⚠️ Redéployer]    │                 │
│           └────────────────────────────────────────────────────────────────────┘                 │
│                                                                                                  │
│░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ BACKDROP ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│
└──────────────────────────────────────────────────────────────────────────────────────────────────┘
```

Description:
- Modal warning avec header orange (#FEF3C7)
- Message conservation nodes + facturation
- Liste des conséquences (4 bullets warning)
- Radio cards: Configuration initiale (selected) vs Personnaliser
- Footer: Cancel (secondary), Redéployer (warning orange)

================================================================================
