// LICENCE / DIRECTADMIN / GENERAL - SkinsTab
// ============================================================
// DIRECTADMIN SKINS TAB - Composant STRICTEMENT isole
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { DirectAdminSkin } from "../../directadmin.types";
import { getSkins, activateSkin } from "./SkinsTab.service";
import "./SkinsTab.css";

interface SkinsTabProps {
  licenseId: string;
}

export default function SkinsTab({ licenseId }: SkinsTabProps) {
  const { t } = useTranslation("licence/directadmin");
  const { t: tCommon } = useTranslation("common");

  const [skins, setSkins] = useState<DirectAdminSkin[]>([]);
  const [loading, setLoading] = useState(true);
  const [activating, setActivating] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadSkins = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSkins(licenseId);
      setSkins(data);
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkins();
  }, [licenseId]);

  const handleActivate = async (skinName: string) => {
    setActivating(skinName);
    setError(null);
    try {
      await activateSkin(licenseId, skinName);
      await loadSkins();
    } catch (err) {
      setError(String(err));
    } finally {
      setActivating(null);
    }
  };

  if (loading) {
    return <div className="skins-tab-loading-state">{tCommon("loading")}</div>;
  }

  return (
    <div className="skins-tab">
      <div className="skins-tab-toolbar">
        <h2>{t("skins.title")}</h2>
        <button
          className="skins-tab-btn skins-tab-btn-outline"
          onClick={loadSkins}
          disabled={loading}
        >
          {tCommon("actions.refresh")}
        </button>
      </div>

      {error && (
        <div className="skins-tab-error">
          {error}
        </div>
      )}

      {skins.length === 0 ? (
        <div className="skins-tab-empty-state">
          {t("skins.empty")}
        </div>
      ) : (
        <div className="skins-tab-grid">
          {skins.map((skin) => (
            <div
              key={skin.name}
              className={`skins-tab-card ${skin.isActive ? "skins-tab-card-active" : ""}`}
            >
              <div className="skins-tab-card-header">
                <h3 className="skins-tab-card-title">{skin.name}</h3>
                {skin.isActive && (
                  <span className="skins-tab-badge-active">
                    {t("skins.active")}
                  </span>
                )}
              </div>
              <p className="skins-tab-card-description">
                {skin.description || t("skins.noDescription")}
              </p>
              <div className="skins-tab-card-footer">
                {!skin.isActive && (
                  <button
                    className="skins-tab-btn skins-tab-btn-primary"
                    onClick={() => handleActivate(skin.name)}
                    disabled={activating !== null}
                  >
                    {activating === skin.name ? "..." : t("skins.activate")}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export { SkinsTab };
