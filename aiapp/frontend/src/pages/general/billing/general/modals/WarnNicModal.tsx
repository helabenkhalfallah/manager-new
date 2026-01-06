// ============================================================
// WARN NIC MODAL - Avertissement NIC handle
// ============================================================

import { useTranslation } from "react-i18next";
import "./BillingModal.css";

interface WarnNicModalProps {
  isOpen: boolean;
  nicHandle: string;
  message: string;
  onClose: () => void;
  onAction?: () => void;
  actionLabel?: string;
}

export function WarnNicModal({ isOpen, nicHandle, message, onClose, onAction, actionLabel }: WarnNicModalProps) {
  const { t } = useTranslation("general/billing/common");

  if (!isOpen) return null;

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal billing-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header" style={{ background: "#FFFBEB", borderColor: "#FCD34D" }}>
          <h2 className="billing-modal-title" style={{ color: "#92400E" }}>
            <span style={{ marginRight: "8px" }}>⚠️</span>
            {t("modal.warnNic.title", "Account warning")}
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
              width: "64px",
              height: "64px",
              margin: "0 auto 16px",
              background: "#FEF3C7",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2">
                <path d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/>
              </svg>
            </div>

            <div style={{
              fontSize: "14px",
              fontWeight: 500,
              color: "var(--color-neutral-700)",
              marginBottom: "8px"
            }}>
              {nicHandle}
            </div>

            <p style={{ fontSize: "14px", color: "var(--color-neutral-600)", lineHeight: 1.5 }}>
              {message}
            </p>
          </div>
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose}>
            {t("actions.close", "Close")}
          </button>
          {onAction && actionLabel && (
            <button className="billing-modal-btn billing-modal-btn-primary" onClick={onAction}>
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
