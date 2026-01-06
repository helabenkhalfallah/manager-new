// PUBLIC-CLOUD / DATABASES / KAFKA - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getKafkaInstances, deleteKafkaInstance, KafkaInstance } from "./KafkaTab.service";
import "./KafkaTab.css";

interface Props {
  projectId: string;
}

export function KafkaTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/databases");
  const [instances, setInstances] = useState<KafkaInstance[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getKafkaInstances(projectId).then(setInstances);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleDelete = async (id: string) => {
    if (confirm(t("kafka.confirmDelete", "Supprimer cette instance Kafka ?"))) {
      await deleteKafkaInstance(projectId, id);
      refresh();
    }
  };

  if (loading) return <div className="kafka-tab"><p>Chargement...</p></div>;

  return (
    <div className="kafka-tab">
      <div className="db-header">
        <h3>{t("kafka.title", "Kafka")}</h3>
        <button className="btn-create-db">{t("kafka.create", "Créer Kafka")}</button>
      </div>
      {instances.length === 0 ? (
        <p>{t("kafka.empty", "Aucune instance Kafka")}</p>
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
                <span>{db.nodes} brokers</span>
                <span>{db.storage.size} GB</span>
              </div>
              {db.endpoints.length > 0 && (
                <div className="db-endpoints">{db.endpoints[0].uri}</div>
              )}
              <div className="db-actions">
                <button className="btn-db-action">{t("kafka.details", "Détails")}</button>
                <button className="btn-db-action btn-db-delete" onClick={() => handleDelete(db.id)}>
                  {t("kafka.delete", "Supprimer")}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default KafkaTab;
