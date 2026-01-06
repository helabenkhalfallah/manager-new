// ============================================================
// ALERT MODAL - Modal d'alerte générique
// ============================================================

import { useTranslation } from "react-i18next";
import "./BillingModal.css";

type AlertType = "info" | "success" | "warning" | "error";

interface AlertModalProps {
  isOpen: boolean;
  type?: AlertType;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  onClose: () => void;
}

export function AlertModal({
  isOpen,
  type = "info",
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onClose
}: AlertModalProps) {
  const { t } = useTranslation("general/billing/common");

  if (!isOpen) return null;

  const icons: Record<AlertType, JSX.Element> = {
    info: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 16v-4M12 8h.01"/>
      </svg>
    ),
    success: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    warning: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
      </svg>
    ),
    error: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M15 9l-6 6M9 9l6 6"/>
      </svg>
    ),
  };

  const colors: Record<AlertType, { bg: string; border: string; icon: string }> = {
    info: { bg: "#EFF6FF", border: "#BFDBFE", icon: "#2563EB" },
    success: { bg: "#D1FAE5", border: "#A7F3D0", icon: "#10B981" },
    warning: { bg: "#FFFBEB", border: "#FCD34D", icon: "#D97706" },
    error: { bg: "#FEF2F2", border: "#FECACA", icon: "#DC2626" },
  };

  const style = colors[type];

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal billing-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{title}</h2>
          <button className="billing-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "20px 0"
          }}>
            <div style={{
              width: "60px",
              height: "60px",
              background: style.bg,
              border: `2px solid ${style.border}`,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: style.icon,
              marginBottom: "16px"
            }}>
              {icons[type]}
            </div>
            <p style={{ fontSize: "14px", color: "var(--color-neutral-700)", lineHeight: 1.5 }}>
              {message}
            </p>
          </div>
        </div>

        <div className="billing-modal-footer">
          {cancelLabel && (
            <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose}>
              {cancelLabel}
            </button>
          )}
          <button
            className={`billing-modal-btn ${type === "error" ? "billing-modal-btn-danger" : type === "success" ? "billing-modal-btn-success" : "billing-modal-btn-primary"}`}
            onClick={onConfirm || onClose}
          >
            {confirmLabel || t("actions.ok", "OK")}
          </button>
        </div>
      </div>
    </div>
  );
}
