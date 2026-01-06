// PUBLIC-CLOUD / DATABASES / MONGODB - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getMongoDBInstances, deleteMongoDBInstance, MongoDBInstance } from "./MongoDBTab.service";
import "./MongoDBTab.css";

interface Props {
  projectId: string;
}

export function MongoDBTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/databases");
  const [instances, setInstances] = useState<MongoDBInstance[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getMongoDBInstances(projectId).then(setInstances);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleDelete = async (id: string) => {
    if (confirm(t("mongodb.confirmDelete", "Supprimer cette instance MongoDB ?"))) {
      await deleteMongoDBInstance(projectId, id);
      refresh();
    }
  };

  if (loading) return <div className="mongodb-tab"><p>Chargement...</p></div>;

  return (
    <div className="mongodb-tab">
      <div className="db-header">
        <h3>{t("mongodb.title", "MongoDB")}</h3>
        <button className="btn-create-db">{t("mongodb.create", "Créer MongoDB")}</button>
      </div>
      {instances.length === 0 ? (
        <p>{t("mongodb.empty", "Aucune instance MongoDB")}</p>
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
                <button className="btn-db-action">{t("mongodb.details", "Détails")}</button>
                <button className="btn-db-action btn-db-delete" onClick={() => handleDelete(db.id)}>
                  {t("mongodb.delete", "Supprimer")}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MongoDBTab;
