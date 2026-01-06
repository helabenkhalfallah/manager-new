// ============================================================
// IAM / KEYS - KMS (okms) + HSM
// NAV3: kms, hsm
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { GeneralTab as KmsGeneralTab } from "./general/GeneralTab";
import { VersionsTab as KmsVersionsTab } from "./general/VersionsTab";
import { PermissionsTab as KmsPermissionsTab } from "./general/PermissionsTab";
import { GeneralTab as HsmGeneralTab } from "./general/GeneralTab";
import { PartitionsTab as HsmPartitionsTab } from "./general/PartitionsTab";
import { UsersTab as HsmUsersTab } from "./general/UsersTab";
import { ActivityTab as HsmActivityTab } from "./general/ActivityTab";
import "./styles.css";

type Nav3 = "kms" | "hsm";

const nav3Tabs: Record<Nav3, { id: string; labelKey: string }[]> = {
  kms: [
    { id: "general", labelKey: "tabs.general" },
    { id: "versions", labelKey: "tabs.versions" },
    { id: "permissions", labelKey: "tabs.permissions" },
  ],
  hsm: [
    { id: "general", labelKey: "tabs.general" },
    { id: "partitions", labelKey: "tabs.partitions" },
    { id: "users", labelKey: "tabs.users" },
    { id: "activity", labelKey: "tabs.activity" },
  ],
};

export default function KeysPage() {
  const { t } = useTranslation("iam/keys");
  const [searchParams] = useSearchParams();
  const [activeNav3, setActiveNav3] = useState<Nav3>("kms");
  const [activeTab, setActiveTab] = useState("general");
  const keyId = searchParams.get("id") || "";
  const hsmId = searchParams.get("hsmId") || "";

  const handleNav3Change = (nav3: Nav3) => {
    setActiveNav3(nav3);
    setActiveTab("general");
  };

  const renderContent = () => {
    if (activeNav3 === "kms") {
      switch (activeTab) {
        case "general": return <KmsGeneralTab keyId={keyId} />;
        case "versions": return <KmsVersionsTab keyId={keyId} />;
        case "permissions": return <KmsPermissionsTab keyId={keyId} />;
      }
    }
    if (activeNav3 === "hsm") {
      switch (activeTab) {
        case "general": return <HsmGeneralTab hsmId={hsmId} />;
        case "partitions": return <HsmPartitionsTab hsmId={hsmId} />;
        case "users": return <HsmUsersTab hsmId={hsmId} />;
        case "activity": return <HsmActivityTab hsmId={hsmId} />;
      }
    }
    return null;
  };

  return (
    <div className="keys-page split-layout">
      <aside className="left-panel">
        <div className="nav3-selector">
          <button className={activeNav3 === "kms" ? "active" : ""} onClick={() => handleNav3Change("kms")}>
            <span className="nav3-icon">🔐</span>
            <span className="nav3-label">{t("nav3.kms", "KMS Cloud")}</span>
          </button>
          <button className={activeNav3 === "hsm" ? "active" : ""} onClick={() => handleNav3Change("hsm")}>
            <span className="nav3-icon">🔒</span>
            <span className="nav3-label">{t("nav3.hsm", "HSM Dédié")}</span>
          </button>
        </div>
        <div className="nav3-description">
          {activeNav3 === "kms" && <p>{t("kms.description", "Gestion des clés de chiffrement cloud (OKMS)")}</p>}
          {activeNav3 === "hsm" && <p>{t("hsm.description", "Modules de sécurité matériel dédiés")}</p>}
        </div>
      </aside>
      <main className="right-panel">
        <header className="page-header">
          <h1>{activeNav3 === "kms" ? t("kms.title", "Key Management Service") : t("hsm.title", "Hardware Security Module")}</h1>
        </header>
        <div className="tabs-container">
          <div className="tabs-list">
            {nav3Tabs[activeNav3].map((tab) => (
              <button key={tab.id} className={`tab-btn ${activeTab === tab.id ? "active" : ""}`} onClick={() => setActiveTab(tab.id)}>{t(tab.labelKey, tab.id)}</button>
            ))}
          </div>
        </div>
        <div className="tab-content">{renderContent()}</div>
      </main>
    </div>
  );
}
