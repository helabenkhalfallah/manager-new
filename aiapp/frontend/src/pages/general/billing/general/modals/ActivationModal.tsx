// ============================================================
// ACTIVATION MODAL - Activer un service
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface ActivationModalProps {
  isOpen: boolean;
  serviceId: string;
  serviceName: string;
  serviceType?: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function ActivationModal({
  isOpen,
  serviceId,
  serviceName,
  serviceType,
  onClose,
  onSuccess
}: ActivationModalProps) {
  const { t } = useTranslation("general/billing/services");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleActivate = async () => {
    setLoading(true);
    setError(null);
    try {
      await ovhPost(`/services/${encodeURIComponent(serviceId)}/activate`, {});
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.activation.error", "Failed to activate"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.activation.title", "Activate service")}</h2>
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
                <path d="M5 13l4 4L19 7"/>
              </svg>
            </div>

            <p style={{ fontSize: "15px", color: "var(--color-neutral-700)", marginBottom: "8px" }}>
              {t("modal.activation.message", "Your service is ready to be activated.")}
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
              <span className="billing-modal-summary-label">{t("modal.activation.service", "Service")}</span>
              <span className="billing-modal-summary-value">{serviceName}</span>
            </div>
            {serviceType && (
              <div className="billing-modal-summary-row">
                <span className="billing-modal-summary-label">{t("modal.activation.type", "Type")}</span>
                <span className="billing-modal-summary-value">{serviceType}</span>
              </div>
            )}
          </div>

          <div className="billing-modal-info" style={{ marginTop: "16px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4M12 8h.01"/>
            </svg>
            <span>{t("modal.activation.info", "Once activated, your service will be available immediately.")}</span>
          </div>
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose} disabled={loading}>
            {t("actions.cancel", "Cancel")}
          </button>
          <button className="billing-modal-btn billing-modal-btn-success" onClick={handleActivate} disabled={loading}>
            {loading ? t("actions.activating", "Activating...") : t("actions.activate", "Activate")}
          </button>
        </div>
      </div>
    </div>
  );
}
