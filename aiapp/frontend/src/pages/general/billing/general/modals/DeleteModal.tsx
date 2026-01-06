// ============================================================
// DELETE MODAL - Modal de suppression générique
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./BillingModal.css";

interface DeleteModalProps {
  isOpen: boolean;
  title: string;
  itemName: string;
  itemType?: string;
  confirmText?: string;
  onDelete: () => Promise<void>;
  onClose: () => void;
}

export function DeleteModal({
  isOpen,
  title,
  itemName,
  itemType,
  confirmText,
  onDelete,
  onClose
}: DeleteModalProps) {
  const { t } = useTranslation("general/billing/common");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmInput, setConfirmInput] = useState("");

  const requireConfirmation = !!confirmText;
  const canDelete = !requireConfirmation || confirmInput === confirmText;

  if (!isOpen) return null;

  const handleDelete = async () => {
    if (!canDelete) return;
    setLoading(true);
    setError(null);
    try {
      await onDelete();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.delete.error", "Failed to delete"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setConfirmInput("");
    setError(null);
    onClose();
  };

  return (
    <div className="billing-modal-overlay" onClick={handleClose}>
      <div className="billing-modal billing-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{title}</h2>
          <button className="billing-modal-close" onClick={handleClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          <div className="billing-modal-info billing-modal-danger" style={{ marginBottom: "16px" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
            </svg>
            <span>{t("modal.delete.warning", "This action cannot be undone.")}</span>
          </div>

          <p className="billing-modal-description">
            {t("modal.delete.confirm", "Are you sure you want to delete this {{type}}?", { type: itemType || t("modal.delete.item", "item") })}
          </p>

          {error && (
            <div className="billing-modal-info billing-modal-danger" style={{ marginBottom: "16px" }}>
              <span>{error}</span>
            </div>
          )}

          <div className="billing-modal-summary">
            <div className="billing-modal-summary-row">
              <span className="billing-modal-summary-label">{itemType || t("modal.delete.name", "Name")}</span>
              <span className="billing-modal-summary-value">{itemName}</span>
            </div>
          </div>

          {requireConfirmation && (
            <div className="billing-modal-field" style={{ marginTop: "16px" }}>
              <label className="billing-modal-label">
                {t("modal.delete.typeToConfirm", "Type '{{text}}' to confirm", { text: confirmText })}
              </label>
              <input
                type="text"
                className="billing-modal-input"
                value={confirmInput}
                onChange={(e) => setConfirmInput(e.target.value)}
                placeholder={confirmText}
                disabled={loading}
              />
            </div>
          )}
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={handleClose} disabled={loading}>
            {t("actions.cancel", "Cancel")}
          </button>
          <button
            className="billing-modal-btn billing-modal-btn-danger"
            onClick={handleDelete}
            disabled={loading || !canDelete}
          >
            {loading ? t("actions.deleting", "Deleting...") : t("actions.delete", "Delete")}
          </button>
        </div>
      </div>
    </div>
  );
}
