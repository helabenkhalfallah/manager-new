// IAM / SETTINGS / CONDITIONS - ConditionsPage
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getConditions, IamCondition } from "./ConditionsPage.service";
import "./ConditionsPage.css";

export function ConditionsPage() {
  const { t } = useTranslation("iam/settings");
  const [conditions, setConditions] = useState<IamCondition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConditions();
  }, []);

  const loadConditions = async () => {
    setLoading(true);
    const data = await getConditions();
    setConditions(data);
    setLoading(false);
  };

  return (
    <div className="conditions-page">
      <div className="page-header">
        <h3>{t("conditions.title", "Conditions")}</h3>
        <p className="page-description">{t("conditions.description", "Définissez des conditions pour affiner vos policies IAM")}</p>
        <button className="btn-create">{t("conditions.create", "Créer une condition")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : conditions.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h4>{t("conditions.noConditions", "Aucune condition définie")}</h4>
          <p>{t("conditions.emptyDescription", "Les conditions permettent de restreindre les policies à certains contextes (IP, heure, etc.)")}</p>
          <button className="btn-create">{t("conditions.create", "Créer une condition")}</button>
        </div>
      ) : (
        <div className="conditions-grid">
          {conditions.map((condition) => (
            <div key={condition.id} className="condition-card">
              <div className="condition-header">
                <span className="condition-name">{condition.name}</span>
                <span className={`condition-type ${condition.type}`}>{condition.type}</span>
              </div>
              <div className="condition-description">{condition.description || "-"}</div>
              <div className="condition-expression">
                <code>{condition.expression}</code>
              </div>
              <div className="condition-meta">
                <span>{t("conditions.usedIn", "Utilisée dans")} {condition.policyCount} policies</span>
              </div>
              <div className="condition-actions">
                <button className="btn-sm">{t("common.edit", "Modifier")}</button>
                <button className="btn-sm btn-danger">{t("common.delete", "Supprimer")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ConditionsPage;
