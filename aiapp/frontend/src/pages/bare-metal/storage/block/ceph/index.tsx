// ============================================================
// CEPH - Storage Block Ceph OVHcloud
// ============================================================

import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useTabs } from "../../../../../lib/useTabs";
import GeneralTab from "./GeneralTab";
import HealthTab from "./HealthTab";
import PoolsTab from "./PoolsTab";
import IpsTab from "./IpsTab";
import UsersTab from "./UsersTab";
import SpaceTab from "./SpaceTab";
import TasksTab from "./TasksTab";

export default function CephPage() {
  const { t } = useTranslation("bare-metal/storage/ceph");
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get("id") || "";

  const tabs = [
    { id: "general", label: t("tabs.general", "Général") },
    { id: "health", label: t("tabs.health", "Santé") },
    { id: "pools", label: t("tabs.pools", "Pools") },
    { id: "ips", label: t("tabs.ips", "IPs") },
    { id: "users", label: t("tabs.users", "Utilisateurs") },
    { id: "space", label: t("tabs.space", "Espace") },
    { id: "tasks", label: t("tabs.tasks", "Tâches") },
  ];
  const { activeTab, TabButtons } = useTabs(tabs, "general");

  if (!serviceId) {
    return (
      <div className="page-content">
        <div className="empty-state">
          <h2>{t("noService.title", "Aucun cluster sélectionné")}</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content ceph-page">
      <header className="page-header">
        <h1>{t("title", "Ceph")}</h1>
      </header>
      <TabButtons />
      <div className="tab-content">
        {activeTab === "general" && <GeneralTab serviceId={serviceId} />}
        {activeTab === "health" && <HealthTab serviceId={serviceId} />}
        {activeTab === "pools" && <PoolsTab serviceId={serviceId} />}
        {activeTab === "ips" && <IpsTab serviceId={serviceId} />}
        {activeTab === "users" && <UsersTab serviceId={serviceId} />}
        {activeTab === "space" && <SpaceTab serviceId={serviceId} />}
        {activeTab === "tasks" && <TasksTab serviceId={serviceId} />}
      </div>
    </div>
  );
}
