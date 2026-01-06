// IAM / SETTINGS / API-KEYS - GeneralTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getApiKeys, ApiKey } from "./GeneralTab.service";
import "./GeneralTab.css";

export function GeneralTab() {
  const { t } = useTranslation("iam/settings");
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadApiKeys();
  }, []);

  const loadApiKeys = async () => {
    setLoading(true);
    const data = await getApiKeys();
    setApiKeys(data);
    setLoading(false);
  };

  return (
    <div className="apikeys-general-tab">
      <div className="tab-header">
        <h3>{t("apiKeys.title", "Clés API")}</h3>
        <button className="btn-create">{t("apiKeys.create", "Créer une clé API")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : apiKeys.length === 0 ? (
        <div className="empty-state">
          <p>{t("apiKeys.noKeys", "Aucune clé API")}</p>
        </div>
      ) : (
        <div className="apikeys-table-container">
          <table className="apikeys-table">
            <thead>
              <tr>
                <th>{t("apiKeys.name", "Nom")}</th>
                <th>{t("apiKeys.applicationId", "Application ID")}</th>
                <th>{t("apiKeys.status", "Statut")}</th>
                <th>{t("apiKeys.expiration", "Expiration")}</th>
                <th>{t("common.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {apiKeys.map((key) => (
                <tr key={key.credentialId}>
                  <td><span className="key-name">{key.name || key.credentialId}</span></td>
                  <td><span className="app-id">{key.applicationId}</span></td>
                  <td>
                    <span className={`status-badge ${key.status}`}>
                      {key.status}
                    </span>
                  </td>
                  <td>{key.expiration ? new Date(key.expiration).toLocaleDateString() : t("common.never", "Jamais")}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-sm">{t("common.edit", "Modifier")}</button>
                      <button className="btn-sm btn-danger">{t("common.revoke", "Révoquer")}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default GeneralTab;
