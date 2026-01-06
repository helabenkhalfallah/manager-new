// ============================================================
// OVH ACCOUNT REFUND MODAL - Demande de remboursement prépayé
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface OvhAccountRefundModalProps {
  isOpen: boolean;
  balance: { value: number; text: string; currencyCode: string };
  onClose: () => void;
  onSuccess: () => void;
}

export function OvhAccountRefundModal({ isOpen, balance, onClose, onSuccess }: OvhAccountRefundModalProps) {
  const { t } = useTranslation("general/billing/prepaid");
  const [amount, setAmount] = useState(balance.value.toString());
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const refundAmount = parseFloat(amount) || 0;
  const isValidAmount = refundAmount > 0 && refundAmount <= balance.value;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidAmount) {
      setError(t("modal.refund.invalidAmount", "Invalid refund amount"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await ovhPost("/me/ovhAccount/default/refund", {
        amount: refundAmount,
        reason: reason || undefined
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.refund.error", "Failed to request refund"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setAmount(balance.value.toString());
    setReason("");
    setError(null);
    onClose();
  };

  return (
    <div className="billing-modal-overlay" onClick={handleClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.refund.title", "Request refund")}</h2>
          <button className="billing-modal-close" onClick={handleClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="billing-modal-body">
            <p className="billing-modal-description">
              {t("modal.refund.description", "Request a refund from your prepaid account balance.")}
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
              <div className="billing-modal-summary" style={{ marginBottom: "16px" }}>
                <div className="billing-modal-summary-row">
                  <span className="billing-modal-summary-label">{t("modal.refund.currentBalance", "Current balance")}</span>
                  <span className="billing-modal-summary-value">{balance.text}</span>
                </div>
              </div>

              <div className="billing-modal-field">
                <label className="billing-modal-label billing-modal-label-required">
                  {t("modal.refund.amount", "Refund amount")}
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <input
                    type="number"
                    className="billing-modal-input"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0.01"
                    max={balance.value}
                    step="0.01"
                    disabled={loading}
                    style={{ width: "150px" }}
                  />
                  <span style={{ color: "var(--color-neutral-600)" }}>{balance.currencyCode}</span>
                  <button
                    type="button"
                    onClick={() => setAmount(balance.value.toString())}
                    disabled={loading}
                    style={{
                      padding: "8px 12px",
                      fontSize: "12px",
                      background: "var(--color-neutral-100)",
                      border: "1px solid var(--color-neutral-300)",
                      borderRadius: "4px",
                      cursor: "pointer"
                    }}
                  >
                    {t("modal.refund.max", "Max")}
                  </button>
                </div>
                <span className="billing-modal-hint">
                  {t("modal.refund.maxAmount", "Maximum: {{amount}}", { amount: balance.text })}
                </span>
              </div>

              <div className="billing-modal-field">
                <label className="billing-modal-label">{t("modal.refund.reason", "Reason (optional)")}</label>
                <textarea
                  className="billing-modal-textarea"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder={t("modal.refund.reasonPlaceholder", "Explain why you want a refund...")}
                  disabled={loading}
                  rows={3}
                />
              </div>

              <div className="billing-modal-info billing-modal-warning">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
                </svg>
                <span>{t("modal.refund.warning", "Refund requests are subject to review and may take several days to process.")}</span>
              </div>
            </div>
          </div>

          <div className="billing-modal-footer">
            <button type="button" className="billing-modal-btn billing-modal-btn-secondary" onClick={handleClose} disabled={loading}>
              {t("actions.cancel", "Cancel")}
            </button>
            <button type="submit" className="billing-modal-btn billing-modal-btn-primary" disabled={loading || !isValidAmount}>
              {loading ? t("actions.requesting", "Requesting...") : t("actions.requestRefund", "Request refund")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
