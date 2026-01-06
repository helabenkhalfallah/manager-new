// PUBLIC-CLOUD / AI-ML / INFERENCE - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getInferenceEndpoints, deleteInferenceEndpoint, InferenceEndpoint } from "./InferenceTab.service";
import "./InferenceTab.css";

interface Props {
  projectId: string;
}

export function InferenceTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/ai-ml");
  const [endpoints, setEndpoints] = useState<InferenceEndpoint[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getInferenceEndpoints(projectId).then(setEndpoints);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleDelete = async (id: string) => {
    if (confirm(t("inference.confirmDelete", "Supprimer cet endpoint ?"))) {
      await deleteInferenceEndpoint(projectId, id);
      refresh();
    }
  };

  if (loading) return <div className="inference-tab"><p>Chargement...</p></div>;

  return (
    <div className="inference-tab">
      <div className="inference-header">
        <h3>{t("inference.title", "Inference Endpoints")}</h3>
        <button className="btn-deploy">{t("inference.deploy", "Déployer modèle")}</button>
      </div>
      {endpoints.length === 0 ? (
        <p>{t("inference.empty", "Aucun endpoint d'inférence")}</p>
      ) : (
        <div className="endpoints-list">
          {endpoints.map((ep) => (
            <div key={ep.id} className="endpoint-item">
              <div className="endpoint-header">
                <span className="endpoint-name">{ep.name}</span>
                <span className={"endpoint-status " + ep.status}>{ep.status}</span>
              </div>
              <div className="endpoint-info">
                <span>{ep.model}</span>
                <span>{ep.flavor}</span>
                <span>{ep.region}</span>
                <span>{ep.replicas} replicas</span>
              </div>
              {ep.url && <div className="endpoint-url">{ep.url}</div>}
              <div className="endpoint-actions">
                <button className="btn-ep-action">{t("inference.scale", "Scale")}</button>
                <button className="btn-ep-action">{t("inference.metrics", "Métriques")}</button>
                <button className="btn-ep-action btn-ep-delete" onClick={() => handleDelete(ep.id)}>{t("inference.delete", "Supprimer")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default InferenceTab;
