// IAM / SETTINGS / SSO - SamlTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSamlConfig, SamlConfig } from "./SamlTab.service";
import "./SamlTab.css";

interface Props {
  providerId?: string;
}

export function SamlTab({ providerId }: Props) {
  const { t } = useTranslation("iam/settings");
  const [config, setConfig] = useState<SamlConfig | null>(null);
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
    const data = await getSamlConfig(providerId || "");
    setConfig(data);
    setLoading(false);
  };

  if (!providerId) {
    return (
      <div className="sso-saml-tab">
        <div className="empty-state">
          <p>{t("sso.selectProvider", "Sélectionnez un fournisseur SAML")}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="loading-state">{t("common.loading", "Chargement...")}</div>;
  }

  return (
    <div className="sso-saml-tab">
      <div className="tab-header">
        <h3>{t("sso.samlConfig", "Configuration SAML")}</h3>
      </div>

      {config ? (
        <div className="config-form">
          <div className="form-group">
            <label>{t("sso.entityId", "Entity ID")}</label>
            <input type="text" value={config.entityId} readOnly />
          </div>
          <div className="form-group">
            <label>{t("sso.ssoUrl", "SSO URL")}</label>
            <input type="text" value={config.ssoUrl} readOnly />
          </div>
          <div className="form-group">
            <label>{t("sso.certificate", "Certificat")}</label>
            <textarea value={config.certificate} readOnly rows={6} />
          </div>
          <div className="form-actions">
            <button className="btn-primary">{t("common.edit", "Modifier")}</button>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <p>{t("sso.noSamlConfig", "Configuration SAML non disponible")}</p>
        </div>
      )}
    </div>
  );
}

export default SamlTab;
