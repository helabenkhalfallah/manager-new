// ============================================================
// CONTAINERS - Public Cloud Container Services OVHcloud
// ============================================================

import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useTabs } from "../../../lib/useTabs";
import GeneralTab from "./general/GeneralTab";
import KubernetesTab from "./general/KubernetesTab";
import RegistryTab from "./general/RegistryTab";
import ServerlessTab from "./general/ServerlessTab";

export default function ContainersPage() {
  const { t } = useTranslation("public-cloud/containers");
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get("projectId") || "";

  const tabs = [
    { id: "general", label: t("tabs.general", "Général") },
    { id: "kubernetes", label: t("tabs.kubernetes", "Kubernetes") },
    { id: "registry", label: t("tabs.registry", "Private Registry") },
    { id: "serverless", label: t("tabs.serverless", "Serverless") },
  ];
  const { activeTab, TabButtons } = useTabs(tabs, "general");

  if (!projectId) {
    return (
      <div className="page-content">
        <div className="empty-state">
          <h2>{t("noProject.title", "Aucun projet sélectionné")}</h2>
          <p>{t("noProject.description", "Sélectionnez un projet pour voir les services containers")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content public-cloud-page">
      <header className="page-header">
        <h1>{t("title", "Containers & Orchestration")}</h1>
      </header>
      <TabButtons />
      <div className="tab-content">
        {activeTab === "general" && <GeneralTab projectId={projectId} />}
        {activeTab === "kubernetes" && <KubernetesTab projectId={projectId} />}
        {activeTab === "registry" && <RegistryTab projectId={projectId} />}
        {activeTab === "serverless" && <ServerlessTab projectId={projectId} />}
      </div>
    </div>
  );
}
