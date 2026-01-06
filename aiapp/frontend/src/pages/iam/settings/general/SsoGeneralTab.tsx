// IAM / SETTINGS / SSO - GeneralTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSsoProviders, SsoProvider } from "./GeneralTab.service";
import "./GeneralTab.css";

export function GeneralTab() {
  const { t } = useTranslation("iam/settings");
  const [providers, setProviders] = useState<SsoProvider[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProviders();
  }, []);

  const loadProviders = async () => {
    setLoading(true);
    const data = await getSsoProviders();
    setProviders(data);
    setLoading(false);
  };

  return (
    <div className="sso-general-tab">
      <div className="tab-header">
        <h3>{t("sso.title", "Fournisseurs SSO")}</h3>
        <button className="btn-create">{t("sso.addProvider", "Ajouter un fournisseur")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : providers.length === 0 ? (
        <div className="empty-state">
          <p>{t("sso.noProviders", "Aucun fournisseur SSO configuré")}</p>
        </div>
      ) : (
        <div className="providers-grid">
          {providers.map((provider) => (
            <div key={provider.id} className={`provider-card ${provider.enabled ? "enabled" : "disabled"}`}>
              <div className="provider-header">
                <span className="provider-name">{provider.name}</span>
                <span className={`provider-type ${provider.type}`}>{provider.type.toUpperCase()}</span>
              </div>
              <div className="provider-info">
                <span className="provider-issuer">{provider.issuer}</span>
              </div>
              <div className="provider-status">
                <span className={`status-badge ${provider.enabled ? "active" : "inactive"}`}>
                  {provider.enabled ? t("common.enabled", "Activé") : t("common.disabled", "Désactivé")}
                </span>
              </div>
              <div className="provider-actions">
                <button className="btn-sm">{t("common.configure", "Configurer")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GeneralTab;
