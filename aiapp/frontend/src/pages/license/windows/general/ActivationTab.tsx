// LICENCE / WINDOWS / GENERAL - ActivationTab
// ============================================================
// WINDOWS ACTIVATION TAB - Composant STRICTEMENT isole
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getWindowsProductKey, regenerateWindowsProductKey } from "./ActivationTab.service";
import "./ActivationTab.css";

interface ActivationTabProps {
  licenseId: string;
  onRefresh?: () => void;
}

interface ProductKeyInfo {
  productKey: string;
  expirationDate?: string;
  activationStatus: "activated" | "pending" | "expired" | "error";
}

export default function ActivationTab({ licenseId, onRefresh }: ActivationTabProps) {
  const { t } = useTranslation("licence/windows");
  const { t: tCommon } = useTranslation("common");
  const [productKey, setProductKey] = useState<ProductKeyInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);

  const loadProductKey = async () => {
    if (!licenseId) return;
    try {
      setLoading(true);
      setError(null);
      const data = await getWindowsProductKey(licenseId);
      setProductKey(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load product key");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProductKey();
  }, [licenseId]);

  const handleRefresh = () => {
    loadProductKey();
    onRefresh?.();
  };

  const handleRegenerate = async () => {
    if (!confirm(t("activation.confirmRegenerate"))) return;

    try {
      setRegenerating(true);
      setError(null);
      await regenerateWindowsProductKey(licenseId);
      await loadProductKey();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to regenerate product key");
    } finally {
      setRegenerating(false);
    }
  };

  const handleCopy = async () => {
    if (!productKey?.productKey) return;

    try {
      await navigator.clipboard.writeText(productKey.productKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy to clipboard", err);
    }
  };

  const maskProductKey = (key: string): string => {
    // Format: XXXXX-XXXXX-XXXXX-XXXXX-XXXXX
    const parts = key.split("-");
    if (parts.length === 5) {
      return `*****-*****-*****-*****-${parts[4]}`;
    }
    return key.substring(0, 5) + "*".repeat(key.length - 5);
  };

  if (loading) {
    return <div className="activation-tab-loading">{tCommon("loading")}</div>;
  }

  if (error) {
    return (
      <div className="activation-tab-error">
        <span>{error}</span>
        <button className="activation-tab-btn activation-tab-btn-outline" onClick={handleRefresh}>
          {tCommon("actions.retry")}
        </button>
      </div>
    );
  }

  return (
    <div className="activation-tab">
      <div className="activation-tab-toolbar">
        <h2>{t("activation.title")}</h2>
        <button className="activation-tab-btn activation-tab-btn-outline" onClick={handleRefresh}>
          {tCommon("actions.refresh")}
        </button>
      </div>

      <div className="activation-tab-card">
        <h3>{t("activation.productKey")}</h3>

        {productKey ? (
          <>
            <div className="activation-tab-key-container">
              <div className="activation-tab-key-display">
                <code className="activation-tab-key">
                  {showKey ? productKey.productKey : maskProductKey(productKey.productKey)}
                </code>
              </div>
              <div className="activation-tab-key-actions">
                <button
                  className="activation-tab-btn activation-tab-btn-icon"
                  onClick={() => setShowKey(!showKey)}
                  title={showKey ? t("activation.hideKey") : t("activation.showKey")}
                >
                  {showKey ? "Hide" : "Show"}
                </button>
                <button
                  className="activation-tab-btn activation-tab-btn-icon"
                  onClick={handleCopy}
                  title={t("activation.copyKey")}
                >
                  {copied ? t("activation.copied") : t("activation.copy")}
                </button>
              </div>
            </div>

            <div className="activation-tab-info-grid">
              <div className="activation-tab-info-item">
                <span className="activation-tab-label">{t("activation.fields.status")}</span>
                <span className={`activation-tab-status activation-tab-status-${productKey.activationStatus}`}>
                  {t(`activation.status.${productKey.activationStatus}`)}
                </span>
              </div>
              {productKey.expirationDate && (
                <div className="activation-tab-info-item">
                  <span className="activation-tab-label">{t("activation.fields.expiration")}</span>
                  <span className="activation-tab-value">
                    {new Date(productKey.expirationDate).toLocaleDateString("fr-FR")}
                  </span>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="activation-tab-no-key">
            <p>{t("activation.noKey")}</p>
          </div>
        )}
      </div>

      <div className="activation-tab-card">
        <h3>{t("activation.actions.title")}</h3>
        <div className="activation-tab-actions">
          <button
            className="activation-tab-btn activation-tab-btn-outline activation-tab-btn-warning"
            onClick={handleRegenerate}
            disabled={regenerating}
          >
            {regenerating ? tCommon("loading") : t("activation.actions.regenerate")}
          </button>
        </div>
        <p className="activation-tab-warning-text">{t("activation.actions.regenerateWarning")}</p>
      </div>

      <div className="activation-tab-card">
        <h3>{t("activation.instructions.title")}</h3>
        <ol className="activation-tab-instructions">
          <li>{t("activation.instructions.step1")}</li>
          <li>{t("activation.instructions.step2")}</li>
          <li>{t("activation.instructions.step3")}</li>
          <li>{t("activation.instructions.step4")}</li>
        </ol>
      </div>
    </div>
  );
}

export { ActivationTab };
