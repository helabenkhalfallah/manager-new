// LICENCE / PLESK / GENERAL - ExtensionsTab
// ============================================================
// PLESK EXTENSIONS TAB - Composant STRICTEMENT isole
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { PleskExtension } from "../../plesk.types";
import { getExtensions, enableExtension, disableExtension } from "./ExtensionsTab.service";
import "./ExtensionsTab.css";

interface ExtensionsTabProps {
  licenseId: string;
}

export default function ExtensionsTab({ licenseId }: ExtensionsTabProps) {
  const { t } = useTranslation("licence/plesk");
  const { t: tCommon } = useTranslation("common");

  const [extensions, setExtensions] = useState<PleskExtension[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const loadExtensions = async () => {
    setLoading(true);
    try {
      const data = await getExtensions(licenseId);
      setExtensions(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExtensions();
  }, [licenseId]);

  const handleToggleExtension = async (ext: PleskExtension) => {
    setActionLoading(ext.label);
    try {
      if (ext.status === "enabled") {
        await disableExtension(licenseId, ext.label);
      } else {
        await enableExtension(licenseId, ext.label);
      }
      await loadExtensions();
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return <div className="extensions-tab-loading-state">{tCommon("loading")}</div>;
  }

  return (
    <div className="extensions-tab">
      <div className="extensions-tab-toolbar">
        <h2>{t("extensions.title")}</h2>
        <button className="extensions-tab-btn extensions-tab-btn-outline" onClick={loadExtensions}>
          {tCommon("actions.refresh")}
        </button>
      </div>

      {extensions.length === 0 ? (
        <div className="extensions-tab-empty-state">{t("extensions.empty")}</div>
      ) : (
        <div className="extensions-tab-grid">
          {extensions.map((ext) => (
            <div key={ext.label} className="extensions-tab-card">
              <div className="extensions-tab-card-header">
                <span className="extensions-tab-card-title">{ext.label}</span>
                <span className={`extensions-tab-status-badge extensions-tab-status-${ext.status}`}>
                  {t(`extensions.status.${ext.status}`)}
                </span>
              </div>
              <div className="extensions-tab-card-body">
                <div className="extensions-tab-info-item">
                  <span className="extensions-tab-info-label">{t("extensions.fields.version")}</span>
                  <span className="extensions-tab-info-value">{ext.version}</span>
                </div>
                {ext.releaseDate && (
                  <div className="extensions-tab-info-item">
                    <span className="extensions-tab-info-label">{t("extensions.fields.releaseDate")}</span>
                    <span className="extensions-tab-info-value">
                      {new Date(ext.releaseDate).toLocaleDateString("fr-FR")}
                    </span>
                  </div>
                )}
              </div>
              <div className="extensions-tab-card-actions">
                <button
                  className={`extensions-tab-btn ${ext.status === "enabled" ? "extensions-tab-btn-danger" : "extensions-tab-btn-primary"}`}
                  onClick={() => handleToggleExtension(ext)}
                  disabled={actionLoading === ext.label || ext.status === "pending"}
                >
                  {actionLoading === ext.label
                    ? tCommon("loading")
                    : ext.status === "enabled"
                      ? t("extensions.actions.disable")
                      : t("extensions.actions.enable")}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
