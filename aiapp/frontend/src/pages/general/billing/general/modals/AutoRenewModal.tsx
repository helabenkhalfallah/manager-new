// ============================================================
// AUTO RENEW MODAL - Enable/Disable auto-renewal
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPut } from "../../../../../services/api";
import "./BillingModal.css";

interface AutoRenewModalProps {
  isOpen: boolean;
  serviceId: string;
  serviceName: string;
  currentStatus: boolean;
  isBlocked?: boolean;
  blockedReason?: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function AutoRenewModal({
  isOpen,
  serviceId,
  serviceName,
  currentStatus,
  isBlocked,
  blockedReason,
  onClose,
  onSuccess
}: AutoRenewModalProps) {
  const { t } = useTranslation("general/billing/services");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleToggle = async () => {
    setLoading(true);
    setError(null);
    try {
      await ovhPut(`/services/${encodeURIComponent(serviceId)}/billing/engagement`, {
        automatic: !currentStatus
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.autorenew.error", "Failed to update"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">
            {currentStatus
              ? t("modal.autorenew.disableTitle", "Disable auto-renewal")
              : t("modal.autorenew.enableTitle", "Enable auto-renewal")}
          </h2>
          <button className="billing-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          {isBlocked ? (
            <div className="billing-modal-info billing-modal-warning" style={{ marginBottom: "16px" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
              </svg>
              <span>
                {blockedReason || t("modal.autorenew.blocked", "Auto-renewal changes are currently blocked for this service.")}
              </span>
            </div>
          ) : (
            <>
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
                  <span className="billing-modal-summary-label">{t("modal.autorenew.service", "Service")}</span>
                  <span className="billing-modal-summary-value">{serviceName}</span>
                </div>
                <div className="billing-modal-summary-row">
                  <span className="billing-modal-summary-label">{t("modal.autorenew.currentStatus", "Current status")}</span>
                  <span className="billing-modal-summary-value" style={{ color: currentStatus ? "#10B981" : "#6B7280" }}>
                    {currentStatus ? t("modal.autorenew.enabled", "Enabled") : t("modal.autorenew.disabled", "Disabled")}
                  </span>
                </div>
              </div>

              {currentStatus ? (
                <div className="billing-modal-info billing-modal-warning">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
                  </svg>
                  <span>{t("modal.autorenew.disableWarning", "If you disable auto-renewal, your service will expire at the end of the current billing period.")}</span>
                </div>
              ) : (
                <div className="billing-modal-info">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 16v-4M12 8h.01"/>
                  </svg>
                  <span>{t("modal.autorenew.enableInfo", "Your service will be automatically renewed using your default payment method.")}</span>
                </div>
              )}
            </>
          )}
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose} disabled={loading}>
            {t("actions.cancel", "Cancel")}
          </button>
          {!isBlocked && (
            <button
              className={`billing-modal-btn ${currentStatus ? "billing-modal-btn-danger" : "billing-modal-btn-success"}`}
              onClick={handleToggle}
              disabled={loading}
            >
              {loading
                ? t("actions.updating", "Updating...")
                : currentStatus
                  ? t("actions.disable", "Disable")
                  : t("actions.enable", "Enable")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
