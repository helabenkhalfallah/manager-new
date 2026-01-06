// ============================================================
// QUANTUM - Public Cloud Quantum Computing OVHcloud
// Structure: General, Logs, Metrics, Settings
// ============================================================

import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useTabs } from "../../../lib/useTabs";
import GeneralTab from "./general/GeneralTab";
import LogsTab from "./general/LogsTab";
import MetricsTab from "./general/MetricsTab";
import SettingsTab from "./general/SettingsTab";

export default function QuantumPage() {
  const { t } = useTranslation("public-cloud/quantum");
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get("projectId") || "";

  const tabs = [
    { id: "general", label: t("tabs.general", "Général") },
    { id: "logs", label: t("tabs.logs", "Logs") },
    { id: "metrics", label: t("tabs.metrics", "Métriques") },
    { id: "settings", label: t("tabs.settings", "Paramètres") },
  ];
  const { activeTab, TabButtons } = useTabs(tabs, "general");

  if (!projectId) {
    return (
      <div className="page-content">
        <div className="empty-state">
          <h2>{t("noProject.title", "Aucun projet sélectionné")}</h2>
          <p>{t("noProject.description", "Sélectionnez un projet pour voir les services quantum")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content public-cloud-page">
      <header className="page-header">
        <h1>{t("title", "Quantum Computing")}</h1>
        <p className="page-description">{t("description", "Services de calcul quantique")}</p>
      </header>
      <TabButtons />
      <div className="tab-content">
        {activeTab === "general" && <GeneralTab projectId={projectId} />}
        {activeTab === "logs" && <LogsTab projectId={projectId} />}
        {activeTab === "metrics" && <MetricsTab projectId={projectId} />}
        {activeTab === "settings" && <SettingsTab projectId={projectId} />}
      </div>
    </div>
  );
}
