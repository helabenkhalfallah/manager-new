// ============================================================
// RENEW MODAL - Renouveler un service
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface RenewModalProps {
  isOpen: boolean;
  serviceId: string;
  serviceName: string;
  expirationDate?: string;
  onClose: () => void;
  onSuccess: () => void;
}

interface RenewOption {
  period: number;
  price: { currencyCode: string; text: string; value: number };
}

export function RenewModal({
  isOpen,
  serviceId,
  serviceName,
  expirationDate,
  onClose,
  onSuccess
}: RenewModalProps) {
  const { t } = useTranslation("general/billing/services");
  const [options, setOptions] = useState<RenewOption[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [renewing, setRenewing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) loadOptions();
  }, [isOpen]);

  const loadOptions = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await ovhGet<RenewOption[]>(`/services/${encodeURIComponent(serviceId)}/renew`);
      setOptions(data || []);
      if (data && data.length > 0) {
        setSelectedPeriod(data[0].period);
      }
    } catch (err) {
      // If no options, create a default
      setOptions([{ period: 12, price: { currencyCode: "EUR", text: "—", value: 0 } }]);
      setSelectedPeriod(12);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric"
  });

  const handleRenew = async () => {
    if (!selectedPeriod) return;
    setRenewing(true);
    setError(null);
    try {
      await ovhPost(`/services/${encodeURIComponent(serviceId)}/renew`, {
        period: selectedPeriod
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.renew.error", "Failed to renew"));
    } finally {
      setRenewing(false);
    }
  };

  const selectedOption = options.find(o => o.period === selectedPeriod);

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.renew.title", "Renew service")}</h2>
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
            </div>
          ) : (
            <>
              {error && (
                <div className="billing-modal-info billing-modal-danger" style={{ marginBottom: "16px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M15 9l-6 6M9 9l6 6"/>
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              <div className="billing-modal-summary" style={{ marginBottom: "20px" }}>
                <div className="billing-modal-summary-row">
                  <span className="billing-modal-summary-label">{t("modal.renew.service", "Service")}</span>
                  <span className="billing-modal-summary-value">{serviceName}</span>
                </div>
                {expirationDate && (
                  <div className="billing-modal-summary-row">
                    <span className="billing-modal-summary-label">{t("modal.renew.currentExpiration", "Current expiration")}</span>
                    <span className="billing-modal-summary-value">{formatDate(expirationDate)}</span>
                  </div>
                )}
              </div>

              {options.length > 0 && (
                <div className="billing-modal-field">
                  <label className="billing-modal-label">{t("modal.renew.period", "Renewal period")}</label>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px" }}>
                    {options.map(opt => (
                      <button
                        key={opt.period}
                        type="button"
                        onClick={() => setSelectedPeriod(opt.period)}
                        disabled={renewing}
                        style={{
                          padding: "16px 12px",
                          border: `2px solid ${selectedPeriod === opt.period ? "var(--color-primary-500)" : "var(--color-neutral-200)"}`,
                          borderRadius: "8px",
                          background: selectedPeriod === opt.period ? "var(--color-primary-050)" : "#FFFFFF",
                          cursor: "pointer",
                          textAlign: "center"
                        }}
                      >
                        <div style={{ fontSize: "16px", fontWeight: 600, color: selectedPeriod === opt.period ? "var(--color-primary-600)" : "var(--color-neutral-700)" }}>
                          {opt.period} {t("modal.renew.months", "months")}
                        </div>
                        <div style={{ fontSize: "14px", color: "var(--color-neutral-500)", marginTop: "4px" }}>
                          {opt.price.text}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedOption && (
                <div className="billing-modal-summary" style={{ marginTop: "20px" }}>
                  <div className="billing-modal-summary-row billing-modal-summary-total">
                    <span className="billing-modal-summary-label">{t("modal.renew.total", "Total")}</span>
                    <span className="billing-modal-summary-value">{selectedOption.price.text}</span>
                  </div>
                </div>
              )}

              <div className="billing-modal-info" style={{ marginTop: "16px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 16v-4M12 8h.01"/>
                </svg>
                <span>{t("modal.renew.info", "Payment will be processed using your default payment method.")}</span>
              </div>
            </>
          )}
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose} disabled={renewing}>
            {t("actions.cancel", "Cancel")}
          </button>
          <button
            className="billing-modal-btn billing-modal-btn-primary"
            onClick={handleRenew}
            disabled={loading || renewing || !selectedPeriod}
          >
            {renewing ? t("actions.renewing", "Renewing...") : t("actions.renew", "Renew")}
          </button>
        </div>
      </div>
    </div>
  );
}
