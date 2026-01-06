// ============================================================
// STORAGE - Public Cloud Storage (Block, Object, Archive, Snap, Bkp)
// NAV1: public-cloud | NAV2: storage
// NAV3: general | NAV4: General, Block, Object, Archive, Snap, Bkp
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useTabs } from "../../../lib/useTabs";
import GeneralTab from "./general/GeneralTab";
import BlockTab from "./general/BlockTab";
import ObjectTab from "./general/ObjectTab";
import ArchiveTab from "./general/ArchiveTab";
import SnapTab from "./general/SnapTab";
import BkpTab from "./general/BkpTab";

export default function StoragePage() {
  const { t } = useTranslation("public-cloud/storage/index");
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get("projectId") || "";

  const tabs = [
    { id: "general", label: t("tabs.general", "Général") },
    { id: "block", label: t("tabs.block", "Block Storage") },
    { id: "object", label: t("tabs.object", "Object Storage") },
    { id: "archive", label: t("tabs.archive", "Cold Archive") },
    { id: "snap", label: t("tabs.snap", "Snapshots") },
    { id: "bkp", label: t("tabs.bkp", "Backups") },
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
        <h1>{t("title", "Storage")}</h1>
        <p className="page-subtitle">{t("subtitle", "Volumes, containers et archives")}</p>
      </header>
      <TabButtons />
      <div className="tab-content">
        {activeTab === "general" && <GeneralTab projectId={projectId} />}
        {activeTab === "block" && <BlockTab projectId={projectId} />}
        {activeTab === "object" && <ObjectTab projectId={projectId} />}
        {activeTab === "archive" && <ArchiveTab projectId={projectId} />}
        {activeTab === "snap" && <SnapTab projectId={projectId} />}
        {activeTab === "bkp" && <BkpTab projectId={projectId} />}
      </div>
    </div>
  );
}
