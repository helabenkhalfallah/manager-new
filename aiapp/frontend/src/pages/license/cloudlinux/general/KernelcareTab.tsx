// LICENCE / CLOUDLINUX / GENERAL - KernelcareTab
// ============================================================
// CLOUDLINUX KERNELCARE TAB - Live patching feature (isolated)
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  getKernelcareStatus,
  enableKernelcare,
  disableKernelcare,
  getKernelcareKey,
  type KernelcareStatus,
} from "./KernelcareTab.service";
import "./KernelcareTab.css";

interface KernelcareTabProps {
  licenseId: string;
}

export default function KernelcareTab({ licenseId }: KernelcareTabProps) {
  const { t } = useTranslation("licence/cloudlinux");
  const { t: tCommon } = useTranslation("common");

  const [status, setStatus] = useState<KernelcareStatus | null>(null);
  const [kernelKey, setKernelKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showEnableModal, setShowEnableModal] = useState(false);
  const [showDisableModal, setShowDisableModal] = useState(false);

  const loadStatus = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getKernelcareStatus(licenseId);
      setStatus(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, [licenseId]);

  const handleGetKey = async () => {
    setActionLoading(true);
    setError(null);
    try {
      const key = await getKernelcareKey(licenseId);
      setKernelKey(key);
      setShowKeyModal(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setActionLoading(false);
    }
  };

  const handleEnable = async () => {
    setActionLoading(true);
    setError(null);
    try {
      await enableKernelcare(licenseId);
      setShowEnableModal(false);
      await loadStatus();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setActionLoading(false);
    }
  };

  const handleDisable = async () => {
    setActionLoading(true);
    setError(null);
    try {
      await disableKernelcare(licenseId);
      setShowDisableModal(false);
      await loadStatus();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setActionLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (loading) {
    return <div className="kernelcare-tab-loading-state">{tCommon("loading")}</div>;
  }

  return (
    <div className="kernelcare-tab">
      <div className="kernelcare-tab-toolbar">
        <h2>{t("kernelcare.title")}</h2>
        <button
          className="kernelcare-tab-btn kernelcare-tab-btn-outline"
          onClick={loadStatus}
        >
          {tCommon("actions.refresh")}
        </button>
      </div>

      {error && (
        <div className="kernelcare-tab-error">
          {error}
          <button onClick={() => setError(null)}>&times;</button>
        </div>
      )}

      <div className="kernelcare-tab-intro">
        <p>{t("kernelcare.description")}</p>
      </div>

      <div className="kernelcare-tab-status-card">
        <div className="kernelcare-tab-status-header">
          <h3>{t("kernelcare.status.title")}</h3>
          <span
            className={`kernelcare-tab-status-badge ${
              status?.enabled
                ? "kernelcare-tab-status-enabled"
                : "kernelcare-tab-status-disabled"
            }`}
          >
            {status?.enabled
              ? t("kernelcare.status.enabled")
              : t("kernelcare.status.disabled")}
          </span>
        </div>

        {status?.enabled && (
          <div className="kernelcare-tab-info-grid">
            <div className="kernelcare-tab-info-item">
              <span className="kernelcare-tab-info-label">
                {t("kernelcare.fields.version")}
              </span>
              <span className="kernelcare-tab-info-value">
                {status.version || "-"}
              </span>
            </div>
            <div className="kernelcare-tab-info-item">
              <span className="kernelcare-tab-info-label">
                {t("kernelcare.fields.lastUpdate")}
              </span>
              <span className="kernelcare-tab-info-value">
                {status.lastUpdate
                  ? new Date(status.lastUpdate).toLocaleString("fr-FR")
                  : "-"}
              </span>
            </div>
            <div className="kernelcare-tab-info-item">
              <span className="kernelcare-tab-info-label">
                {t("kernelcare.fields.patchLevel")}
              </span>
              <span className="kernelcare-tab-info-value">
                {status.patchLevel || "-"}
              </span>
            </div>
          </div>
        )}

        <div className="kernelcare-tab-actions">
          {status?.enabled ? (
            <>
              <button
                className="kernelcare-tab-btn kernelcare-tab-btn-outline"
                onClick={handleGetKey}
                disabled={actionLoading}
              >
                {t("kernelcare.actions.viewKey")}
              </button>
              <button
                className="kernelcare-tab-btn kernelcare-tab-btn-outline kernelcare-tab-btn-danger"
                onClick={() => setShowDisableModal(true)}
                disabled={actionLoading}
              >
                {t("kernelcare.actions.disable")}
              </button>
            </>
          ) : (
            <button
              className="kernelcare-tab-btn kernelcare-tab-btn-primary"
              onClick={() => setShowEnableModal(true)}
              disabled={actionLoading}
            >
              {t("kernelcare.actions.enable")}
            </button>
          )}
        </div>
      </div>

      <div className="kernelcare-tab-info-card">
        <h3>{t("kernelcare.features.title")}</h3>
        <ul className="kernelcare-tab-features-list">
          <li>{t("kernelcare.features.livePatching")}</li>
          <li>{t("kernelcare.features.noReboot")}</li>
          <li>{t("kernelcare.features.security")}</li>
          <li>{t("kernelcare.features.automatic")}</li>
        </ul>
      </div>

      {/* View Key Modal */}
      {showKeyModal && (
        <div className="kernelcare-tab-modal-overlay" onClick={() => setShowKeyModal(false)}>
          <div className="kernelcare-tab-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kernelcare-tab-modal-header">
              <h3>{t("kernelcare.modals.key.title")}</h3>
              <button
                className="kernelcare-tab-modal-close"
                onClick={() => setShowKeyModal(false)}
              >
                &times;
              </button>
            </div>
            <div className="kernelcare-tab-modal-body">
              <p>{t("kernelcare.modals.key.description")}</p>
              <div className="kernelcare-tab-key-display">
                <code>{kernelKey}</code>
                <button
                  className="kernelcare-tab-btn kernelcare-tab-btn-outline"
                  onClick={() => kernelKey && copyToClipboard(kernelKey)}
                >
                  {tCommon("actions.copy")}
                </button>
              </div>
              <div className="kernelcare-tab-key-instructions">
                <h4>{t("kernelcare.modals.key.instructions.title")}</h4>
                <pre>
                  {`# Installation
curl -s https://repo.cloudlinux.com/cloudlinux/kernelcare/kernelcare-latest.x86_64.rpm -o kernelcare.rpm
rpm -i kernelcare.rpm

# Registration
/usr/bin/kcarectl --register ${kernelKey || "YOUR_KEY"}`}
                </pre>
              </div>
            </div>
            <div className="kernelcare-tab-modal-footer">
              <button
                className="kernelcare-tab-btn kernelcare-tab-btn-outline"
                onClick={() => setShowKeyModal(false)}
              >
                {tCommon("actions.close")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enable Modal */}
      {showEnableModal && (
        <div className="kernelcare-tab-modal-overlay" onClick={() => setShowEnableModal(false)}>
          <div className="kernelcare-tab-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kernelcare-tab-modal-header">
              <h3>{t("kernelcare.modals.enable.title")}</h3>
              <button
                className="kernelcare-tab-modal-close"
                onClick={() => setShowEnableModal(false)}
              >
                &times;
              </button>
            </div>
            <div className="kernelcare-tab-modal-body">
              <p>{t("kernelcare.modals.enable.description")}</p>
              <p>{t("kernelcare.modals.enable.benefits")}</p>
            </div>
            <div className="kernelcare-tab-modal-footer">
              <button
                className="kernelcare-tab-btn kernelcare-tab-btn-outline"
                onClick={() => setShowEnableModal(false)}
                disabled={actionLoading}
              >
                {tCommon("actions.cancel")}
              </button>
              <button
                className="kernelcare-tab-btn kernelcare-tab-btn-primary"
                onClick={handleEnable}
                disabled={actionLoading}
              >
                {actionLoading ? tCommon("loading") : t("kernelcare.actions.enable")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Disable Modal */}
      {showDisableModal && (
        <div className="kernelcare-tab-modal-overlay" onClick={() => setShowDisableModal(false)}>
          <div className="kernelcare-tab-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kernelcare-tab-modal-header">
              <h3>{t("kernelcare.modals.disable.title")}</h3>
              <button
                className="kernelcare-tab-modal-close"
                onClick={() => setShowDisableModal(false)}
              >
                &times;
              </button>
            </div>
            <div className="kernelcare-tab-modal-body">
              <p className="kernelcare-tab-warning">
                {t("kernelcare.modals.disable.warning")}
              </p>
              <p>{t("kernelcare.modals.disable.description")}</p>
            </div>
            <div className="kernelcare-tab-modal-footer">
              <button
                className="kernelcare-tab-btn kernelcare-tab-btn-outline"
                onClick={() => setShowDisableModal(false)}
                disabled={actionLoading}
              >
                {tCommon("actions.cancel")}
              </button>
              <button
                className="kernelcare-tab-btn kernelcare-tab-btn-danger"
                onClick={handleDisable}
                disabled={actionLoading}
              >
                {actionLoading ? tCommon("loading") : t("kernelcare.actions.disable")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
