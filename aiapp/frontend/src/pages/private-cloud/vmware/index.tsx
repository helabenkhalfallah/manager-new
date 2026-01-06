import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useTabs } from "../../../lib/useTabs";

// Service isolé pour le chargement initial
import { generalService } from "./general/GeneralTab.service";
import type { DedicatedCloud } from "./vmware.types";

// Imports des composants TSX
import GeneralTab from "./general/GeneralTab";
import HostsTab from "./general/HostsTab";
import DatastoresTab from "./general/DatastoresTab";
import UsersTab from "./general/UsersTab";
import SecurityTab from "./general/SecurityTab";
import LicenseTab from "./general/LicenseTab";
import OperationsTab from "./general/OperationsTab";
import TasksTab from "./general/TasksTab";

/* ============================================================
   STYLES INLINE - Page container (anciennement vmware.css)
   ============================================================ */
const pageStyles = `
.vmware-page { padding: var(--space-4); }
.vmware-page-header { margin-bottom: var(--space-4); }
.vmware-page-header h1 { font-size: var(--font-size-2xl); font-weight: var(--font-weight-semibold); color: var(--color-text-primary); margin: 0 0 var(--space-2) 0; }
.vmware-service-meta { display: flex; gap: var(--space-4); color: var(--color-text-secondary); font-size: var(--font-size-sm); align-items: center; flex-wrap: wrap; }
.vmware-meta-item { display: inline-flex; align-items: center; }
`;

export default function VmwarePage() {
  const { t } = useTranslation("private-cloud/vmware/index");
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get("id") || "";

  const [service, setService] = useState<DedicatedCloud | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const tabs = [
    { id: "general", label: t("tabs.general") },
    { id: "datacenters", label: t("tabs.datacenters") },
    { id: "hosts", label: t("tabs.hosts") },
    { id: "datastores", label: t("tabs.datastores") },
    { id: "users", label: t("tabs.users") },
    { id: "security", label: t("tabs.security") },
    { id: "license", label: t("tabs.license") },
    { id: "operations", label: t("tabs.operations") },
    { id: "tasks", label: t("tabs.tasks") },
  ];
  const { activeTab, TabButtons } = useTabs(tabs, "general");

  useEffect(() => { if (!serviceId) { setLoading(false); return; } loadService(); }, [serviceId]);

  const loadService = async () => {
    try { setLoading(true); setError(null); const data = await generalService.getService(serviceId); setService(data); }
    catch (err) { setError(err instanceof Error ? err.message : "Erreur"); }
    finally { setLoading(false); }
  };

  const getStateBadge = (state: string) => {
    const classes: Record<string, string> = { delivered: "badge-success", toDeliver: "badge-warning", disabled: "badge-error" };
    return <span className={`status-badge ${classes[state] || ""}`}>{t(`states.${state}`)}</span>;
  };

  if (!serviceId) return <div className="page-content"><style>{pageStyles}</style><div className="empty-state"><h2>{t("noService.title")}</h2><p>{t("noService.description")}</p></div></div>;
  if (loading) return <div className="page-content"><style>{pageStyles}</style><div className="loading-state">{t("loading")}</div></div>;
  if (error) return <div className="page-content"><style>{pageStyles}</style><div className="error-state"><p>{error}</p><button className="btn btn-primary" onClick={loadService}>{t("error.retry")}</button></div></div>;

  return (
    <div className="page-content vmware-page">
      <style>{pageStyles}</style>
      <header className="vmware-page-header">
        <h1>🖥️ {service?.description || service?.serviceName}</h1>
        {service && (
          <div className="vmware-service-meta">
            <span className="vmware-meta-item">Location: {service.location}</span>
            <span className="vmware-meta-item">Version: {service.version}</span>
            <span className="vmware-meta-item">Gamme: {service.commercialRange}</span>
            {getStateBadge(service.state)}
          </div>
        )}
      </header>
      <TabButtons />
      <div className="tab-content">
        {activeTab === "general" && <GeneralTab serviceId={serviceId} service={service} onRefresh={loadService} />}
        {/* activeTab === "datacenters" && <DatacentersTab serviceId={serviceId} /> - Tab absent */}
        {activeTab === "hosts" && <HostsTab serviceId={serviceId} />}
        {activeTab === "datastores" && <DatastoresTab serviceId={serviceId} />}
        {activeTab === "users" && <UsersTab serviceId={serviceId} />}
        {activeTab === "security" && <SecurityTab serviceId={serviceId} />}
        {activeTab === "license" && <LicenseTab serviceId={serviceId} />}
        {activeTab === "operations" && <OperationsTab serviceId={serviceId} />}
        {activeTab === "tasks" && <TasksTab serviceId={serviceId} />}
      </div>
    </div>
  );
}
