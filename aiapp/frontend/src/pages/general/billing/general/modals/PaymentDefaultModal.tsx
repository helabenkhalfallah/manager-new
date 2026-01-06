// ============================================================
// PAYMENT DEFAULT MODAL - Définir comme défaut
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface PaymentDefaultModalProps {
  isOpen: boolean;
  paymentMethodId: number;
  description: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function PaymentDefaultModal({ isOpen, paymentMethodId, description, onClose, onSuccess }: PaymentDefaultModalProps) {
  const { t } = useTranslation("general/billing/payment-methods");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setLoading(true);
    setError(null);
    try {
      await ovhPost(`/me/paymentMethod/${paymentMethodId}/default`, {});
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.default.error", "Failed to set as default"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal billing-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.default.title", "Set as default")}</h2>
          <button className="billing-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          <p className="billing-modal-description">
            {t("modal.default.description", "Are you sure you want to set this payment method as your default?")}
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

          <div className="billing-modal-summary">
            <div className="billing-modal-summary-row">
              <span className="billing-modal-summary-label">{t("modal.default.method", "Payment method")}</span>
              <span className="billing-modal-summary-value">{description}</span>
            </div>
          </div>

          <div className="billing-modal-info" style={{ marginTop: "16px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4M12 8h.01"/>
            </svg>
            <span>{t("modal.default.info", "This payment method will be used for all automatic payments.")}</span>
          </div>
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose} disabled={loading}>
            {t("actions.cancel", "Cancel")}
          </button>
          <button className="billing-modal-btn billing-modal-btn-primary" onClick={handleConfirm} disabled={loading}>
            {loading ? t("actions.setting", "Setting...") : t("actions.setDefault", "Set as default")}
          </button>
        </div>
      </div>
    </div>
  );
}
