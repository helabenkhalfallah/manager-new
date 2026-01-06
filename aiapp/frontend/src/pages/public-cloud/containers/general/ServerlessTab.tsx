// PUBLIC-CLOUD / CONTAINERS / SERVERLESS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getServerlessFunctions, deleteFunction, ServerlessFunction } from "./ServerlessTab.service";
import "./ServerlessTab.css";

interface Props {
  projectId: string;
}

export function ServerlessTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/containers");
  const [functions, setFunctions] = useState<ServerlessFunction[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getServerlessFunctions(projectId).then(setFunctions);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleDelete = async (id: string) => {
    if (confirm(t("serverless.confirmDelete", "Supprimer cette fonction ?"))) {
      await deleteFunction(projectId, id);
      refresh();
    }
  };

  if (loading) return <div className="serverless-tab"><p>Chargement...</p></div>;

  return (
    <div className="serverless-tab">
      <div className="serverless-header">
        <h3>{t("serverless.title", "Serverless Functions")}</h3>
        <button className="btn-create-function">{t("serverless.create", "Créer fonction")}</button>
      </div>
      {functions.length === 0 ? (
        <p>{t("serverless.empty", "Aucune fonction serverless")}</p>
      ) : (
        <div className="functions-list">
          {functions.map((fn) => (
            <div key={fn.id} className="function-item">
              <div className="function-header">
                <span className="function-name">{fn.name}</span>
                <span className={"function-status " + fn.status}>{fn.status}</span>
              </div>
              <div className="function-info">
                <span>{fn.runtime}</span>
                <span>{fn.memory} MB</span>
                <span>{fn.region}</span>
              </div>
              <div className="function-url">{fn.url}</div>
              <div className="function-actions">
                <button className="btn-fn-action">{t("serverless.logs", "Logs")}</button>
                <button className="btn-fn-action">{t("serverless.metrics", "Métriques")}</button>
                <button className="btn-fn-action btn-fn-delete" onClick={() => handleDelete(fn.id)}>
                  {t("serverless.delete", "Supprimer")}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ServerlessTab;
