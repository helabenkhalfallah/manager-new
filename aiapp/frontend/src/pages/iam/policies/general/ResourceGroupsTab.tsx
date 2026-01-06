// IAM / POLICIES / GENERAL - ResourceGroupsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getResourceGroups, ResourceGroup } from "./ResourceGroupsTab.service";
import "./ResourceGroupsTab.css";

export function ResourceGroupsTab() {
  const { t } = useTranslation("iam/policies");
  const [groups, setGroups] = useState<ResourceGroup[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = async () => {
    setLoading(true);
    const data = await getResourceGroups();
    setGroups(data);
    setLoading(false);
  };

  return (
    <div className="resource-groups-tab">
      <div className="tab-header">
        <h3>{t("resourceGroups.title", "Groupes de ressources")}</h3>
        <button className="btn-create">{t("resourceGroups.create", "Créer un groupe")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : groups.length === 0 ? (
        <div className="empty-state">
          <p>{t("resourceGroups.noGroups", "Aucun groupe de ressources")}</p>
        </div>
      ) : (
        <div className="groups-table-container">
          <table className="groups-table">
            <thead>
              <tr>
                <th>{t("resourceGroups.name", "Nom")}</th>
                <th>{t("resourceGroups.owner", "Propriétaire")}</th>
                <th>{t("resourceGroups.resources", "Ressources")}</th>
                <th>{t("resourceGroups.createdAt", "Créé le")}</th>
                <th>{t("common.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <tr key={group.id}>
                  <td>
                    <div className="group-name-cell">
                      <span className="group-name">{group.name}</span>
                      {group.readOnly && <span className="readonly-badge">{t("common.readOnly", "Lecture seule")}</span>}
                    </div>
                  </td>
                  <td>{group.owner}</td>
                  <td><span className="resource-count">{group.resourceCount}</span></td>
                  <td>{new Date(group.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-sm">{t("common.edit", "Modifier")}</button>
                      {!group.readOnly && (
                        <button className="btn-sm btn-danger">{t("common.delete", "Supprimer")}</button>
                      )}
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

export default ResourceGroupsTab;
