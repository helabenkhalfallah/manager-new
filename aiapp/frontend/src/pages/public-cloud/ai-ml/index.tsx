// ============================================================
// AI-ML - OVHcloud AI/ML Services
// Structure: General, Notebooks, Training, Inference
// ============================================================

import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useTabs } from "../../../lib/useTabs";
import GeneralTab from "./general/GeneralTab";
import NotebooksTab from "./general/NotebooksTab";
import TrainingTab from "./general/TrainingTab";
import InferenceTab from "./general/InferenceTab";

export default function AiMlPage() {
  const { t } = useTranslation("public-cloud/ai-ml");
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get("projectId") || "";

  const tabs = [
    { id: "general", label: t("tabs.general", "Général") },
    { id: "notebooks", label: t("tabs.notebooks", "Notebooks") },
    { id: "training", label: t("tabs.training", "Training") },
    { id: "inference", label: t("tabs.inference", "Inference") },
  ];
  const { activeTab, TabButtons } = useTabs(tabs, "general");

  if (!projectId) {
    return (
      <div className="page-content">
        <div className="empty-state">
          <h2>{t("noProject.title", "Aucun projet sélectionné")}</h2>
          <p>{t("noProject.description", "Sélectionnez un projet pour voir les services AI/ML")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content public-cloud-page">
      <header className="page-header">
        <h1>{t("title", "AI & Machine Learning")}</h1>
        <p className="page-description">{t("description", "Services d'intelligence artificielle et machine learning")}</p>
      </header>
      <TabButtons />
      <div className="tab-content">
        {activeTab === "general" && <GeneralTab projectId={projectId} />}
        {activeTab === "notebooks" && <NotebooksTab projectId={projectId} />}
        {activeTab === "training" && <TrainingTab projectId={projectId} />}
        {activeTab === "inference" && <InferenceTab projectId={projectId} />}
      </div>
    </div>
  );
}
