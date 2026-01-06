// ============================================================
// CREDIT MODAL - Créditer le compte prépayé
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface CreditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const CREDIT_AMOUNTS = [10, 25, 50, 100, 200, 500];

export function CreditModal({ isOpen, onClose, onSuccess }: CreditModalProps) {
  const { t } = useTranslation("general/billing/prepaid");
  const [amount, setAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const finalAmount = useCustom ? parseFloat(customAmount) || 0 : amount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (finalAmount < 10) {
      setError(t("modal.credit.minAmount", "Minimum amount is 10€"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await ovhPost("/me/ovhAccount/default/credit", { amount: finalAmount });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.credit.error", "Failed to credit account"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setAmount(50);
    setCustomAmount("");
    setUseCustom(false);
    setError(null);
    onClose();
  };

  return (
    <div className="billing-modal-overlay" onClick={handleClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.credit.title", "Credit account")}</h2>
          <button className="billing-modal-close" onClick={handleClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="billing-modal-body">
            <p className="billing-modal-description">
              {t("modal.credit.description", "Add credit to your prepaid account.")}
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
                <label className="billing-modal-label">{t("modal.credit.selectAmount", "Select an amount")}</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                  {CREDIT_AMOUNTS.map(a => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => { setAmount(a); setUseCustom(false); }}
                      disabled={loading}
                      style={{
                        padding: "12px",
                        border: `2px solid ${!useCustom && amount === a ? "var(--color-primary-500)" : "var(--color-neutral-200)"}`,
                        borderRadius: "8px",
                        background: !useCustom && amount === a ? "var(--color-primary-050)" : "#FFFFFF",
                        cursor: "pointer",
                        fontSize: "16px",
                        fontWeight: 600,
                        color: !useCustom && amount === a ? "var(--color-primary-600)" : "var(--color-neutral-700)",
                        transition: "all 0.15s ease"
                      }}
                    >
                      {a}€
                    </button>
                  ))}
                </div>
              </div>

              <div className="billing-modal-field">
                <label className="billing-modal-checkbox">
                  <input
                    type="checkbox"
                    checked={useCustom}
                    onChange={(e) => setUseCustom(e.target.checked)}
                    disabled={loading}
                  />
                  <span>{t("modal.credit.customAmount", "Enter a custom amount")}</span>
                </label>
                {useCustom && (
                  <div style={{ marginTop: "8px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <input
                      type="number"
                      className="billing-modal-input"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="100"
                      min="10"
                      step="1"
                      disabled={loading}
                      style={{ width: "120px" }}
                    />
                    <span style={{ color: "var(--color-neutral-600)" }}>€</span>
                  </div>
                )}
              </div>

              <div className="billing-modal-summary">
                <div className="billing-modal-summary-row billing-modal-summary-total">
                  <span className="billing-modal-summary-label">{t("modal.credit.total", "Amount to credit")}</span>
                  <span className="billing-modal-summary-value">{finalAmount.toFixed(2)}€</span>
                </div>
              </div>

              <div className="billing-modal-info">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 16v-4M12 8h.01"/>
                </svg>
                <span>{t("modal.credit.info", "Payment will be processed using your default payment method.")}</span>
              </div>
            </div>
          </div>

          <div className="billing-modal-footer">
            <button type="button" className="billing-modal-btn billing-modal-btn-secondary" onClick={handleClose} disabled={loading}>
              {t("actions.cancel", "Cancel")}
            </button>
            <button type="submit" className="billing-modal-btn billing-modal-btn-primary" disabled={loading || finalAmount < 10}>
              {loading ? t("actions.processing", "Processing...") : t("actions.credit", "Credit account")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
