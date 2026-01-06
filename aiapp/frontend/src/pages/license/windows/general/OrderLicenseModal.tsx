// LICENCE / WINDOWS / GENERAL - OrderLicenseModal
// ============================================================
// WINDOWS ORDER LICENSE MODAL - Composant modal isole
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";

interface OrderLicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function OrderLicenseModal({ isOpen, onClose, onSuccess }: OrderLicenseModalProps) {
  const { t } = useTranslation("licence/windows");
  const { t: tCommon } = useTranslation("common");
  const [ip, setIp] = useState("");
  const [version, setVersion] = useState("windows_server_2022_datacenter");
  const [sqlVersion, setSqlVersion] = useState("none");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // API call would go here
      // await orderWindowsLicense({ ip, version, sqlVersion });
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
    <div className="windows-modal-overlay" onClick={handleOverlayClick}>
      <div className="windows-modal">
        <div className="windows-modal-header">
          <h2>{t("orderModal.title")}</h2>
          <button className="windows-modal-close" onClick={onClose} aria-label={tCommon("actions.close")}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="windows-modal-body">
            {error && <div className="windows-modal-error">{error}</div>}

            <div className="windows-modal-field">
              <label htmlFor="ip">{t("orderModal.fields.ip")}</label>
              <input
                type="text"
                id="ip"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                placeholder="192.168.1.1"
                required
              />
              <span className="windows-modal-hint">{t("orderModal.hints.ip")}</span>
            </div>

            <div className="windows-modal-field">
              <label htmlFor="version">{t("orderModal.fields.version")}</label>
              <select id="version" value={version} onChange={(e) => setVersion(e.target.value)}>
                <option value="windows_server_2022_datacenter">Windows Server 2022 Datacenter</option>
                <option value="windows_server_2022_standard">Windows Server 2022 Standard</option>
                <option value="windows_server_2019_datacenter">Windows Server 2019 Datacenter</option>
                <option value="windows_server_2019_standard">Windows Server 2019 Standard</option>
                <option value="windows_server_2016_datacenter">Windows Server 2016 Datacenter</option>
                <option value="windows_server_2016_standard">Windows Server 2016 Standard</option>
              </select>
            </div>

            <div className="windows-modal-field">
              <label htmlFor="sqlVersion">{t("orderModal.fields.sqlVersion")}</label>
              <select id="sqlVersion" value={sqlVersion} onChange={(e) => setSqlVersion(e.target.value)}>
                <option value="none">{t("orderModal.sqlVersions.none")}</option>
                <option value="sql_server_2019_standard">SQL Server 2019 Standard</option>
                <option value="sql_server_2019_enterprise">SQL Server 2019 Enterprise</option>
                <option value="sql_server_2017_standard">SQL Server 2017 Standard</option>
                <option value="sql_server_2017_enterprise">SQL Server 2017 Enterprise</option>
              </select>
              <span className="windows-modal-hint">{t("orderModal.hints.sqlVersion")}</span>
            </div>
          </div>

          <div className="windows-modal-footer">
            <button type="button" className="windows-modal-btn windows-modal-btn-secondary" onClick={onClose}>
              {tCommon("actions.cancel")}
            </button>
            <button type="submit" className="windows-modal-btn windows-modal-btn-primary" disabled={loading}>
              {loading ? tCommon("loading") : t("orderModal.submit")}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .windows-modal-overlay {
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

        .windows-modal {
          background: var(--color-bg-primary);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
          width: 100%;
          max-width: 480px;
          max-height: 90vh;
          overflow: hidden;
        }

        .windows-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--space-4);
          border-bottom: 1px solid var(--color-border);
        }

        .windows-modal-header h2 {
          margin: 0;
          font-size: var(--font-size-lg);
          font-weight: var(--font-weight-semibold);
        }

        .windows-modal-close {
          background: none;
          border: none;
          font-size: var(--font-size-2xl);
          cursor: pointer;
          color: var(--color-text-secondary);
          line-height: 1;
        }

        .windows-modal-close:hover {
          color: var(--color-text-primary);
        }

        .windows-modal-body {
          padding: var(--space-4);
        }

        .windows-modal-error {
          background: var(--color-danger-bg);
          color: var(--color-danger);
          padding: var(--space-3);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-4);
        }

        .windows-modal-field {
          margin-bottom: var(--space-4);
        }

        .windows-modal-field label {
          display: block;
          margin-bottom: var(--space-1);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          color: var(--color-text-primary);
        }

        .windows-modal-field input,
        .windows-modal-field select {
          width: 100%;
          padding: var(--space-2) var(--space-3);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: var(--font-size-md);
          background: var(--color-bg-primary);
          color: var(--color-text-primary);
        }

        .windows-modal-field input:focus,
        .windows-modal-field select:focus {
          outline: none;
          border-color: var(--color-primary-500);
          box-shadow: 0 0 0 3px var(--color-primary-100);
        }

        .windows-modal-hint {
          display: block;
          margin-top: var(--space-1);
          font-size: var(--font-size-xs);
          color: var(--color-text-secondary);
        }

        .windows-modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: var(--space-2);
          padding: var(--space-4);
          border-top: 1px solid var(--color-border);
        }

        .windows-modal-btn {
          padding: var(--space-2) var(--space-4);
          border-radius: var(--radius-md);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .windows-modal-btn-secondary {
          background: transparent;
          border: 1px solid var(--color-border);
          color: var(--color-text-primary);
        }

        .windows-modal-btn-secondary:hover {
          background: var(--color-bg-tertiary);
        }

        .windows-modal-btn-primary {
          background: var(--color-primary-500);
          border: 1px solid var(--color-primary-500);
          color: white;
        }

        .windows-modal-btn-primary:hover {
          background: var(--color-primary-600);
        }

        .windows-modal-btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}

export { OrderLicenseModal };
