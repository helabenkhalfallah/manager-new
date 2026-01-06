// PUBLIC-CLOUD / DATABASES / POSTGRESQL - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getPostgreSQLInstances, deletePostgreSQLInstance, PostgreSQLInstance } from "./PostgreSQLTab.service";
import "./PostgreSQLTab.css";

interface Props {
  projectId: string;
}

export function PostgreSQLTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/databases");
  const [instances, setInstances] = useState<PostgreSQLInstance[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getPostgreSQLInstances(projectId).then(setInstances);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleDelete = async (id: string) => {
    if (confirm(t("postgresql.confirmDelete", "Supprimer cette instance PostgreSQL ?"))) {
      await deletePostgreSQLInstance(projectId, id);
      refresh();
    }
  };

  if (loading) return <div className="postgresql-tab"><p>Chargement...</p></div>;

  return (
    <div className="postgresql-tab">
      <div className="db-header">
        <h3>{t("postgresql.title", "PostgreSQL")}</h3>
        <button className="btn-create-db">{t("postgresql.create", "Créer PostgreSQL")}</button>
      </div>
      {instances.length === 0 ? (
        <p>{t("postgresql.empty", "Aucune instance PostgreSQL")}</p>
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
                <button className="btn-db-action">{t("postgresql.details", "Détails")}</button>
                <button className="btn-db-action btn-db-delete" onClick={() => handleDelete(db.id)}>
                  {t("postgresql.delete", "Supprimer")}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PostgreSQLTab;
