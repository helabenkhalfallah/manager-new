// ============================================================
// DATABASES - Public Cloud Databases OVHcloud
// Structure: General, MySQL, PostgreSQL, MongoDB, Redis, Kafka, OpenSearch
// ============================================================

import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useTabs } from "../../../lib/useTabs";
import GeneralTab from "./general/GeneralTab";
import MySQLTab from "./general/MySQLTab";
import PostgreSQLTab from "./general/PostgreSQLTab";
import MongoDBTab from "./general/MongoDBTab";
import RedisTab from "./general/RedisTab";
import KafkaTab from "./general/KafkaTab";
import OpenSearchTab from "./general/OpenSearchTab";

export default function DatabasesPage() {
  const { t } = useTranslation("public-cloud/databases");
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get("projectId") || "";

  const tabs = [
    { id: "general", label: t("tabs.general", "Général") },
    { id: "mysql", label: t("tabs.mysql", "MySQL") },
    { id: "postgresql", label: t("tabs.postgresql", "PostgreSQL") },
    { id: "mongodb", label: t("tabs.mongodb", "MongoDB") },
    { id: "redis", label: t("tabs.redis", "Redis") },
    { id: "kafka", label: t("tabs.kafka", "Kafka") },
    { id: "opensearch", label: t("tabs.opensearch", "OpenSearch") },
  ];
  const { activeTab, TabButtons } = useTabs(tabs, "general");

  if (!projectId) {
    return (
      <div className="page-content">
        <div className="empty-state">
          <h2>{t("noProject.title", "Aucun projet sélectionné")}</h2>
          <p>{t("noProject.description", "Sélectionnez un projet pour voir les bases de données")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content public-cloud-page">
      <header className="page-header">
        <h1>{t("title", "Bases de données")}</h1>
        <p className="page-description">{t("description", "Gérez vos bases de données managées")}</p>
      </header>
      <TabButtons />
      <div className="tab-content">
        {activeTab === "general" && <GeneralTab projectId={projectId} />}
        {activeTab === "mysql" && <MySQLTab projectId={projectId} />}
        {activeTab === "postgresql" && <PostgreSQLTab projectId={projectId} />}
        {activeTab === "mongodb" && <MongoDBTab projectId={projectId} />}
        {activeTab === "redis" && <RedisTab projectId={projectId} />}
        {activeTab === "kafka" && <KafkaTab projectId={projectId} />}
        {activeTab === "opensearch" && <OpenSearchTab projectId={projectId} />}
      </div>
    </div>
  );
}
