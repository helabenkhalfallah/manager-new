// ============================================================
// PAY DEBT MODAL - Payer une dette
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface PayDebtModalProps {
  isOpen: boolean;
  debtId?: number;
  amount: { value: number; text: string; currencyCode: string };
  onClose: () => void;
  onSuccess: () => void;
}

interface PaymentMethod {
  paymentMethodId: number;
  paymentType: string;
  description: string;
  default: boolean;
}

export function PayDebtModal({ isOpen, debtId, amount, onClose, onSuccess }: PayDebtModalProps) {
  const { t } = useTranslation("general/billing/debts");
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [selectedMethod, setSelectedMethod] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) loadPaymentMethods();
  }, [isOpen]);

  const loadPaymentMethods = async () => {
    setLoading(true);
    try {
      const ids = await ovhGet<number[]>("/me/paymentMethod");
      const methods = await Promise.all(
        ids.slice(0, 10).map(id => ovhGet<PaymentMethod>(`/me/paymentMethod/${id}`).catch(() => null))
      );
      const valid = methods.filter((m): m is PaymentMethod => m !== null);
      setPaymentMethods(valid);
      const def = valid.find(m => m.default);
      setSelectedMethod(def?.paymentMethodId || valid[0]?.paymentMethodId || null);
    } catch (err) {
      setError(t("modal.pay.loadError", "Failed to load payment methods"));
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const handlePay = async () => {
    if (!selectedMethod) return;
    setPaying(true);
    setError(null);
    try {
      if (debtId) {
        await ovhPost(`/me/debtAccount/debt/${debtId}/pay`, { paymentMethodId: selectedMethod });
      } else {
        await ovhPost("/me/debtAccount/pay", { paymentMethodId: selectedMethod });
      }
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.pay.error", "Payment failed"));
    } finally {
      setPaying(false);
    }
  };

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.pay.title", "Pay outstanding balance")}</h2>
          <button className="billing-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          {loading ? (
            <div className="billing-modal-loading">
              <div className="billing-modal-spinner"></div>
            </div>
          ) : (
            <>
              <div className="billing-modal-info billing-modal-warning" style={{ marginBottom: "16px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
                </svg>
                <span>{t("modal.pay.urgentWarning", "Please settle your outstanding balance to avoid service interruption.")}</span>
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
                <div className="billing-modal-summary-row billing-modal-summary-total">
                  <span className="billing-modal-summary-label">{t("modal.pay.amountDue", "Amount due")}</span>
                  <span className="billing-modal-summary-value" style={{ color: "#DC2626" }}>{amount.text}</span>
                </div>
              </div>

              {paymentMethods.length === 0 ? (
                <div className="billing-modal-info billing-modal-danger">
                  <span>{t("modal.pay.noMethods", "No payment methods available.")}</span>
                </div>
              ) : (
                <div className="billing-modal-field">
                  <label className="billing-modal-label">{t("modal.pay.selectMethod", "Payment method")}</label>
                  <div className="billing-modal-radio-group">
                    {paymentMethods.map(m => (
                      <label key={m.paymentMethodId} className="billing-modal-radio">
                        <input
                          type="radio"
                          name="method"
                          checked={selectedMethod === m.paymentMethodId}
                          onChange={() => setSelectedMethod(m.paymentMethodId)}
                          disabled={paying}
                        />
                        <span>{m.description} {m.default && <small style={{ color: "#10B981" }}>({t("modal.pay.default", "Default")})</small>}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose} disabled={paying}>
            {t("actions.cancel", "Cancel")}
          </button>
          <button className="billing-modal-btn billing-modal-btn-danger" onClick={handlePay} disabled={loading || paying || !selectedMethod}>
            {paying ? t("actions.paying", "Paying...") : t("actions.payNow", "Pay now")}
          </button>
        </div>
      </div>
    </div>
  );
}
