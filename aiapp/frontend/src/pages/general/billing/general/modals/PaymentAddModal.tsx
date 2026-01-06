// ============================================================
// PAYMENT ADD MODAL - Ajouter un moyen de paiement
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface PaymentAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

type PaymentType = "CREDIT_CARD" | "BANK_ACCOUNT" | "PAYPAL";

export function PaymentAddModal({ isOpen, onClose, onSuccess }: PaymentAddModalProps) {
  const { t } = useTranslation("general/billing/payment-methods");
  const [paymentType, setPaymentType] = useState<PaymentType>("CREDIT_CARD");
  const [description, setDescription] = useState("");
  const [setAsDefault, setSetAsDefault] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // This would typically redirect to a payment provider page
      const result = await ovhPost("/me/paymentMethod/creation", {
        paymentType,
        description: description || undefined,
        setDefault: setAsDefault,
        callbackUrl: {
          success: window.location.href,
          error: window.location.href,
          pending: window.location.href,
        }
      });

      // If we get a validation URL, redirect to it
      if (result?.validationUrl) {
        window.location.href = result.validationUrl;
      } else {
        onSuccess();
        onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.add.error", "Failed to add payment method"));
      setLoading(false);
    }
  };

  const handleClose = () => {
    setPaymentType("CREDIT_CARD");
    setDescription("");
    setSetAsDefault(false);
    setError(null);
    onClose();
  };

  return (
    <div className="billing-modal-overlay" onClick={handleClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.add.title", "Add payment method")}</h2>
          <button className="billing-modal-close" onClick={handleClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="billing-modal-body">
            <p className="billing-modal-description">
              {t("modal.add.description", "Select the type of payment method you want to add.")}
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
              <div className="billing-modal-field">
                <label className="billing-modal-label">{t("modal.add.type", "Payment type")}</label>
                <div className="billing-modal-radio-group">
                  <label className="billing-modal-radio">
                    <input
                      type="radio"
                      name="paymentType"
                      value="CREDIT_CARD"
                      checked={paymentType === "CREDIT_CARD"}
                      onChange={() => setPaymentType("CREDIT_CARD")}
                      disabled={loading}
                    />
                    <span>💳 {t("modal.add.creditCard", "Credit/Debit Card")}</span>
                  </label>
                  <label className="billing-modal-radio">
                    <input
                      type="radio"
                      name="paymentType"
                      value="BANK_ACCOUNT"
                      checked={paymentType === "BANK_ACCOUNT"}
                      onChange={() => setPaymentType("BANK_ACCOUNT")}
                      disabled={loading}
                    />
                    <span>🏦 {t("modal.add.bankAccount", "Bank Account (SEPA)")}</span>
                  </label>
                  <label className="billing-modal-radio">
                    <input
                      type="radio"
                      name="paymentType"
                      value="PAYPAL"
                      checked={paymentType === "PAYPAL"}
                      onChange={() => setPaymentType("PAYPAL")}
                      disabled={loading}
                    />
                    <span>🅿️ {t("modal.add.paypal", "PayPal")}</span>
                  </label>
                </div>
              </div>

              <div className="billing-modal-field">
                <label className="billing-modal-label">{t("modal.add.descriptionLabel", "Description (optional)")}</label>
                <input
                  type="text"
                  className="billing-modal-input"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={t("modal.add.descriptionPlaceholder", "e.g., Personal card")}
                  disabled={loading}
                />
                <span className="billing-modal-hint">{t("modal.add.descriptionHint", "A label to help identify this payment method")}</span>
              </div>

              <label className="billing-modal-checkbox">
                <input
                  type="checkbox"
                  checked={setAsDefault}
                  onChange={(e) => setSetAsDefault(e.target.checked)}
                  disabled={loading}
                />
                <span>{t("modal.add.setDefault", "Set as default payment method")}</span>
              </label>

              <div className="billing-modal-info">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 16v-4M12 8h.01"/>
                </svg>
                <span>{t("modal.add.info", "You will be redirected to complete the payment method registration.")}</span>
              </div>
            </div>
          </div>

          <div className="billing-modal-footer">
            <button type="button" className="billing-modal-btn billing-modal-btn-secondary" onClick={handleClose} disabled={loading}>
              {t("actions.cancel", "Cancel")}
            </button>
            <button type="submit" className="billing-modal-btn billing-modal-btn-primary" disabled={loading}>
              {loading ? t("actions.adding", "Adding...") : t("actions.continue", "Continue")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
