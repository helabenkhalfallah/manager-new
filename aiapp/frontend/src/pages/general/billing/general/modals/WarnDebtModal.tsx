// ============================================================
// WARN DEBT MODAL - Avertissement dette impayée
// ============================================================

import { useTranslation } from "react-i18next";
import "./BillingModal.css";

interface WarnDebtModalProps {
  isOpen: boolean;
  amount: { value: number; text: string };
  dueDate?: string;
  onClose: () => void;
  onPay: () => void;
}

export function WarnDebtModal({ isOpen, amount, dueDate, onClose, onPay }: WarnDebtModalProps) {
  const { t } = useTranslation("general/billing/debts");

  if (!isOpen) return null;

  const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric"
  });

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal billing-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header" style={{ background: "#FEF2F2", borderColor: "#FECACA" }}>
          <h2 className="billing-modal-title" style={{ color: "#991B1B" }}>
            <span style={{ marginRight: "8px" }}>⚠️</span>
            {t("modal.warn.title", "Unpaid balance")}
          </h2>
          <button className="billing-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{
              width: "80px",
              height: "80px",
              margin: "0 auto 20px",
              background: "#FEE2E2",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2">
                <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
              </svg>
            </div>

            <p style={{ fontSize: "15px", color: "var(--color-neutral-700)", marginBottom: "16px" }}>
              {t("modal.warn.message", "You have an outstanding balance on your account.")}
            </p>

            <div style={{
              fontSize: "32px",
              fontWeight: 700,
              color: "#DC2626",
              marginBottom: "8px"
            }}>
              {amount.text}
            </div>

            {dueDate && (
              <p style={{ fontSize: "13px", color: "var(--color-neutral-500)" }}>
                {t("modal.warn.dueDate", "Due date")}: {formatDate(dueDate)}
              </p>
            )}
          </div>

          <div className="billing-modal-info billing-modal-danger">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4M12 8h.01"/>
            </svg>
            <span>{t("modal.warn.consequence", "Failure to pay may result in service suspension.")}</span>
          </div>
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose}>
            {t("actions.later", "Pay later")}
          </button>
          <button className="billing-modal-btn billing-modal-btn-danger" onClick={onPay}>
            {t("actions.payNow", "Pay now")}
          </button>
        </div>
      </div>
    </div>
  );
}
