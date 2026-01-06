// ============================================================
// COMPUTE - Public Cloud Compute (Instances, SSH Keys, Quotas)
// NAV1: public-cloud | NAV2: compute
// NAV3: general | NAV4: General, Instances, SSHKeys, Quotas
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useTabs } from "../../../lib/useTabs";
import GeneralTab from "./general/GeneralTab";
import InstancesTab from "./general/InstancesTab";
import SSHKeysTab from "./general/SSHKeysTab";
import QuotasTab from "./general/QuotasTab";

export default function ComputePage() {
  const { t } = useTranslation("public-cloud/compute/index");
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get("projectId") || "";

  const tabs = [
    { id: "general", label: t("tabs.general", "Général") },
    { id: "instances", label: t("tabs.instances", "Instances") },
    { id: "sshkeys", label: t("tabs.sshkeys", "Clés SSH") },
    { id: "quotas", label: t("tabs.quotas", "Quotas") },
  ];
  const { activeTab, TabButtons } = useTabs(tabs, "general");

  if (!projectId) {
    return (
      <div className="page-content">
        <div className="empty-state">
          <h2>{t("noProject.title", "Sélectionnez un projet")}</h2>
          <p>{t("noProject.description", "Veuillez sélectionner un projet Public Cloud")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content public-cloud-page">
      <header className="page-header">
        <h1>{t("title", "Compute")}</h1>
        <p className="page-subtitle">{t("subtitle", "Instances, clés SSH et quotas")}</p>
      </header>
      <TabButtons />
      <div className="tab-content">
        {activeTab === "general" && <GeneralTab projectId={projectId} />}
        {activeTab === "instances" && <InstancesTab projectId={projectId} />}
        {activeTab === "sshkeys" && <SSHKeysTab projectId={projectId} />}
        {activeTab === "quotas" && <QuotasTab projectId={projectId} />}
      </div>
    </div>
  );
}
