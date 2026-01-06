// IAM / POLICIES / GENERAL - OvhPoliciesTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getOvhPolicies, IamPolicy } from "./OvhPoliciesTab.service";
import "./OvhPoliciesTab.css";

export function OvhPoliciesTab() {
  const { t } = useTranslation("iam/policies");
  const [policies, setPolicies] = useState<IamPolicy[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadPolicies();
  }, []);

  const loadPolicies = async () => {
    setLoading(true);
    const data = await getOvhPolicies();
    setPolicies(data);
    setLoading(false);
  };

  const filteredPolicies = policies.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="ovh-policies-tab">
      <div className="tab-header">
        <h3>{t("ovhPolicies.title", "Policies OVHcloud")}</h3>
        <p className="tab-description">{t("ovhPolicies.description", "Policies prédéfinies par OVHcloud (lecture seule)")}</p>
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
          <p>{t("ovhPolicies.noPolicies", "Aucune policy OVHcloud trouvée")}</p>
        </div>
      ) : (
        <div className="policies-list">
          {filteredPolicies.map((policy) => (
            <div key={policy.id} className="policy-card">
              <div className="policy-header">
                <span className="policy-name">{policy.name}</span>
                <span className="readonly-badge">{t("common.readOnly", "Lecture seule")}</span>
              </div>
              <p className="policy-description">{policy.description || "-"}</p>
              <div className="policy-stats">
                <span>{t("policies.permissions", "Permissions")}: {policy.permissionCount}</span>
              </div>
              <div className="policy-actions">
                <button className="btn-sm">{t("common.view", "Voir détails")}</button>
                <button className="btn-sm">{t("policies.duplicate", "Dupliquer")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OvhPoliciesTab;
