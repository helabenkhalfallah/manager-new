// IAM / SETTINGS / SERVICE-ACCOUNTS - GeneralTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getServiceAccounts, SettingsServiceAccount } from "./GeneralTab.service";
import "./GeneralTab.css";

export function GeneralTab() {
  const { t } = useTranslation("iam/settings");
  const [accounts, setAccounts] = useState<SettingsServiceAccount[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    setLoading(true);
    const data = await getServiceAccounts();
    setAccounts(data);
    setLoading(false);
  };

  return (
    <div className="sa-general-tab">
      <div className="tab-header">
        <h3>{t("serviceAccounts.title", "Comptes de service")}</h3>
        <button className="btn-create">{t("serviceAccounts.create", "Créer un compte de service")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : accounts.length === 0 ? (
        <div className="empty-state">
          <p>{t("serviceAccounts.noAccounts", "Aucun compte de service")}</p>
        </div>
      ) : (
        <div className="accounts-table-container">
          <table className="accounts-table">
            <thead>
              <tr>
                <th>{t("serviceAccounts.name", "Nom")}</th>
                <th>{t("serviceAccounts.description", "Description")}</th>
                <th>{t("serviceAccounts.status", "Statut")}</th>
                <th>{t("common.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((account) => (
                <tr key={account.id}>
                  <td><span className="account-name">{account.name}</span></td>
                  <td>{account.description || "-"}</td>
                  <td>
                    <span className={`status-badge ${account.status}`}>
                      {account.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-sm">{t("common.manage", "Gérer")}</button>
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
