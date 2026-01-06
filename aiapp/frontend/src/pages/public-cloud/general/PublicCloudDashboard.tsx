// ============================================================
// PUBLIC-CLOUD / GENERAL - Dashboard Hub Public Cloud
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getPublicCloudSummary, PublicCloudSummary } from "./PublicCloudDashboard.service";
import "./PublicCloudDashboard.css";

export function PublicCloudDashboard() {
  const { t } = useTranslation("public-cloud/general");
  const [summary, setSummary] = useState<PublicCloudSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublicCloudSummary()
      .then(setSummary)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="pci-dashboard">
        <div className="dashboard-loading">{t("loading", "Chargement...")}</div>
      </div>
    );
  }

  return (
    <div className="pci-dashboard">
      <header className="dashboard-header">
        <h1>{t("title", "Public Cloud")}</h1>
        <p className="dashboard-subtitle">
          {t("subtitle", "Infrastructure cloud flexible et évolutive")}
        </p>
      </header>

      <div className="dashboard-grid">
        {/* Projets */}
        <div className="dashboard-card">
          <div className="card-icon">📁</div>
          <div className="card-content">
            <h3>{t("cards.projects.title", "Projets")}</h3>
            <div className="card-count">{summary?.projectsCount ?? 0}</div>
            <p>{t("cards.projects.description", "Projets Public Cloud actifs")}</p>
          </div>
        </div>

        {/* Instances */}
        <div className="dashboard-card">
          <div className="card-icon">🖥️</div>
          <div className="card-content">
            <h3>{t("cards.instances.title", "Instances")}</h3>
            <div className="card-count">{summary?.instancesCount ?? 0}</div>
            <p>{t("cards.instances.description", "Machines virtuelles")}</p>
          </div>
        </div>

        {/* Block Storage */}
        <div className="dashboard-card">
          <div className="card-icon">💾</div>
          <div className="card-content">
            <h3>{t("cards.blockStorage.title", "Block Storage")}</h3>
            <div className="card-count">{summary?.volumesCount ?? 0}</div>
            <p>{t("cards.blockStorage.description", "Volumes de stockage")}</p>
          </div>
        </div>

        {/* Object Storage */}
        <div className="dashboard-card">
          <div className="card-icon">🗄️</div>
          <div className="card-content">
            <h3>{t("cards.objectStorage.title", "Object Storage")}</h3>
            <div className="card-count">{summary?.containersCount ?? 0}</div>
            <p>{t("cards.objectStorage.description", "Conteneurs S3")}</p>
          </div>
        </div>

        {/* Kubernetes */}
        <div className="dashboard-card">
          <div className="card-icon">☸️</div>
          <div className="card-content">
            <h3>{t("cards.kubernetes.title", "Kubernetes")}</h3>
            <div className="card-count">{summary?.kubernetesCount ?? 0}</div>
            <p>{t("cards.kubernetes.description", "Clusters Managed Kubernetes")}</p>
          </div>
        </div>

        {/* Databases */}
        <div className="dashboard-card">
          <div className="card-icon">🗃️</div>
          <div className="card-content">
            <h3>{t("cards.databases.title", "Databases")}</h3>
            <div className="card-count">{summary?.databasesCount ?? 0}</div>
            <p>{t("cards.databases.description", "Bases de données managées")}</p>
          </div>
        </div>

        {/* AI & ML */}
        <div className="dashboard-card">
          <div className="card-icon">🤖</div>
          <div className="card-content">
            <h3>{t("cards.ai.title", "AI & Machine Learning")}</h3>
            <div className="card-count">{summary?.aiJobsCount ?? 0}</div>
            <p>{t("cards.ai.description", "Notebooks et jobs AI")}</p>
          </div>
        </div>

        {/* Registry */}
        <div className="dashboard-card">
          <div className="card-icon">📦</div>
          <div className="card-content">
            <h3>{t("cards.registry.title", "Container Registry")}</h3>
            <div className="card-count">{summary?.registriesCount ?? 0}</div>
            <p>{t("cards.registry.description", "Registres d'images Docker")}</p>
          </div>
        </div>
      </div>

      <section className="dashboard-quicklinks">
        <h2>{t("quicklinks.title", "Accès rapides")}</h2>
        <div className="quicklinks-grid">
          <a href="/public-cloud/compute" className="quicklink">
            {t("quicklinks.compute", "Créer une instance")}
          </a>
          <a href="/public-cloud/storage" className="quicklink">
            {t("quicklinks.storage", "Gérer le stockage")}
          </a>
          <a href="/public-cloud/containers" className="quicklink">
            {t("quicklinks.containers", "Kubernetes")}
          </a>
          <a href="/public-cloud/databases" className="quicklink">
            {t("quicklinks.databases", "Databases")}
          </a>
        </div>
      </section>
    </div>
  );
}

export default PublicCloudDashboard;
