// IAM / SETTINGS / SSO - OidcTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getOidcConfig, OidcConfig } from "./OidcTab.service";
import "./OidcTab.css";

interface Props {
  providerId?: string;
}

export function OidcTab({ providerId }: Props) {
  const { t } = useTranslation("iam/settings");
  const [config, setConfig] = useState<OidcConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (providerId) {
      loadConfig();
    } else {
      setLoading(false);
    }
  }, [providerId]);

  const loadConfig = async () => {
    setLoading(true);
    const data = await getOidcConfig(providerId || "");
    setConfig(data);
    setLoading(false);
  };

  if (!providerId) {
    return (
      <div className="sso-oidc-tab">
        <div className="empty-state">
          <p>{t("sso.selectProvider", "Sélectionnez un fournisseur OIDC")}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="loading-state">{t("common.loading", "Chargement...")}</div>;
  }

  return (
    <div className="sso-oidc-tab">
      <div className="tab-header">
        <h3>{t("sso.oidcConfig", "Configuration OIDC")}</h3>
      </div>

      {config ? (
        <div className="config-form">
          <div className="form-group">
            <label>{t("sso.clientId", "Client ID")}</label>
            <input type="text" value={config.clientId} readOnly />
          </div>
          <div className="form-group">
            <label>{t("sso.issuerUrl", "Issuer URL")}</label>
            <input type="text" value={config.issuerUrl} readOnly />
          </div>
          <div className="form-group">
            <label>{t("sso.redirectUri", "Redirect URI")}</label>
            <input type="text" value={config.redirectUri} readOnly />
          </div>
          <div className="form-group">
            <label>{t("sso.scopes", "Scopes")}</label>
            <input type="text" value={config.scopes.join(", ")} readOnly />
          </div>
          <div className="form-actions">
            <button className="btn-primary">{t("common.edit", "Modifier")}</button>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <p>{t("sso.noOidcConfig", "Configuration OIDC non disponible")}</p>
        </div>
      )}
    </div>
  );
}

export default OidcTab;
