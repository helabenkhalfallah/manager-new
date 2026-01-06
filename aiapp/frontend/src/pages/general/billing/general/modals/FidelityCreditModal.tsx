// ============================================================
// FIDELITY CREDIT MODAL - Créditer des points fidélité
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface FidelityCreditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function FidelityCreditModal({ isOpen, onClose, onSuccess }: FidelityCreditModalProps) {
  const { t } = useTranslation("general/billing/fidelity");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!code.trim()) {
      setError(t("modal.credit.errorEmpty", "Please enter a code"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await ovhPost("/me/fidelityAccount/credit", { code: code.trim() });
      setCode("");
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.credit.errorInvalid", "Invalid code"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setCode("");
    setError(null);
    onClose();
  };

  return (
    <div className="billing-modal-overlay" onClick={handleClose}>
      <div className="billing-modal billing-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.credit.title", "Add fidelity points")}</h2>
          <button className="billing-modal-close" onClick={handleClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="billing-modal-body">
            <p className="billing-modal-description">
              {t("modal.credit.description", "Enter your fidelity code to add points to your account.")}
            </p>

            {error && (
              <div className="billing-modal-info billing-modal-danger" style={{ marginBottom: "16px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M15 9l-6 6M9 9l6 6"/>
                </svg>
                <span>{error}</span>
              </div>
            )}

            <div className="billing-modal-form">
              <div className="billing-modal-field">
                <label className="billing-modal-label billing-modal-label-required">
                  {t("modal.credit.codeLabel", "Fidelity code")}
                </label>
                <input
                  type="text"
                  className="billing-modal-input"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder={t("modal.credit.codePlaceholder", "XXXX-XXXX-XXXX")}
                  disabled={loading}
                  autoFocus
                />
              </div>

              <div className="billing-modal-info">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 16v-4M12 8h.01"/>
                </svg>
                <span>{t("modal.credit.hint", "Fidelity codes are typically found in promotional emails or partner offers.")}</span>
              </div>
            </div>
          </div>

          <div className="billing-modal-footer">
            <button type="button" className="billing-modal-btn billing-modal-btn-secondary" onClick={handleClose} disabled={loading}>
              {t("actions.cancel", "Cancel")}
            </button>
            <button type="submit" className="billing-modal-btn billing-modal-btn-primary" disabled={loading || !code.trim()}>
              {loading ? t("actions.adding", "Adding...") : t("actions.add", "Add points")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
