// PUBLIC-CLOUD / AI-ML / GENERAL - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getAIMLSummary, AIMLSummary } from "./GeneralTab.service";
import "./GeneralTab.css";

interface Props {
  projectId: string;
}

export function GeneralTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/ai-ml");
  const [summary, setSummary] = useState<AIMLSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAIMLSummary(projectId).then(setSummary).finally(() => setLoading(false));
  }, [projectId]);

  if (loading) return <div className="aiml-general-tab"><p>Chargement...</p></div>;
  if (!summary) return <div className="aiml-general-tab"><p>Erreur de chargement</p></div>;

  return (
    <div className="aiml-general-tab">
      <h3>{t("general.title", "Vue d'ensemble AI/ML")}</h3>
      <div className="aiml-summary">
        <div className="aiml-card">
          <h4>{t("general.notebooks", "Notebooks")}</h4>
          <div className="aiml-stats">
            <div className="aiml-stat">
              <span className="aiml-stat-value">{summary.notebooks.running}</span>
              <span className="aiml-stat-label">Running</span>
            </div>
            <div className="aiml-stat">
              <span className="aiml-stat-value">{summary.notebooks.stopped}</span>
              <span className="aiml-stat-label">Stopped</span>
            </div>
          </div>
        </div>
        <div className="aiml-card">
          <h4>{t("general.training", "Training Jobs")}</h4>
          <div className="aiml-stats">
            <div className="aiml-stat">
              <span className="aiml-stat-value">{summary.training.active}</span>
              <span className="aiml-stat-label">Active</span>
            </div>
            <div className="aiml-stat">
              <span className="aiml-stat-value">{summary.training.completed}</span>
              <span className="aiml-stat-label">Completed</span>
            </div>
          </div>
        </div>
        <div className="aiml-card">
          <h4>{t("general.inference", "Inference")}</h4>
          <div className="aiml-stats">
            <div className="aiml-stat">
              <span className="aiml-stat-value">{summary.inference.deployed}</span>
              <span className="aiml-stat-label">Deployed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GeneralTab;
