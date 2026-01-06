// ============================================================
// SPLIT PAYMENT MODAL - Paiement fractionné
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface SplitPaymentModalProps {
  isOpen: boolean;
  billId: string;
  totalAmount: { value: number; text: string; currencyCode: string };
  onClose: () => void;
  onSuccess: () => void;
}

export function SplitPaymentModal({ isOpen, billId, totalAmount, onClose, onSuccess }: SplitPaymentModalProps) {
  const { t } = useTranslation("general/billing/invoices");
  const [installments, setInstallments] = useState(3);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const installmentAmount = totalAmount.value / installments;
  const formatAmount = (value: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: totalAmount.currencyCode }).format(value);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      await ovhPost(`/me/bill/${billId}/payment`, {
        splitPayment: true,
        installments
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.split.error", "Failed to set up payment"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.split.title", "Split payment")}</h2>
          <button className="billing-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          <p className="billing-modal-description">
            {t("modal.split.description", "Split your invoice payment into multiple installments.")}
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
            <div className="billing-modal-summary">
              <div className="billing-modal-summary-row">
                <span className="billing-modal-summary-label">{t("modal.split.invoiceId", "Invoice")}</span>
                <span className="billing-modal-summary-value">{billId}</span>
              </div>
              <div className="billing-modal-summary-row billing-modal-summary-total">
                <span className="billing-modal-summary-label">{t("modal.split.totalAmount", "Total amount")}</span>
                <span className="billing-modal-summary-value">{totalAmount.text}</span>
              </div>
            </div>

            <div className="billing-modal-field">
              <label className="billing-modal-label">{t("modal.split.installments", "Number of installments")}</label>
              <select
                className="billing-modal-select"
                value={installments}
                onChange={(e) => setInstallments(Number(e.target.value))}
                disabled={loading}
              >
                <option value={2}>2 {t("modal.split.installmentsUnit", "installments")}</option>
                <option value={3}>3 {t("modal.split.installmentsUnit", "installments")}</option>
                <option value={4}>4 {t("modal.split.installmentsUnit", "installments")}</option>
                <option value={6}>6 {t("modal.split.installmentsUnit", "installments")}</option>
              </select>
            </div>

            <div className="billing-modal-summary">
              <div className="billing-modal-summary-row">
                <span className="billing-modal-summary-label">{t("modal.split.perInstallment", "Per installment")}</span>
                <span className="billing-modal-summary-value">{formatAmount(installmentAmount)}</span>
              </div>
            </div>

            <div className="billing-modal-info">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 16v-4M12 8h.01"/>
              </svg>
              <span>{t("modal.split.info", "Payments will be automatically deducted monthly from your default payment method.")}</span>
            </div>
          </div>
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose} disabled={loading}>
            {t("actions.cancel", "Cancel")}
          </button>
          <button className="billing-modal-btn billing-modal-btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? t("actions.processing", "Processing...") : t("actions.confirm", "Confirm")}
          </button>
        </div>
      </div>
    </div>
  );
}
