// LICENCE / SQLSERVER / GENERAL - OrderLicenseModal
// ============================================================
// Modal pour commander une nouvelle licence SQL Server
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPost } from "@/services/api";

interface OrderLicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface SqlServerVersion {
  version: string;
  label: string;
}

interface OrderPrice {
  value: number;
  currency: string;
  text: string;
}

const SQL_SERVER_VERSIONS: SqlServerVersion[] = [
  { version: "2019-standard", label: "SQL Server 2019 Standard" },
  { version: "2019-web", label: "SQL Server 2019 Web" },
  { version: "2022-standard", label: "SQL Server 2022 Standard" },
  { version: "2022-web", label: "SQL Server 2022 Web" },
];

export function OrderLicenseModal({ isOpen, onClose, onSuccess }: OrderLicenseModalProps) {
  const { t } = useTranslation("licence/sqlserver");
  const { t: tCommon } = useTranslation("common");

  const [ip, setIp] = useState("");
  const [version, setVersion] = useState(SQL_SERVER_VERSIONS[0].version);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<"form" | "confirm">("form");
  const [price, setPrice] = useState<OrderPrice | null>(null);

  if (!isOpen) return null;

  const validateIp = (ip: string): boolean => {
    const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipv4Regex.test(ip)) return false;
    const parts = ip.split(".").map(Number);
    return parts.every((p) => p >= 0 && p <= 255);
  };

  const handleGetPrice = async () => {
    if (!ip.trim()) {
      setError(t("order.errors.ipRequired"));
      return;
    }
    if (!validateIp(ip)) {
      setError(t("order.errors.ipInvalid"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Simuler l'appel API pour obtenir le prix
      // En prod: GET /order/license/sqlserver/new?ip={ip}&version={version}
      await new Promise((resolve) => setTimeout(resolve, 500));
      setPrice({
        value: 14.99,
        currency: "EUR",
        text: "14,99 EUR HT/mois",
      });
      setStep("confirm");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  };

  const handleOrder = async () => {
    setLoading(true);
    setError(null);

    try {
      // Appel API pour creer la commande
      // POST /order/license/sqlserver/new
      await ovhPost("/order/license/sqlserver/new", {
        ip,
        version,
      });
      onSuccess();
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la commande");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setIp("");
    setVersion(SQL_SERVER_VERSIONS[0].version);
    setStep("form");
    setPrice(null);
    setError(null);
    onClose();
  };

  const handleBack = () => {
    setStep("form");
    setPrice(null);
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{t("order.title")}</h2>
          <button className="modal-close" onClick={handleClose} aria-label="Fermer">
            &times;
          </button>
        </div>

        <div className="modal-body">
          {error && (
            <div className="order-modal-error">
              {error}
            </div>
          )}

          {step === "form" && (
            <>
              <div className="order-modal-field">
                <label htmlFor="order-ip">{t("order.fields.ip")}</label>
                <input
                  id="order-ip"
                  type="text"
                  value={ip}
                  onChange={(e) => setIp(e.target.value)}
                  placeholder="192.168.1.1"
                  className="order-modal-input"
                />
                <span className="order-modal-hint">{t("order.hints.ip")}</span>
              </div>

              <div className="order-modal-field">
                <label htmlFor="order-version">{t("order.fields.version")}</label>
                <select
                  id="order-version"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  className="order-modal-select"
                >
                  {SQL_SERVER_VERSIONS.map((v) => (
                    <option key={v.version} value={v.version}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          {step === "confirm" && price && (
            <div className="order-modal-confirm">
              <h3>{t("order.confirm.title")}</h3>
              <div className="order-modal-summary">
                <div className="order-modal-summary-row">
                  <span>{t("order.fields.ip")}:</span>
                  <span className="order-modal-mono">{ip}</span>
                </div>
                <div className="order-modal-summary-row">
                  <span>{t("order.fields.version")}:</span>
                  <span>{SQL_SERVER_VERSIONS.find((v) => v.version === version)?.label}</span>
                </div>
                <div className="order-modal-summary-row order-modal-price">
                  <span>{t("order.confirm.price")}:</span>
                  <span>{price.text}</span>
                </div>
              </div>
              <p className="order-modal-legal">{t("order.confirm.legal")}</p>
            </div>
          )}
        </div>

        <div className="modal-footer">
          {step === "form" ? (
            <>
              <button
                className="order-modal-btn order-modal-btn-secondary"
                onClick={handleClose}
              >
                {tCommon("actions.cancel")}
              </button>
              <button
                className="order-modal-btn order-modal-btn-primary"
                onClick={handleGetPrice}
                disabled={loading || !ip.trim()}
              >
                {loading ? tCommon("loading") : t("order.actions.getPrice")}
              </button>
            </>
          ) : (
            <>
              <button
                className="order-modal-btn order-modal-btn-secondary"
                onClick={handleBack}
                disabled={loading}
              >
                {tCommon("actions.back")}
              </button>
              <button
                className="order-modal-btn order-modal-btn-primary"
                onClick={handleOrder}
                disabled={loading}
              >
                {loading ? tCommon("loading") : t("order.actions.confirm")}
              </button>
            </>
          )}
        </div>
      </div>

      <style>{`
        .order-modal-error {
          background: var(--color-danger-light);
          color: var(--color-danger);
          padding: var(--space-3);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-4);
          font-size: var(--font-size-sm);
        }
        .order-modal-field {
          margin-bottom: var(--space-4);
        }
        .order-modal-field label {
          display: block;
          margin-bottom: var(--space-1);
          font-weight: var(--font-weight-medium);
          color: var(--color-text-primary);
        }
        .order-modal-input,
        .order-modal-select {
          width: 100%;
          padding: var(--space-2) var(--space-3);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: var(--font-size-md);
          background: var(--color-bg-primary);
          color: var(--color-text-primary);
        }
        .order-modal-input:focus,
        .order-modal-select:focus {
          outline: none;
          border-color: var(--color-primary-500);
          box-shadow: 0 0 0 2px var(--color-primary-100);
        }
        .order-modal-hint {
          display: block;
          margin-top: var(--space-1);
          font-size: var(--font-size-xs);
          color: var(--color-text-secondary);
        }
        .order-modal-confirm h3 {
          margin: 0 0 var(--space-4) 0;
          font-size: var(--font-size-lg);
          color: var(--color-text-primary);
        }
        .order-modal-summary {
          background: var(--color-bg-secondary);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          padding: var(--space-3);
        }
        .order-modal-summary-row {
          display: flex;
          justify-content: space-between;
          padding: var(--space-2) 0;
          border-bottom: 1px solid var(--color-border);
        }
        .order-modal-summary-row:last-child {
          border-bottom: none;
        }
        .order-modal-price {
          font-weight: var(--font-weight-semibold);
          font-size: var(--font-size-lg);
          color: var(--color-primary-600);
        }
        .order-modal-mono {
          font-family: var(--font-mono);
        }
        .order-modal-legal {
          margin-top: var(--space-4);
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
        }
        .order-modal-btn {
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-md);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          cursor: pointer;
          transition: all 0.2s ease;
          border: 1px solid transparent;
        }
        .order-modal-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .order-modal-btn-primary {
          background: var(--color-primary-500);
          color: white;
          border-color: var(--color-primary-500);
        }
        .order-modal-btn-primary:hover:not(:disabled) {
          background: var(--color-primary-600);
        }
        .order-modal-btn-secondary {
          background: transparent;
          color: var(--color-text-primary);
          border-color: var(--color-border);
        }
        .order-modal-btn-secondary:hover:not(:disabled) {
          background: var(--color-bg-tertiary);
        }
      `}</style>
    </div>
  );
}

export default OrderLicenseModal;
