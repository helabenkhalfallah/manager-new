// ============================================================
// NETWORK - Public Cloud Network Services OVHcloud
// ============================================================

import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useTabs } from "../../../lib/useTabs";
import GeneralTab from "./general/GeneralTab";
import PrivateNetworksTab from "./general/PrivateNetworksTab";
import LoadBalancersTab from "./general/LoadBalancersTab";
import FloatingIPsTab from "./general/FloatingIPsTab";
import SecurityGroupsTab from "./general/SecurityGroupsTab";
import GatewaysTab from "./general/GatewaysTab";
import VRackTab from "./general/VRackTab";

export default function NetworkPage() {
  const { t } = useTranslation("public-cloud/network");
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get("projectId") || "";

  const tabs = [
    { id: "general", label: t("tabs.general", "Général") },
    { id: "private-networks", label: t("tabs.privateNetworks", "Réseaux privés") },
    { id: "load-balancers", label: t("tabs.loadBalancers", "Load Balancers") },
    { id: "floating-ips", label: t("tabs.floatingIPs", "Floating IPs") },
    { id: "security-groups", label: t("tabs.securityGroups", "Groupes de sécurité") },
    { id: "gateways", label: t("tabs.gateways", "Gateways") },
    { id: "vrack", label: t("tabs.vrack", "vRack") },
  ];
  const { activeTab, TabButtons } = useTabs(tabs, "general");

  if (!projectId) {
    return (
      <div className="page-content">
        <div className="empty-state">
          <h2>{t("noProject.title", "Aucun projet sélectionné")}</h2>
          <p>{t("noProject.description", "Sélectionnez un projet pour voir les services réseau")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content public-cloud-page">
      <header className="page-header">
        <h1>{t("title", "Réseau")}</h1>
      </header>
      <TabButtons />
      <div className="tab-content">
        {activeTab === "general" && <GeneralTab projectId={projectId} />}
        {activeTab === "private-networks" && <PrivateNetworksTab projectId={projectId} />}
        {activeTab === "load-balancers" && <LoadBalancersTab projectId={projectId} />}
        {activeTab === "floating-ips" && <FloatingIPsTab projectId={projectId} />}
        {activeTab === "security-groups" && <SecurityGroupsTab projectId={projectId} />}
        {activeTab === "gateways" && <GatewaysTab projectId={projectId} />}
        {activeTab === "vrack" && <VRackTab projectId={projectId} />}
      </div>
    </div>
  );
}
