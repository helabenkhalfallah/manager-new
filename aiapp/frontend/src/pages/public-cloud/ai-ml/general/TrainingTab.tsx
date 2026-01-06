// PUBLIC-CLOUD / AI-ML / TRAINING - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getTrainingJobs, cancelTrainingJob, deleteTrainingJob, TrainingJob } from "./TrainingTab.service";
import "./TrainingTab.css";

interface Props {
  projectId: string;
}

export function TrainingTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/ai-ml");
  const [jobs, setJobs] = useState<TrainingJob[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getTrainingJobs(projectId).then(setJobs);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleCancel = async (id: string) => { await cancelTrainingJob(projectId, id); refresh(); };
  const handleDelete = async (id: string) => {
    if (confirm(t("training.confirmDelete", "Supprimer ce job ?"))) {
      await deleteTrainingJob(projectId, id);
      refresh();
    }
  };

  if (loading) return <div className="training-tab"><p>Chargement...</p></div>;

  return (
    <div className="training-tab">
      <div className="training-header">
        <h3>{t("training.title", "Training Jobs")}</h3>
        <button className="btn-create-job">{t("training.create", "Lancer training")}</button>
      </div>
      {jobs.length === 0 ? (
        <p>{t("training.empty", "Aucun job de training")}</p>
      ) : (
        <div className="jobs-list">
          {jobs.map((job) => (
            <div key={job.id} className="job-item">
              <div className="job-header">
                <span className="job-name">{job.name}</span>
                <span className={"job-status " + job.status}>{job.status}</span>
              </div>
              <div className="job-info">
                <span>{job.framework}</span>
                <span>{job.flavor}</span>
                <span>{job.region}</span>
              </div>
              {job.duration && <div className="job-duration">Durée: {Math.round(job.duration / 60)}min</div>}
              <div className="job-actions">
                {(job.status === "QUEUED" || job.status === "RUNNING") && (
                  <button className="btn-job-action" onClick={() => handleCancel(job.id)}>{t("training.cancel", "Annuler")}</button>
                )}
                <button className="btn-job-action">{t("training.logs", "Logs")}</button>
                <button className="btn-job-action btn-job-delete" onClick={() => handleDelete(job.id)}>{t("training.delete", "Supprimer")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TrainingTab;
