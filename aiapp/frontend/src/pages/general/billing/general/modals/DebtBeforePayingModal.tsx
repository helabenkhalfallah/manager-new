// ============================================================
// DEBT BEFORE PAYING MODAL - Confirmation avant paiement
// ============================================================

import { useTranslation } from "react-i18next";
import "./BillingModal.css";

interface DebtBeforePayingModalProps {
  isOpen: boolean;
  debts: Array<{
    debtId: number;
    amount: { value: number; text: string };
    dueDate: string;
  }>;
  totalAmount: { value: number; text: string };
  onClose: () => void;
  onConfirm: () => void;
}

export function DebtBeforePayingModal({ isOpen, debts, totalAmount, onClose, onConfirm }: DebtBeforePayingModalProps) {
  const { t } = useTranslation("general/billing/debts");

  if (!isOpen) return null;

  const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
    day: "numeric", month: "short", year: "numeric"
  });

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.before.title", "Confirm payment")}</h2>
          <button className="billing-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          <p className="billing-modal-description">
            {t("modal.before.description", "You are about to pay the following outstanding debts:")}
          </p>

          <div style={{ marginBottom: "20px" }}>
            {debts.map(debt => (
              <div key={debt.debtId} style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px",
                background: "var(--color-neutral-050)",
                borderRadius: "6px",
                marginBottom: "8px"
              }}>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 500 }}>
                    {t("modal.before.debtId", "Debt")} #{debt.debtId}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--color-neutral-500)" }}>
                    {t("modal.before.due", "Due")}: {formatDate(debt.dueDate)}
                  </div>
                </div>
                <div style={{ fontSize: "15px", fontWeight: 600, color: "#DC2626" }}>
                  {debt.amount.text}
                </div>
              </div>
            ))}
          </div>

          <div className="billing-modal-summary">
            <div className="billing-modal-summary-row billing-modal-summary-total">
              <span className="billing-modal-summary-label">{t("modal.before.total", "Total to pay")}</span>
              <span className="billing-modal-summary-value" style={{ color: "#DC2626" }}>{totalAmount.text}</span>
            </div>
          </div>

          <div className="billing-modal-info" style={{ marginTop: "16px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4M12 8h.01"/>
            </svg>
            <span>{t("modal.before.info", "Payment will be processed using your default payment method.")}</span>
          </div>
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose}>
            {t("actions.cancel", "Cancel")}
          </button>
          <button className="billing-modal-btn billing-modal-btn-danger" onClick={onConfirm}>
            {t("actions.confirm", "Confirm payment")}
          </button>
        </div>
      </div>
    </div>
  );
}
