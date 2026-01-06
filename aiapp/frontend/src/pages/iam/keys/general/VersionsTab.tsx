// IAM / KEYS / KMS - VersionsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getKeyVersions, KeyVersion } from "./VersionsTab.service";
import "./VersionsTab.css";

interface Props {
  keyId?: string;
}

export function VersionsTab({ keyId }: Props) {
  const { t } = useTranslation("iam/keys");
  const [versions, setVersions] = useState<KeyVersion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (keyId) {
      loadVersions();
    } else {
      setLoading(false);
    }
  }, [keyId]);

  const loadVersions = async () => {
    setLoading(true);
    const data = await getKeyVersions(keyId || "");
    setVersions(data);
    setLoading(false);
  };

  const getStateClass = (state: string) => {
    const classes: Record<string, string> = { active: "state-active", deactivated: "state-warning", destroyed: "state-error" };
    return classes[state] || "";
  };

  if (!keyId) {
    return (
      <div className="kms-versions-tab">
        <div className="empty-state">
          <p>{t("kms.selectKeyFirst", "Sélectionnez une clé pour voir ses versions")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="kms-versions-tab">
      <div className="versions-header">
        <h3>{t("kms.versions", "Versions de la clé")}</h3>
        <button className="btn-rotate">{t("kms.rotateKey", "Rotation de clé")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : versions.length === 0 ? (
        <div className="empty-state">
          <p>{t("kms.noVersions", "Aucune version")}</p>
        </div>
      ) : (
        <div className="versions-timeline">
          {versions.map((version, idx) => (
            <div key={version.id} className={`version-item ${idx === 0 ? "current" : ""}`}>
              <div className="version-marker">
                <span className="marker-dot"></span>
                {idx < versions.length - 1 && <span className="marker-line"></span>}
              </div>
              <div className="version-content">
                <div className="version-header">
                  <span className="version-id">Version {version.id.slice(-8)}</span>
                  <span className={`state-badge ${getStateClass(version.state)}`}>{version.state}</span>
                  {idx === 0 && <span className="current-badge">{t("kms.current", "Actuelle")}</span>}
                </div>
                <div className="version-date">{t("kms.createdAt", "Créée le")} {new Date(version.createdAt).toLocaleString()}</div>
              </div>
              <div className="version-actions">
                {version.state === "active" && idx !== 0 && (
                  <button className="btn-sm">{t("kms.activate", "Activer")}</button>
                )}
                {version.state === "active" && (
                  <button className="btn-sm btn-danger">{t("kms.deactivate", "Désactiver")}</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default VersionsTab;
