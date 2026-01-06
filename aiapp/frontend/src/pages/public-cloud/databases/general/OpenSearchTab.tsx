// PUBLIC-CLOUD / DATABASES / OPENSEARCH - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getOpenSearchInstances, deleteOpenSearchInstance, OpenSearchInstance } from "./OpenSearchTab.service";
import "./OpenSearchTab.css";

interface Props {
  projectId: string;
}

export function OpenSearchTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/databases");
  const [instances, setInstances] = useState<OpenSearchInstance[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getOpenSearchInstances(projectId).then(setInstances);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleDelete = async (id: string) => {
    if (confirm(t("opensearch.confirmDelete", "Supprimer cette instance OpenSearch ?"))) {
      await deleteOpenSearchInstance(projectId, id);
      refresh();
    }
  };

  if (loading) return <div className="opensearch-tab"><p>Chargement...</p></div>;

  return (
    <div className="opensearch-tab">
      <div className="db-header">
        <h3>{t("opensearch.title", "OpenSearch")}</h3>
        <button className="btn-create-db">{t("opensearch.create", "Créer OpenSearch")}</button>
      </div>
      {instances.length === 0 ? (
        <p>{t("opensearch.empty", "Aucune instance OpenSearch")}</p>
      ) : (
        <div className="db-list">
          {instances.map((db) => (
            <div key={db.id} className="db-item">
              <div className="db-item-header">
                <span className="db-name">{db.description}</span>
                <span className={"db-status " + db.status}>{db.status}</span>
              </div>
              <div className="db-info">
                <span>v{db.version}</span>
                <span>{db.plan}</span>
                <span>{db.region}</span>
                <span>{db.nodes} nodes</span>
                <span>{db.storage.size} GB</span>
              </div>
              {db.endpoints.length > 0 && (
                <div className="db-endpoints">{db.endpoints[0].uri}</div>
              )}
              <div className="db-actions">
                <button className="btn-db-action">{t("opensearch.details", "Détails")}</button>
                <button className="btn-db-action btn-db-delete" onClick={() => handleDelete(db.id)}>
                  {t("opensearch.delete", "Supprimer")}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OpenSearchTab;
