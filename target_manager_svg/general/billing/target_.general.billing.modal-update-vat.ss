# Screenshot: target_.general.billing.modal-update-vat.ss
# Source: target_.general.billing.modal-update-vat.svg
# Generated: 2026-01-05

```
                         ┌─────────────────────────────────────────────────┐
                         │                                                 │
                         │  ┌───────────────────────────────────────────┐  │
                         │  │ Update VAT number                      ×  │  │ <- Header (60px)
                         │  ├───────────────────────────────────────────┤  │    #FFFFFF
                         │  │                                           │  │
                         │  │  Enter your company VAT identification    │  │
                         │  │  number. This will be used for invoicing  │  │ <- Description
                         │  │  purposes.                                │  │    #6B7280, 13px
                         │  │                                           │  │
                         │  │  VAT number                               │  │ <- Label
                         │  │  ┌─────────────────────────────────────┐  │  │    #1F2937, 12px
                         │  │  │ FR 12 345678901                     │  │  │ <- Input (44px)
                         │  │  └─────────────────────────────────────┘  │  │    border #E5E7EB
                         │  │  Format: Country code followed by         │  │
                         │  │  numbers (e.g., FR 12345678901)           │  │ <- Hint
                         │  │                                           │  │    #9CA3AF, 11px
                         │  │                                           │  │
                         │  │                     [Cancel]    [Save]    │  │ <- Footer
                         │  │                      outline    primary   │  │    gap 12px
                         │  └───────────────────────────────────────────┘  │
                         │                                                 │
                         └─────────────────────────────────────────────────┘
                                    ↑
                              Modal 480x320px
                         (centered on overlay #000 50%)
```

## ÉTATS

### État Normal
```
┌─────────────────────────────────────┐
│ FR 12 345678901                     │  <- Input normal
└─────────────────────────────────────┘     border: #E5E7EB
                       [Cancel] [Save]      boutons actifs
```

### État Focus
```
┌═════════════════════════════════════┐
│ FR 12 345678901█                    │  <- Input focus
└═════════════════════════════════════┘     border: #0050D7 (2px)
                                            box-shadow: rgba(0,80,215,0.1)
```

### État Erreur
```
┌─────────────────────────────────────┐
│ FRINVALID                           │  <- Input avec erreur
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ (!) Invalid VAT format.             │  <- Message erreur
│     Expected: XX 123456789          │     bg: #FEE2E2
└─────────────────────────────────────┘     text: #991B1B
```

### État Loading
```
                       [Cancel] [Saving...]  <- Save désactivé
                        actif     #9CA3AF
```

---
SIGNATURE: MODAL | PARENT: general.billing.dashboard | TRIGGER: click "Update VAT number"
TYPE: FORM-MODAL
DIMENSIONS: 480x320px
API: PUT /me { vat: "..." }
