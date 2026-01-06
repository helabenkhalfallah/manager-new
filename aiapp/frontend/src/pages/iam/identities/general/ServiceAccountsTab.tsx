// IAM / IDENTITIES / GENERAL - ServiceAccountsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getServiceAccounts, ServiceAccount } from "./ServiceAccountsTab.service";
import "./ServiceAccountsTab.css";

export function ServiceAccountsTab() {
  const { t } = useTranslation("iam/identities");
  const [accounts, setAccounts] = useState<ServiceAccount[]>([]);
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
    <div className="service-accounts-tab">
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
                <th>{t("serviceAccounts.policies", "Policies")}</th>
                <th>{t("serviceAccounts.lastUsed", "Dernière utilisation")}</th>
                <th>{t("common.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((account) => (
                <tr key={account.id}>
                  <td><span className="account-name">{account.name}</span></td>
                  <td><span className="account-desc">{account.description || "-"}</span></td>
                  <td><span className="policy-count">{account.policyCount}</span></td>
                  <td>
                    <span className="last-used">
                      {account.lastUsed ? new Date(account.lastUsed).toLocaleString() : "-"}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-sm">{t("common.manage", "Gérer")}</button>
                      <button className="btn-sm btn-danger">{t("common.delete", "Supprimer")}</button>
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

export default ServiceAccountsTab;
