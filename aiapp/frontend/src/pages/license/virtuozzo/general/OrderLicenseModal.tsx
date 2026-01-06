// LICENCE / VIRTUOZZO / GENERAL - OrderLicenseModal
// ============================================================
// VIRTUOZZO ORDER LICENSE MODAL - Composant modal isole
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";

interface OrderLicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function OrderLicenseModal({ isOpen, onClose, onSuccess }: OrderLicenseModalProps) {
  const { t } = useTranslation("licence/virtuozzo");
  const { t: tCommon } = useTranslation("common");
  const [ip, setIp] = useState("");
  const [version, setVersion] = useState("virtuozzo_containers_4_for_linux");
  const [containerNumber, setContainerNumber] = useState("10");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // API call would go here
      // await orderVirtuozzoLicense({ ip, version, containerNumber: parseInt(containerNumber) });
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to order license");
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="virtuozzo-modal-overlay" onClick={handleOverlayClick}>
      <div className="virtuozzo-modal">
        <div className="virtuozzo-modal-header">
          <h2>{t("orderModal.title")}</h2>
          <button className="virtuozzo-modal-close" onClick={onClose} aria-label={tCommon("actions.close")}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="virtuozzo-modal-body">
            {error && <div className="virtuozzo-modal-error">{error}</div>}

            <div className="virtuozzo-modal-field">
              <label htmlFor="ip">{t("orderModal.fields.ip")}</label>
              <input
                type="text"
                id="ip"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                placeholder="192.168.1.1"
                required
              />
              <span className="virtuozzo-modal-hint">{t("orderModal.hints.ip")}</span>
            </div>

            <div className="virtuozzo-modal-field">
              <label htmlFor="version">{t("orderModal.fields.version")}</label>
              <select id="version" value={version} onChange={(e) => setVersion(e.target.value)}>
                <option value="virtuozzo_containers_4_for_linux">Virtuozzo Containers 4 for Linux</option>
                <option value="virtuozzo_containers_4_for_windows">Virtuozzo Containers 4 for Windows</option>
              </select>
            </div>

            <div className="virtuozzo-modal-field">
              <label htmlFor="containerNumber">{t("orderModal.fields.containerNumber")}</label>
              <select id="containerNumber" value={containerNumber} onChange={(e) => setContainerNumber(e.target.value)}>
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
                <option value="unlimited">Unlimited</option>
              </select>
            </div>
          </div>

          <div className="virtuozzo-modal-footer">
            <button type="button" className="virtuozzo-modal-btn virtuozzo-modal-btn-secondary" onClick={onClose}>
              {tCommon("actions.cancel")}
            </button>
            <button type="submit" className="virtuozzo-modal-btn virtuozzo-modal-btn-primary" disabled={loading}>
              {loading ? tCommon("loading") : t("orderModal.submit")}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .virtuozzo-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }

        .virtuozzo-modal {
          background: var(--color-bg-primary);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
          width: 100%;
          max-width: 480px;
          max-height: 90vh;
          overflow: hidden;
        }

        .virtuozzo-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-4);
          border-bottom: 1px solid var(--color-border);
        }

        .virtuozzo-modal-header h2 {
          margin: 0;
          font-size: var(--font-size-lg);
          font-weight: var(--font-weight-semibold);
        }

        .virtuozzo-modal-close {
          background: none;
          border: none;
          font-size: var(--font-size-2xl);
          cursor: pointer;
          color: var(--color-text-secondary);
          line-height: 1;
        }

        .virtuozzo-modal-close:hover {
          color: var(--color-text-primary);
        }

        .virtuozzo-modal-body {
          padding: var(--space-4);
        }

        .virtuozzo-modal-error {
          background: var(--color-danger-bg);
          color: var(--color-danger);
          padding: var(--space-3);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-4);
        }

        .virtuozzo-modal-field {
          margin-bottom: var(--space-4);
        }

        .virtuozzo-modal-field label {
          display: block;
          margin-bottom: var(--space-1);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          color: var(--color-text-primary);
        }

        .virtuozzo-modal-field input,
        .virtuozzo-modal-field select {
          width: 100%;
          padding: var(--space-2) var(--space-3);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: var(--font-size-md);
          background: var(--color-bg-primary);
          color: var(--color-text-primary);
        }

        .virtuozzo-modal-field input:focus,
        .virtuozzo-modal-field select:focus {
          outline: none;
          border-color: var(--color-primary-500);
          box-shadow: 0 0 0 3px var(--color-primary-100);
        }

        .virtuozzo-modal-hint {
          display: block;
          margin-top: var(--space-1);
          font-size: var(--font-size-xs);
          color: var(--color-text-secondary);
        }

        .virtuozzo-modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: var(--space-2);
          padding: var(--space-4);
          border-top: 1px solid var(--color-border);
        }

        .virtuozzo-modal-btn {
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-md);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .virtuozzo-modal-btn-secondary {
          background: transparent;
          border: 1px solid var(--color-border);
          color: var(--color-text-primary);
        }

        .virtuozzo-modal-btn-secondary:hover {
          background: var(--color-bg-tertiary);
        }

        .virtuozzo-modal-btn-primary {
          background: var(--color-primary-500);
          border: 1px solid var(--color-primary-500);
          color: white;
        }

        .virtuozzo-modal-btn-primary:hover {
          background: var(--color-primary-600);
        }

        .virtuozzo-modal-btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}

export { OrderLicenseModal };
