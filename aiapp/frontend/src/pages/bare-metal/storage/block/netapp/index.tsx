// ============================================================
// NETAPP BLOCK - Storage Block NetApp OVHcloud
// ============================================================

import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useTabs } from "../../../../../lib/useTabs";
import GeneralTab from "./GeneralTab";
import VolumesTab from "./VolumesTab";
import SnapshotsTab from "./SnapshotsTab";
import AclTab from "./AclTab";
import PoliciesTab from "./PoliciesTab";

export default function BlockNetappPage() {
  const { t } = useTranslation("bare-metal/storage/block-netapp");
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get("id") || "";

  const tabs = [
    { id: "general", label: t("tabs.general", "Général") },
    { id: "volumes", label: t("tabs.volumes", "Volumes") },
    { id: "snapshots", label: t("tabs.snapshots", "Snapshots") },
    { id: "acl", label: t("tabs.acl", "ACL") },
    { id: "policies", label: t("tabs.policies", "Policies") },
  ];
  const { activeTab, TabButtons } = useTabs(tabs, "general");

  if (!serviceId) {
    return (
      <div className="page-content">
        <div className="empty-state">
          <h2>{t("noService.title", "Aucun service sélectionné")}</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content block-netapp-page">
      <header className="page-header">
        <h1>{t("title", "NetApp Block Storage")}</h1>
      </header>
      <TabButtons />
      <div className="tab-content">
        {activeTab === "general" && <GeneralTab serviceId={serviceId} />}
        {activeTab === "volumes" && <VolumesTab serviceId={serviceId} />}
        {activeTab === "snapshots" && <SnapshotsTab serviceId={serviceId} />}
        {activeTab === "acl" && <AclTab serviceId={serviceId} />}
        {activeTab === "policies" && <PoliciesTab serviceId={serviceId} />}
      </div>
    </div>
  );
}
