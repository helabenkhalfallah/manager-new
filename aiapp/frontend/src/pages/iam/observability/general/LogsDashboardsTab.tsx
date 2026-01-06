// IAM / OBSERVABILITY / LOGS - DashboardsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getLogsDashboards, LogDashboard } from "./LogsDashboardsTab.service";
import "./LogsDashboardsTab.css";

interface Props {
  serviceId?: string;
}

export function DashboardsTab({ serviceId }: Props) {
  const { t } = useTranslation("iam/observability");
  const [dashboards, setDashboards] = useState<LogDashboard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (serviceId) {
      loadDashboards();
    }
  }, [serviceId]);

  const loadDashboards = async () => {
    setLoading(true);
    const data = await getLogsDashboards(serviceId || "");
    setDashboards(data);
    setLoading(false);
  };

  return (
    <div className="logs-dashboards-tab">
      <div className="dashboards-header">
        <h3>{t("logs.dashboards", "Tableaux de bord")}</h3>
        <button className="btn-create">{t("logs.createDashboard", "Créer un dashboard")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : dashboards.length === 0 ? (
        <div className="empty-state">
          <p>{t("logs.noDashboards", "Aucun tableau de bord configuré")}</p>
          <button className="btn-primary">{t("logs.createFirst", "Créer votre premier dashboard")}</button>
        </div>
      ) : (
        <div className="dashboards-grid">
          {dashboards.map((dashboard) => (
            <div key={dashboard.dashboardId} className="dashboard-card">
              <div className="dashboard-icon">📊</div>
              <div className="dashboard-content">
                <h4>{dashboard.title}</h4>
                <p>{dashboard.description || t("logs.noDescription", "Aucune description")}</p>
                <span className="dashboard-date">{t("logs.createdAt", "Créé le")} {new Date(dashboard.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="dashboard-actions">
                <button className="btn-view">{t("common.view", "Voir")}</button>
                <button className="btn-edit">{t("common.edit", "Modifier")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DashboardsTab;
