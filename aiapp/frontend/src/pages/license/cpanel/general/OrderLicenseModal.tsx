// LICENCE / CPANEL / GENERAL - OrderLicenseModal
// ============================================================
// Modal to order new cPanel license
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPost } from "@/services/api";

interface OrderLicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

interface CpanelVersion {
  version: string;
  label: string;
}

interface OrderSummary {
  duration: string;
  price: number;
  currency: string;
  ip: string;
  version: string;
}

export default function OrderLicenseModal({ isOpen, onClose, onSuccess }: OrderLicenseModalProps) {
  const { t } = useTranslation("licence/cpanel");
  const { t: tCommon } = useTranslation("common");

  const [step, setStep] = useState<"form" | "confirm" | "success">("form");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [ip, setIp] = useState("");
  const [version, setVersion] = useState("latest");
  const [duration, setDuration] = useState("P1M");

  // Summary state
  const [summary, setSummary] = useState<OrderSummary | null>(null);

  const versions: CpanelVersion[] = [
    { version: "latest", label: t("order.versions.latest", "Derniere version") },
    { version: "premier", label: "cPanel Premier" },
    { version: "pro", label: "cPanel Pro" },
    { version: "plus", label: "cPanel Plus" },
    { version: "solo", label: "cPanel Solo" },
  ];

  const durations = [
    { value: "P1M", label: t("order.durations.1month", "1 mois") },
    { value: "P3M", label: t("order.durations.3months", "3 mois") },
    { value: "P6M", label: t("order.durations.6months", "6 mois") },
    { value: "P1Y", label: t("order.durations.1year", "1 an") },
  ];

  const validateIp = (value: string): boolean => {
    const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    return ipv4Regex.test(value);
  };

  const handleGetQuote = async () => {
    if (!validateIp(ip)) {
      setError(t("order.errors.invalidIp", "Adresse IP invalide"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Get price estimate from API
      const priceData = await ovhGet<{ prices: Array<{ price: { value: number; currencyCode: string } }> }>(
        `/order/cart/cpanel?ip=${encodeURIComponent(ip)}&version=${version}&duration=${duration}`
      );

      setSummary({
        ip,
        version,
        duration,
        price: priceData.prices?.[0]?.price?.value || 0,
        currency: priceData.prices?.[0]?.price?.currencyCode || "EUR",
      });
      setStep("confirm");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("order.errors.quoteError", "Erreur lors du calcul du prix"));
    } finally {
      setLoading(false);
    }
  };

  const handleOrder = async () => {
    setLoading(true);
    setError(null);

    try {
      await ovhPost("/license/cpanel", {
        ip,
        version,
        duration,
      });

      setStep("success");
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("order.errors.orderError", "Erreur lors de la commande"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep("form");
    setIp("");
    setVersion("latest");
    setDuration("P1M");
    setSummary(null);
    setError(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="order-modal-overlay" onClick={handleClose}>
      <div className="order-modal" onClick={(e) => e.stopPropagation()}>
        <div className="order-modal-header">
          <h2>{t("order.title", "Commander une licence cPanel")}</h2>
          <button className="order-modal-close" onClick={handleClose}>
            &times;
          </button>
        </div>

        <div className="order-modal-body">
          {error && (
            <div className="order-modal-error">
              {error}
            </div>
          )}

          {step === "form" && (
            <div className="order-modal-form">
              <div className="order-modal-field">
                <label htmlFor="order-ip">{t("order.fields.ip", "Adresse IP")}</label>
                <input
                  id="order-ip"
                  type="text"
                  value={ip}
                  onChange={(e) => setIp(e.target.value)}
                  placeholder="192.168.1.1"
                  className="order-modal-input"
                />
                <span className="order-modal-hint">
                  {t("order.hints.ip", "L'adresse IP du serveur sur lequel sera installee la licence")}
                </span>
              </div>

              <div className="order-modal-field">
                <label htmlFor="order-version">{t("order.fields.version", "Version")}</label>
                <select
                  id="order-version"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  className="order-modal-select"
                >
                  {versions.map((v) => (
                    <option key={v.version} value={v.version}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="order-modal-field">
                <label htmlFor="order-duration">{t("order.fields.duration", "Duree")}</label>
                <select
                  id="order-duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="order-modal-select"
                >
                  {durations.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {step === "confirm" && summary && (
            <div className="order-modal-summary">
              <h3>{t("order.summary.title", "Recapitulatif de la commande")}</h3>
              <div className="order-modal-summary-grid">
                <div className="order-modal-summary-item">
                  <span className="order-modal-summary-label">{t("order.fields.ip", "Adresse IP")}</span>
                  <span className="order-modal-summary-value">{summary.ip}</span>
                </div>
                <div className="order-modal-summary-item">
                  <span className="order-modal-summary-label">{t("order.fields.version", "Version")}</span>
                  <span className="order-modal-summary-value">
                    {versions.find(v => v.version === summary.version)?.label || summary.version}
                  </span>
                </div>
                <div className="order-modal-summary-item">
                  <span className="order-modal-summary-label">{t("order.fields.duration", "Duree")}</span>
                  <span className="order-modal-summary-value">
                    {durations.find(d => d.value === summary.duration)?.label || summary.duration}
                  </span>
                </div>
                <div className="order-modal-summary-item order-modal-summary-price">
                  <span className="order-modal-summary-label">{t("order.summary.price", "Prix")}</span>
                  <span className="order-modal-summary-value">
                    {summary.price.toFixed(2)} {summary.currency}
                  </span>
                </div>
              </div>
            </div>
          )}

          {step === "success" && (
            <div className="order-modal-success">
              <div className="order-modal-success-icon">&#10003;</div>
              <h3>{t("order.success.title", "Commande effectuee")}</h3>
              <p>{t("order.success.message", "Votre licence cPanel a ete commandee avec succes.")}</p>
            </div>
          )}
        </div>

        <div className="order-modal-footer">
          {step === "form" && (
            <>
              <button
                className="order-modal-btn order-modal-btn-outline"
                onClick={handleClose}
              >
                {tCommon("actions.cancel")}
              </button>
              <button
                className="order-modal-btn order-modal-btn-primary"
                onClick={handleGetQuote}
                disabled={loading || !ip}
              >
                {loading ? tCommon("loading") : t("order.actions.getQuote", "Obtenir un devis")}
              </button>
            </>
          )}

          {step === "confirm" && (
            <>
              <button
                className="order-modal-btn order-modal-btn-outline"
                onClick={() => setStep("form")}
              >
                {tCommon("actions.back")}
              </button>
              <button
                className="order-modal-btn order-modal-btn-primary"
                onClick={handleOrder}
                disabled={loading}
              >
                {loading ? tCommon("loading") : t("order.actions.confirm", "Confirmer la commande")}
              </button>
            </>
          )}

          {step === "success" && (
            <button
              className="order-modal-btn order-modal-btn-primary"
              onClick={handleClose}
            >
              {tCommon("actions.close")}
            </button>
          )}
        </div>
      </div>

      <style>{`
        .order-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .order-modal {
          background: var(--color-bg-primary);
          border-radius: var(--radius-lg);
          width: 100%;
          max-width: 500px;
          max-height: 90vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        .order-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-4);
          border-bottom: 1px solid var(--color-border);
        }

        .order-modal-header h2 {
          margin: 0;
          font-size: var(--font-size-lg);
          font-weight: var(--font-weight-semibold);
        }

        .order-modal-close {
          background: none;
          border: none;
          font-size: var(--font-size-2xl);
          cursor: pointer;
          color: var(--color-text-secondary);
          line-height: 1;
        }

        .order-modal-close:hover {
          color: var(--color-text-primary);
        }

        .order-modal-body {
          padding: var(--space-4);
          overflow-y: auto;
          flex: 1;
        }

        .order-modal-error {
          background: var(--color-danger-100);
          color: var(--color-danger-700);
          padding: var(--space-3);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-4);
        }

        .order-modal-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .order-modal-field {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
        }

        .order-modal-field label {
          font-weight: var(--font-weight-medium);
          font-size: var(--font-size-sm);
        }

        .order-modal-input,
        .order-modal-select {
          padding: var(--space-2) var(--space-3);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: var(--font-size-md);
          background: var(--color-bg-primary);
        }

        .order-modal-input:focus,
        .order-modal-select:focus {
          outline: none;
          border-color: var(--color-primary-500);
          box-shadow: 0 0 0 2px var(--color-primary-100);
        }

        .order-modal-hint {
          font-size: var(--font-size-xs);
          color: var(--color-text-secondary);
        }

        .order-modal-summary h3 {
          margin: 0 0 var(--space-4) 0;
          font-size: var(--font-size-md);
        }

        .order-modal-summary-grid {
          display: grid;
          gap: var(--space-3);
        }

        .order-modal-summary-item {
          display: flex;
          justify-content: space-between;
          padding: var(--space-2) 0;
          border-bottom: 1px solid var(--color-border);
        }

        .order-modal-summary-price {
          font-weight: var(--font-weight-semibold);
          font-size: var(--font-size-lg);
          border-bottom: none;
          padding-top: var(--space-3);
        }

        .order-modal-summary-label {
          color: var(--color-text-secondary);
        }

        .order-modal-success {
          text-align: center;
          padding: var(--space-4);
        }

        .order-modal-success-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background: var(--color-success-100);
          color: var(--color-success-600);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--font-size-2xl);
          margin: 0 auto var(--space-4);
        }

        .order-modal-success h3 {
          margin: 0 0 var(--space-2) 0;
        }

        .order-modal-success p {
          color: var(--color-text-secondary);
          margin: 0;
        }

        .order-modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: var(--space-2);
          padding: var(--space-4);
          border-top: 1px solid var(--color-border);
        }

        .order-modal-btn {
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-md);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .order-modal-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .order-modal-btn-outline {
          background: transparent;
          border: 1px solid var(--color-border);
          color: var(--color-text-primary);
        }

        .order-modal-btn-outline:hover:not(:disabled) {
          background: var(--color-bg-tertiary);
        }

        .order-modal-btn-primary {
          background: var(--color-primary-500);
          border: none;
          color: white;
        }

        .order-modal-btn-primary:hover:not(:disabled) {
          background: var(--color-primary-600);
        }
      `}</style>
    </div>
  );
}

export { OrderLicenseModal };
