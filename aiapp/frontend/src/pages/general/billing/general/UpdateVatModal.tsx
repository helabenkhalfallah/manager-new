// ============================================================
// UPDATE VAT MODAL - Modale de modification du numéro de TVA
// Styles: ./GeneralTab.css (préfixe .billing-general-modal-)
// Service: ./GeneralTab.service.ts (updateVat)
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import * as dashboardService from "./GeneralTab.service";

// ============ TYPES ============

interface UpdateVatModalProps {
  isOpen: boolean;
  currentVat: string;
  onClose: () => void;
  onSuccess: (newVat: string) => void;
}

// ============ COMPOSANT ============

export function UpdateVatModal({ isOpen, currentVat, onClose, onSuccess }: UpdateVatModalProps) {
  const { t } = useTranslation("general/billing/general");
  const [vatNumber, setVatNumber] = useState(currentVat);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validation format TVA français : (FR)?[0-9A-Za-z]{2}\d{9}
    // Exemple: FR12345678901 (FR + 2 chars clé + 9 chiffres SIREN)
    const cleanedVat = vatNumber.replace(/\s/g, '').trim().toUpperCase();
    const vatPatternFR = /^(FR)?[0-9A-Za-z]{2}\d{9}$/i;
    if (!vatPatternFR.test(cleanedVat)) {
      setError(t('modal.vat.invalidFormat', 'Invalid VAT format. Expected: FR + 2 characters + 9 digits (e.g., FR12345678901)'));
      setLoading(false);
      return;
    }

    try {
      await dashboardService.updateVat(cleanedVat);
      onSuccess(cleanedVat);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('modal.vat.updateError', 'Failed to update VAT number'));
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="billing-general-modal-overlay" onClick={handleOverlayClick}>
      <div className="billing-general-modal">
        {/* Header */}
        <div className="billing-general-modal-header">
          <h2>{t('modal.vat.title', 'Update VAT number')}</h2>
          <button
            className="billing-general-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="billing-general-modal-body">
          <p className="billing-general-modal-description">
            {t('modal.vat.description', 'Enter your company VAT identification number. This will be used for invoicing purposes.')}
          </p>

          <div className="billing-general-modal-field">
            <label htmlFor="vat-input">
              {t('modal.vat.label', 'VAT number')}
            </label>
            <input
              type="text"
              id="vat-input"
              value={vatNumber}
              onChange={(e) => {
                setVatNumber(e.target.value);
                setError(null);
              }}
              placeholder="FR 12 345678901"
              className="billing-general-modal-input"
              disabled={loading}
              autoFocus
            />
            <small className="billing-general-modal-hint">
              {t('modal.vat.hint', 'Format: Country code followed by numbers (e.g., FR 12345678901)')}
            </small>
          </div>

          {error && (
            <div className="billing-general-modal-error">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Footer */}
          <div className="billing-general-modal-footer">
            <button
              type="button"
              className="billing-general-btn billing-general-btn-outline"
              onClick={onClose}
              disabled={loading}
            >
              {t('modal.vat.cancel', 'Cancel')}
            </button>
            <button
              type="submit"
              className="billing-general-btn billing-general-btn-primary"
              disabled={loading}
            >
              {loading ? t('modal.vat.saving', 'Saving...') : t('modal.vat.save', 'Save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
