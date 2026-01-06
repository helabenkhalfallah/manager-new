// PUBLIC-CLOUD / DATABASES / REDIS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getRedisInstances, deleteRedisInstance, RedisInstance } from "./RedisTab.service";
import "./RedisTab.css";

interface Props {
  projectId: string;
}

export function RedisTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/databases");
  const [instances, setInstances] = useState<RedisInstance[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getRedisInstances(projectId).then(setInstances);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleDelete = async (id: string) => {
    if (confirm(t("redis.confirmDelete", "Supprimer cette instance Redis ?"))) {
      await deleteRedisInstance(projectId, id);
      refresh();
    }
  };

  if (loading) return <div className="redis-tab"><p>Chargement...</p></div>;

  return (
    <div className="redis-tab">
      <div className="db-header">
        <h3>{t("redis.title", "Redis")}</h3>
        <button className="btn-create-db">{t("redis.create", "Créer Redis")}</button>
      </div>
      {instances.length === 0 ? (
        <p>{t("redis.empty", "Aucune instance Redis")}</p>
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
              </div>
              {db.endpoints.length > 0 && (
                <div className="db-endpoints">{db.endpoints[0].uri}</div>
              )}
              <div className="db-actions">
                <button className="btn-db-action">{t("redis.details", "Détails")}</button>
                <button className="btn-db-action btn-db-delete" onClick={() => handleDelete(db.id)}>
                  {t("redis.delete", "Supprimer")}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RedisTab;
