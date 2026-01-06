// IAM / POLICIES / GENERAL - MyPoliciesTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getMyPolicies, IamPolicy } from "./MyPoliciesTab.service";
import "./MyPoliciesTab.css";

export function MyPoliciesTab() {
  const { t } = useTranslation("iam/policies");
  const [policies, setPolicies] = useState<IamPolicy[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadPolicies();
  }, []);

  const loadPolicies = async () => {
    setLoading(true);
    const data = await getMyPolicies();
    setPolicies(data);
    setLoading(false);
  };

  const filteredPolicies = policies.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="my-policies-tab">
      <div className="tab-header">
        <h3>{t("myPolicies.title", "Mes policies")}</h3>
        <button className="btn-create">{t("myPolicies.create", "Créer une policy")}</button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder={t("common.search", "Rechercher...")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : filteredPolicies.length === 0 ? (
        <div className="empty-state">
          <p>{t("myPolicies.noPolicies", "Aucune policy personnalisée")}</p>
        </div>
      ) : (
        <div className="policies-table-container">
          <table className="policies-table">
            <thead>
              <tr>
                <th>{t("policies.name", "Nom")}</th>
                <th>{t("policies.description", "Description")}</th>
                <th>{t("policies.identities", "Identités")}</th>
                <th>{t("policies.permissions", "Permissions")}</th>
                <th>{t("common.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {filteredPolicies.map((policy) => (
                <tr key={policy.id}>
                  <td><span className="policy-name">{policy.name}</span></td>
                  <td><span className="policy-desc">{policy.description || "-"}</span></td>
                  <td><span className="count">{policy.identityCount}</span></td>
                  <td><span className="count">{policy.permissionCount}</span></td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-sm">{t("common.edit", "Modifier")}</button>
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

export default MyPoliciesTab;
