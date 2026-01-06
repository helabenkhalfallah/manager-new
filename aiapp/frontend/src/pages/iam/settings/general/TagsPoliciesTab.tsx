// IAM / SETTINGS / TAGS - PoliciesTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getTagPolicies, TagPolicy } from "./PoliciesTab.service";
import "./PoliciesTab.css";

interface Props {
  tagKey?: string;
}

export function PoliciesTab({ tagKey }: Props) {
  const { t } = useTranslation("iam/settings");
  const [policies, setPolicies] = useState<TagPolicy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (tagKey) {
      loadPolicies();
    } else {
      setLoading(false);
    }
  }, [tagKey]);

  const loadPolicies = async () => {
    setLoading(true);
    const data = await getTagPolicies(tagKey || "");
    setPolicies(data);
    setLoading(false);
  };

  if (!tagKey) {
    return (
      <div className="tags-policies-tab">
        <div className="empty-state">
          <p>{t("tags.selectTag", "Sélectionnez un tag")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tags-policies-tab">
      <div className="tab-header">
        <h3>{t("tags.policiesUsingTag", "Policies utilisant ce tag")}</h3>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : policies.length === 0 ? (
        <div className="empty-state">
          <p>{t("tags.noPolicies", "Aucune policy n'utilise ce tag")}</p>
        </div>
      ) : (
        <div className="policies-list">
          {policies.map((policy) => (
            <div key={policy.id} className="policy-card">
              <div className="policy-name">{policy.name}</div>
              <div className="policy-description">{policy.description || "-"}</div>
              <button className="btn-sm">{t("common.view", "Voir")}</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PoliciesTab;
