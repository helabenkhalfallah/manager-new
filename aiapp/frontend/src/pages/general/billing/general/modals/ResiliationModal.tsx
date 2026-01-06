// ============================================================
// RESILIATION MODAL - Demande de résiliation
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface ResiliationModalProps {
  isOpen: boolean;
  serviceId: string;
  serviceName: string;
  expirationDate?: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function ResiliationModal({
  isOpen,
  serviceId,
  serviceName,
  expirationDate,
  onClose,
  onSuccess
}: ResiliationModalProps) {
  const { t } = useTranslation("general/billing/services");
  const [resiliationType, setResiliationType] = useState<"atExpiration" | "immediate">("atExpiration");
  const [acknowledged, setAcknowledged] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric"
  });

  const handleSubmit = async () => {
    if (!acknowledged) return;
    setLoading(true);
    setError(null);
    try {
      await ovhPost(`/services/${encodeURIComponent(serviceId)}/terminate`, {
        atExpiration: resiliationType === "atExpiration"
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.resiliation.error", "Failed to request resiliation"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setResiliationType("atExpiration");
    setAcknowledged(false);
    setError(null);
    onClose();
  };

  return (
    <div className="billing-modal-overlay" onClick={handleClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.resiliation.title", "Request termination")}</h2>
          <button className="billing-modal-close" onClick={handleClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          {error && (
            <div className="billing-modal-info billing-modal-danger" style={{ marginBottom: "16px" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M15 9l-6 6M9 9l6 6"/>
              </svg>
              <span>{error}</span>
            </div>
          )}

          <div className="billing-modal-summary" style={{ marginBottom: "20px" }}>
            <div className="billing-modal-summary-row">
              <span className="billing-modal-summary-label">{t("modal.resiliation.service", "Service")}</span>
              <span className="billing-modal-summary-value">{serviceName}</span>
            </div>
            {expirationDate && (
              <div className="billing-modal-summary-row">
                <span className="billing-modal-summary-label">{t("modal.resiliation.expiration", "Current expiration")}</span>
                <span className="billing-modal-summary-value">{formatDate(expirationDate)}</span>
              </div>
            )}
          </div>

          <div className="billing-modal-form">
            <div className="billing-modal-field">
              <label className="billing-modal-label">{t("modal.resiliation.type", "When should the termination take effect?")}</label>
              <div className="billing-modal-radio-group">
                <label className="billing-modal-radio">
                  <input
                    type="radio"
                    name="resiliationType"
                    value="atExpiration"
                    checked={resiliationType === "atExpiration"}
                    onChange={() => setResiliationType("atExpiration")}
                    disabled={loading}
                  />
                  <div>
                    <span style={{ fontWeight: 500 }}>{t("modal.resiliation.atExpiration", "At expiration")}</span>
                    {expirationDate && (
                      <div style={{ fontSize: "12px", color: "var(--color-neutral-500)", marginTop: "2px" }}>
                        {t("modal.resiliation.atExpirationDate", "Service will end on {{date}}", { date: formatDate(expirationDate) })}
                      </div>
                    )}
                  </div>
                </label>
                <label className="billing-modal-radio">
                  <input
                    type="radio"
                    name="resiliationType"
                    value="immediate"
                    checked={resiliationType === "immediate"}
                    onChange={() => setResiliationType("immediate")}
                    disabled={loading}
                  />
                  <div>
                    <span style={{ fontWeight: 500 }}>{t("modal.resiliation.immediate", "Immediate")}</span>
                    <div style={{ fontSize: "12px", color: "var(--color-neutral-500)", marginTop: "2px" }}>
                      {t("modal.resiliation.immediateWarning", "Service will be terminated within 24-48 hours")}
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {resiliationType === "immediate" && (
              <div className="billing-modal-info billing-modal-warning">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
                </svg>
                <span>{t("modal.resiliation.noRefund", "Immediate termination does not entitle you to a refund for the remaining period.")}</span>
              </div>
            )}

            <label className="billing-modal-checkbox" style={{ marginTop: "16px" }}>
              <input
                type="checkbox"
                checked={acknowledged}
                onChange={(e) => setAcknowledged(e.target.checked)}
                disabled={loading}
              />
              <span>{t("modal.resiliation.acknowledge", "I understand that my data will be permanently deleted and this action cannot be undone.")}</span>
            </label>
          </div>
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={handleClose} disabled={loading}>
            {t("actions.cancel", "Cancel")}
          </button>
          <button
            className="billing-modal-btn billing-modal-btn-danger"
            onClick={handleSubmit}
            disabled={loading || !acknowledged}
          >
            {loading ? t("actions.processing", "Processing...") : t("actions.requestTermination", "Request termination")}
          </button>
        </div>
      </div>
    </div>
  );
}
