// ============================================================
// TERMINATE MODAL - Résilier un service
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface TerminateModalProps {
  isOpen: boolean;
  serviceId: string;
  serviceName: string;
  serviceType?: string;
  expirationDate?: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function TerminateModal({
  isOpen,
  serviceId,
  serviceName,
  serviceType,
  expirationDate,
  onClose,
  onSuccess
}: TerminateModalProps) {
  const { t } = useTranslation("general/billing/services");
  const [reason, setReason] = useState("");
  const [confirmName, setConfirmName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric"
  });

  const canTerminate = confirmName === serviceName;

  const handleTerminate = async () => {
    if (!canTerminate) return;
    setLoading(true);
    setError(null);
    try {
      await ovhPost(`/services/${encodeURIComponent(serviceId)}/terminate`, {
        reason: reason || undefined
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.terminate.error", "Failed to terminate"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setReason("");
    setConfirmName("");
    setError(null);
    onClose();
  };

  return (
    <div className="billing-modal-overlay" onClick={handleClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header" style={{ background: "#FEF2F2", borderColor: "#FECACA" }}>
          <h2 className="billing-modal-title" style={{ color: "#991B1B" }}>
            {t("modal.terminate.title", "Terminate service")}
          </h2>
          <button className="billing-modal-close" onClick={handleClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          <div className="billing-modal-info billing-modal-danger" style={{ marginBottom: "20px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
            </svg>
            <span>{t("modal.terminate.warning", "This action will permanently delete your service and all associated data.")}</span>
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

          <div className="billing-modal-summary" style={{ marginBottom: "20px" }}>
            <div className="billing-modal-summary-row">
              <span className="billing-modal-summary-label">{t("modal.terminate.service", "Service")}</span>
              <span className="billing-modal-summary-value">{serviceName}</span>
            </div>
            {serviceType && (
              <div className="billing-modal-summary-row">
                <span className="billing-modal-summary-label">{t("modal.terminate.type", "Type")}</span>
                <span className="billing-modal-summary-value">{serviceType}</span>
              </div>
            )}
            {expirationDate && (
              <div className="billing-modal-summary-row">
                <span className="billing-modal-summary-label">{t("modal.terminate.terminationDate", "Termination date")}</span>
                <span className="billing-modal-summary-value" style={{ color: "#DC2626" }}>{formatDate(expirationDate)}</span>
              </div>
            )}
          </div>

          <div className="billing-modal-form">
            <div className="billing-modal-field">
              <label className="billing-modal-label">{t("modal.terminate.reason", "Reason (optional)")}</label>
              <select
                className="billing-modal-select"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                disabled={loading}
              >
                <option value="">{t("modal.terminate.selectReason", "Select a reason...")}</option>
                <option value="too_expensive">{t("modal.terminate.reasons.tooExpensive", "Too expensive")}</option>
                <option value="not_needed">{t("modal.terminate.reasons.notNeeded", "No longer needed")}</option>
                <option value="switching_provider">{t("modal.terminate.reasons.switchingProvider", "Switching to another provider")}</option>
                <option value="missing_features">{t("modal.terminate.reasons.missingFeatures", "Missing features")}</option>
                <option value="technical_issues">{t("modal.terminate.reasons.technicalIssues", "Technical issues")}</option>
                <option value="other">{t("modal.terminate.reasons.other", "Other")}</option>
              </select>
            </div>

            <div className="billing-modal-field">
              <label className="billing-modal-label billing-modal-label-required">
                {t("modal.terminate.confirmLabel", "Type '{{name}}' to confirm", { name: serviceName })}
              </label>
              <input
                type="text"
                className="billing-modal-input"
                value={confirmName}
                onChange={(e) => setConfirmName(e.target.value)}
                placeholder={serviceName}
                disabled={loading}
              />
            </div>
          </div>
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={handleClose} disabled={loading}>
            {t("actions.cancel", "Cancel")}
          </button>
          <button
            className="billing-modal-btn billing-modal-btn-danger"
            onClick={handleTerminate}
            disabled={loading || !canTerminate}
          >
            {loading ? t("actions.terminating", "Terminating...") : t("actions.terminate", "Terminate")}
          </button>
        </div>
      </div>
    </div>
  );
}
