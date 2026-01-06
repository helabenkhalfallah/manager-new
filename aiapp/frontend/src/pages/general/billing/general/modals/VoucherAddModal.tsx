// ============================================================
// VOUCHER ADD MODAL - Ajouter un voucher
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface VoucherAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function VoucherAddModal({ isOpen, onClose, onSuccess }: VoucherAddModalProps) {
  const { t } = useTranslation("general/billing/vouchers");
  const [voucherCode, setVoucherCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!voucherCode.trim()) {
      setError(t("modal.add.errorEmpty", "Please enter a voucher code"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await ovhPost("/me/voucher", { code: voucherCode.trim() });
      setVoucherCode("");
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.add.errorInvalid", "Invalid voucher code"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setVoucherCode("");
    setError(null);
    onClose();
  };

  return (
    <div className="billing-modal-overlay" onClick={handleClose}>
      <div className="billing-modal billing-modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.add.title", "Add a voucher")}</h2>
          <button className="billing-modal-close" onClick={handleClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="billing-modal-body">
            <p className="billing-modal-description">
              {t("modal.add.description", "Enter your voucher code to add credit to your account.")}
            </p>

            <div className="billing-modal-form">
              <div className="billing-modal-field">
                <label className="billing-modal-label billing-modal-label-required">
                  {t("modal.add.codeLabel", "Voucher code")}
                </label>
                <input
                  type="text"
                  className="billing-modal-input"
                  value={voucherCode}
                  onChange={(e) => setVoucherCode(e.target.value.toUpperCase())}
                  placeholder={t("modal.add.codePlaceholder", "XXXX-XXXX-XXXX")}
                  disabled={loading}
                  autoFocus
                />
                {error && <span className="billing-modal-error-text">{error}</span>}
              </div>

              <div className="billing-modal-info">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 16v-4M12 8h.01"/>
                </svg>
                <span>{t("modal.add.hint", "Voucher codes are usually 12-16 characters long.")}</span>
              </div>
            </div>
          </div>

          <div className="billing-modal-footer">
            <button type="button" className="billing-modal-btn billing-modal-btn-secondary" onClick={handleClose} disabled={loading}>
              {t("actions.cancel", "Cancel")}
            </button>
            <button type="submit" className="billing-modal-btn billing-modal-btn-primary" disabled={loading || !voucherCode.trim()}>
              {loading ? t("actions.adding", "Adding...") : t("actions.add", "Add voucher")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
