// ============================================================
// ORDER PAY MODAL - Payer une commande
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface OrderPayModalProps {
  isOpen: boolean;
  orderId: number;
  amount: { value: number; text: string; currencyCode: string };
  onClose: () => void;
  onSuccess: () => void;
}

interface PaymentMethod {
  paymentMethodId: number;
  paymentType: string;
  description: string;
  default: boolean;
  status: string;
}

export function OrderPayModal({ isOpen, orderId, amount, onClose, onSuccess }: OrderPayModalProps) {
  const { t } = useTranslation("general/billing/orders");
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [selectedMethod, setSelectedMethod] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      loadPaymentMethods();
    }
  }, [isOpen]);

  const loadPaymentMethods = async () => {
    setLoading(true);
    try {
      const methodIds = await ovhGet<number[]>("/me/paymentMethod");
      const methods = await Promise.all(
        methodIds.slice(0, 10).map(id =>
          ovhGet<PaymentMethod>(`/me/paymentMethod/${id}`).catch(() => null)
        )
      );
      const validMethods = methods.filter((m): m is PaymentMethod => m !== null && m.status === "VALID");
      setPaymentMethods(validMethods);

      // Pre-select default method
      const defaultMethod = validMethods.find(m => m.default);
      if (defaultMethod) {
        setSelectedMethod(defaultMethod.paymentMethodId);
      } else if (validMethods.length > 0) {
        setSelectedMethod(validMethods[0].paymentMethodId);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.pay.loadError", "Failed to load payment methods"));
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
      await ovhPost(`/me/order/${orderId}/pay`, {
        paymentMethodId: selectedMethod
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.pay.error", "Payment failed"));
    } finally {
      setPaying(false);
    }
  };

  const getPaymentIcon = (type: string) => {
    switch (type) {
      case "CREDIT_CARD":
        return "💳";
      case "BANK_ACCOUNT":
        return "🏦";
      case "PAYPAL":
        return "🅿️";
      default:
        return "💰";
    }
  };

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.pay.title", "Pay order")}</h2>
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
              <p>{t("modal.pay.loading", "Loading payment methods...")}</p>
            </div>
          ) : (
            <>
              <div className="billing-modal-summary" style={{ marginBottom: "20px" }}>
                <div className="billing-modal-summary-row">
                  <span className="billing-modal-summary-label">{t("modal.pay.orderId", "Order")}</span>
                  <span className="billing-modal-summary-value">#{orderId}</span>
                </div>
                <div className="billing-modal-summary-row billing-modal-summary-total">
                  <span className="billing-modal-summary-label">{t("modal.pay.amount", "Amount")}</span>
                  <span className="billing-modal-summary-value">{amount.text}</span>
                </div>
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

              {paymentMethods.length === 0 ? (
                <div className="billing-modal-info billing-modal-warning">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
                  </svg>
                  <span>{t("modal.pay.noMethods", "No payment methods available. Please add one first.")}</span>
                </div>
              ) : (
                <div className="billing-modal-field">
                  <label className="billing-modal-label">{t("modal.pay.selectMethod", "Select payment method")}</label>
                  <div className="billing-modal-radio-group">
                    {paymentMethods.map(method => (
                      <label key={method.paymentMethodId} className="billing-modal-radio">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.paymentMethodId}
                          checked={selectedMethod === method.paymentMethodId}
                          onChange={() => setSelectedMethod(method.paymentMethodId)}
                          disabled={paying}
                        />
                        <span>
                          {getPaymentIcon(method.paymentType)} {method.description}
                          {method.default && <small style={{ marginLeft: "8px", color: "#10B981" }}>({t("modal.pay.default", "Default")})</small>}
                        </span>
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
          <button
            className="billing-modal-btn billing-modal-btn-success"
            onClick={handlePay}
            disabled={loading || paying || !selectedMethod || paymentMethods.length === 0}
          >
            {paying ? t("actions.paying", "Paying...") : t("actions.pay", "Pay now")}
          </button>
        </div>
      </div>
    </div>
  );
}
