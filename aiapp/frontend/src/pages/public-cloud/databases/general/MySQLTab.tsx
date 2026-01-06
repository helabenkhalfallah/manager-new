// PUBLIC-CLOUD / DATABASES / MYSQL - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getMySQLInstances, deleteMySQLInstance, MySQLInstance } from "./MySQLTab.service";
import "./MySQLTab.css";

interface Props {
  projectId: string;
}

export function MySQLTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/databases");
  const [instances, setInstances] = useState<MySQLInstance[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getMySQLInstances(projectId).then(setInstances);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleDelete = async (id: string) => {
    if (confirm(t("mysql.confirmDelete", "Supprimer cette instance MySQL ?"))) {
      await deleteMySQLInstance(projectId, id);
      refresh();
    }
  };

  if (loading) return <div className="mysql-tab"><p>Chargement...</p></div>;

  return (
    <div className="mysql-tab">
      <div className="db-header">
        <h3>{t("mysql.title", "MySQL")}</h3>
        <button className="btn-create-db">{t("mysql.create", "Créer MySQL")}</button>
      </div>
      {instances.length === 0 ? (
        <p>{t("mysql.empty", "Aucune instance MySQL")}</p>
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
                <button className="btn-db-action">{t("mysql.details", "Détails")}</button>
                <button className="btn-db-action btn-db-delete" onClick={() => handleDelete(db.id)}>
                  {t("mysql.delete", "Supprimer")}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MySQLTab;
