// PUBLIC-CLOUD / AI-ML / NOTEBOOKS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getNotebooks, startNotebook, stopNotebook, deleteNotebook, Notebook } from "./NotebooksTab.service";
import "./NotebooksTab.css";

interface Props {
  projectId: string;
}

export function NotebooksTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/ai-ml");
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getNotebooks(projectId).then(setNotebooks);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleStart = async (id: string) => { await startNotebook(projectId, id); refresh(); };
  const handleStop = async (id: string) => { await stopNotebook(projectId, id); refresh(); };
  const handleDelete = async (id: string) => {
    if (confirm(t("notebooks.confirmDelete", "Supprimer ce notebook ?"))) {
      await deleteNotebook(projectId, id);
      refresh();
    }
  };

  if (loading) return <div className="notebooks-tab"><p>Chargement...</p></div>;

  return (
    <div className="notebooks-tab">
      <div className="notebooks-header">
        <h3>{t("notebooks.title", "AI Notebooks")}</h3>
        <button className="btn-create-notebook">{t("notebooks.create", "Créer notebook")}</button>
      </div>
      {notebooks.length === 0 ? (
        <p>{t("notebooks.empty", "Aucun notebook")}</p>
      ) : (
        <div className="notebooks-list">
          {notebooks.map((nb) => (
            <div key={nb.id} className="notebook-item">
              <div className="notebook-header">
                <span className="notebook-name">{nb.name}</span>
                <span className={"notebook-status " + nb.status}>{nb.status}</span>
              </div>
              <div className="notebook-info">
                <span>{nb.framework}</span>
                <span>{nb.flavor}</span>
                <span>{nb.region}</span>
              </div>
              {nb.url && <div className="notebook-url">{nb.url}</div>}
              <div className="notebook-actions">
                {nb.status === "STOPPED" && <button className="btn-nb-action" onClick={() => handleStart(nb.id)}>{t("notebooks.start", "Démarrer")}</button>}
                {nb.status === "RUNNING" && <button className="btn-nb-action" onClick={() => handleStop(nb.id)}>{t("notebooks.stop", "Arrêter")}</button>}
                <button className="btn-nb-action btn-nb-delete" onClick={() => handleDelete(nb.id)}>{t("notebooks.delete", "Supprimer")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotebooksTab;
