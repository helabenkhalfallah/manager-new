// ============================================================
// FIDELITY CONVERT MODAL - Convertir les points fidélité
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface FidelityConvertModalProps {
  isOpen: boolean;
  balance: number;
  onClose: () => void;
  onSuccess: () => void;
}

// Conversion rate: 1000 points = 1€
const POINTS_PER_EURO = 1000;

export function FidelityConvertModal({ isOpen, balance, onClose, onSuccess }: FidelityConvertModalProps) {
  const { t } = useTranslation("general/billing/fidelity");
  const [points, setPoints] = useState(Math.floor(balance / POINTS_PER_EURO) * POINTS_PER_EURO);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const maxConvertible = Math.floor(balance / POINTS_PER_EURO) * POINTS_PER_EURO;
  const euroValue = points / POINTS_PER_EURO;
  const isValid = points >= POINTS_PER_EURO && points <= maxConvertible && points % POINTS_PER_EURO === 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValid) {
      setError(t("modal.convert.invalidPoints", "Invalid points amount"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await ovhPost("/me/fidelityAccount/creditOrder", { pointsToUse: points });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.convert.error", "Failed to convert points"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setPoints(maxConvertible);
    setError(null);
    onClose();
  };

  return (
    <div className="billing-modal-overlay" onClick={handleClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.convert.title", "Convert points")}</h2>
          <button className="billing-modal-close" onClick={handleClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="billing-modal-body">
            <p className="billing-modal-description">
              {t("modal.convert.description", "Convert your fidelity points to credit on your prepaid account.")}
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
              <div className="billing-modal-summary" style={{ marginBottom: "16px" }}>
                <div className="billing-modal-summary-row">
                  <span className="billing-modal-summary-label">{t("modal.convert.currentPoints", "Current points")}</span>
                  <span className="billing-modal-summary-value">{balance.toLocaleString("fr-FR")} pts</span>
                </div>
                <div className="billing-modal-summary-row">
                  <span className="billing-modal-summary-label">{t("modal.convert.rate", "Conversion rate")}</span>
                  <span className="billing-modal-summary-value">{POINTS_PER_EURO.toLocaleString("fr-FR")} pts = 1€</span>
                </div>
              </div>

              <div className="billing-modal-field">
                <label className="billing-modal-label billing-modal-label-required">
                  {t("modal.convert.pointsToConvert", "Points to convert")}
                </label>
                <input
                  type="range"
                  min={POINTS_PER_EURO}
                  max={maxConvertible}
                  step={POINTS_PER_EURO}
                  value={points}
                  onChange={(e) => setPoints(Number(e.target.value))}
                  disabled={loading || maxConvertible < POINTS_PER_EURO}
                  style={{ width: "100%", marginBottom: "8px" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px" }}>
                  <span style={{ fontWeight: 600, color: "var(--color-primary-600)" }}>
                    {points.toLocaleString("fr-FR")} pts
                  </span>
                  <span style={{ color: "var(--color-neutral-500)" }}>
                    {t("modal.convert.max", "Max")}: {maxConvertible.toLocaleString("fr-FR")} pts
                  </span>
                </div>
              </div>

              <div className="billing-modal-summary">
                <div className="billing-modal-summary-row billing-modal-summary-total">
                  <span className="billing-modal-summary-label">{t("modal.convert.youWillReceive", "You will receive")}</span>
                  <span className="billing-modal-summary-value">{euroValue.toFixed(2)}€</span>
                </div>
              </div>

              {maxConvertible < POINTS_PER_EURO && (
                <div className="billing-modal-info billing-modal-warning">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"/>
                  </svg>
                  <span>{t("modal.convert.notEnough", "You need at least {{points}} points to convert.", { points: POINTS_PER_EURO.toLocaleString("fr-FR") })}</span>
                </div>
              )}

              <div className="billing-modal-info">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 16v-4M12 8h.01"/>
                </svg>
                <span>{t("modal.convert.info", "The credit will be added to your prepaid account instantly.")}</span>
              </div>
            </div>
          </div>

          <div className="billing-modal-footer">
            <button type="button" className="billing-modal-btn billing-modal-btn-secondary" onClick={handleClose} disabled={loading}>
              {t("actions.cancel", "Cancel")}
            </button>
            <button type="submit" className="billing-modal-btn billing-modal-btn-primary" disabled={loading || !isValid}>
              {loading ? t("actions.converting", "Converting...") : t("actions.convert", "Convert points")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
