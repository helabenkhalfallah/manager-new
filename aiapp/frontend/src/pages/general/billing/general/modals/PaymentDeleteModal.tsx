// ============================================================
// PAYMENT DELETE MODAL - Supprimer un moyen de paiement
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhDelete } from "../../../../../services/api";
import "./BillingModal.css";

interface PaymentDeleteModalProps {
  isOpen: boolean;
  paymentMethodId: number;
  description: string;
  isDefault: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function PaymentDeleteModal({ isOpen, paymentMethodId, description, isDefault, onClose, onSuccess }: PaymentDeleteModalProps) {
  const { t } = useTranslation("general/billing/payment-methods");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDelete = async () => {
    setLoading(true);
    setError(null);
    try {
      await ovhDelete(`/me/paymentMethod/${paymentMethodId}`);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.delete.error", "Failed to delete"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal billing-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.delete.title", "Delete payment method")}</h2>
          <button className="billing-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          {isDefault ? (
            <div className="billing-modal-info billing-modal-warning">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
              </svg>
              <span>{t("modal.delete.isDefaultWarning", "You cannot delete your default payment method. Please set another method as default first.")}</span>
            </div>
          ) : (
            <>
              <div className="billing-modal-info billing-modal-danger" style={{ marginBottom: "16px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
                </svg>
                <span>{t("modal.delete.warning", "This action cannot be undone.")}</span>
              </div>

              <p className="billing-modal-description">
                {t("modal.delete.description", "Are you sure you want to delete this payment method?")}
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
                  <span className="billing-modal-summary-label">{t("modal.delete.method", "Payment method")}</span>
                  <span className="billing-modal-summary-value">{description}</span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose} disabled={loading}>
            {t("actions.cancel", "Cancel")}
          </button>
          {!isDefault && (
            <button className="billing-modal-btn billing-modal-btn-danger" onClick={handleDelete} disabled={loading}>
              {loading ? t("actions.deleting", "Deleting...") : t("actions.delete", "Delete")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
