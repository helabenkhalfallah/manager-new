// ============================================================
// CANCEL RESILIATION MODAL - Annuler une résiliation
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhDelete } from "../../../../../services/api";
import "./BillingModal.css";

interface CancelResiliationModalProps {
  isOpen: boolean;
  serviceId: string;
  serviceName: string;
  terminationDate?: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function CancelResiliationModal({
  isOpen,
  serviceId,
  serviceName,
  terminationDate,
  onClose,
  onSuccess
}: CancelResiliationModalProps) {
  const { t } = useTranslation("general/billing/services");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric"
  });

  const handleCancel = async () => {
    setLoading(true);
    setError(null);
    try {
      await ovhDelete(`/services/${encodeURIComponent(serviceId)}/terminate`);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.cancelResiliation.error", "Failed to cancel"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.cancelResiliation.title", "Cancel termination")}</h2>
          <button className="billing-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{
              width: "64px",
              height: "64px",
              margin: "0 auto 16px",
              background: "#D1FAE5",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2">
                <path d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>

            <p style={{ fontSize: "15px", color: "var(--color-neutral-700)", marginBottom: "16px" }}>
              {t("modal.cancelResiliation.message", "Do you want to cancel the termination of this service?")}
            </p>
          </div>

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
              <span className="billing-modal-summary-label">{t("modal.cancelResiliation.service", "Service")}</span>
              <span className="billing-modal-summary-value">{serviceName}</span>
            </div>
            {terminationDate && (
              <div className="billing-modal-summary-row">
                <span className="billing-modal-summary-label">{t("modal.cancelResiliation.terminationDate", "Scheduled termination")}</span>
                <span className="billing-modal-summary-value" style={{ color: "#DC2626" }}>{formatDate(terminationDate)}</span>
              </div>
            )}
          </div>

          <div className="billing-modal-info" style={{ marginTop: "16px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4M12 8h.01"/>
            </svg>
            <span>{t("modal.cancelResiliation.info", "Your service will continue as normal after cancellation.")}</span>
          </div>
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose} disabled={loading}>
            {t("actions.close", "Close")}
          </button>
          <button className="billing-modal-btn billing-modal-btn-success" onClick={handleCancel} disabled={loading}>
            {loading ? t("actions.cancelling", "Cancelling...") : t("actions.cancelTermination", "Cancel termination")}
          </button>
        </div>
      </div>
    </div>
  );
}
