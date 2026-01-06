// IAM / SETTINGS / SERVICE-ACCOUNTS - PoliciesTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getServiceAccountPolicies, SAPolicy } from "./PoliciesTab.service";
import "./PoliciesTab.css";

interface Props {
  accountId?: string;
}

export function PoliciesTab({ accountId }: Props) {
  const { t } = useTranslation("iam/settings");
  const [policies, setPolicies] = useState<SAPolicy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (accountId) {
      loadPolicies();
    } else {
      setLoading(false);
    }
  }, [accountId]);

  const loadPolicies = async () => {
    setLoading(true);
    const data = await getServiceAccountPolicies(accountId || "");
    setPolicies(data);
    setLoading(false);
  };

  if (!accountId) {
    return (
      <div className="sa-policies-tab">
        <div className="empty-state">
          <p>{t("serviceAccounts.selectAccount", "Sélectionnez un compte de service")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sa-policies-tab">
      <div className="tab-header">
        <h3>{t("serviceAccounts.policies", "Policies associées")}</h3>
        <button className="btn-create">{t("serviceAccounts.attachPolicy", "Attacher une policy")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : policies.length === 0 ? (
        <div className="empty-state">
          <p>{t("serviceAccounts.noPolicies", "Aucune policy attachée")}</p>
        </div>
      ) : (
        <div className="policies-list">
          {policies.map((policy) => (
            <div key={policy.id} className="policy-card">
              <div className="policy-name">{policy.name}</div>
              <div className="policy-description">{policy.description || "-"}</div>
              <button className="btn-sm btn-danger">{t("common.detach", "Détacher")}</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PoliciesTab;
