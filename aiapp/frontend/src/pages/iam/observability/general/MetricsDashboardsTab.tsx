// IAM / OBSERVABILITY / METRICS - DashboardsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getMetricsDashboards, MetricsDashboard } from "./MetricsDashboardsTab.service";
import "./MetricsDashboardsTab.css";

interface Props {
  serviceId?: string;
}

export function DashboardsTab({ serviceId }: Props) {
  const { t } = useTranslation("iam/observability");
  const [dashboards, setDashboards] = useState<MetricsDashboard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (serviceId) {
      loadDashboards();
    }
  }, [serviceId]);

  const loadDashboards = async () => {
    setLoading(true);
    const data = await getMetricsDashboards(serviceId || "");
    setDashboards(data);
    setLoading(false);
  };

  return (
    <div className="metrics-dashboards-tab">
      <div className="dashboards-header">
        <h3>{t("metrics.dashboards", "Tableaux de bord Grafana")}</h3>
        <button className="btn-create">{t("metrics.createDashboard", "Créer un dashboard")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : dashboards.length === 0 ? (
        <div className="empty-state">
          <p>{t("metrics.noDashboards", "Aucun tableau de bord")}</p>
          <button className="btn-primary">{t("metrics.openGrafana", "Ouvrir Grafana")}</button>
        </div>
      ) : (
        <div className="dashboards-grid">
          {dashboards.map((dashboard) => (
            <div key={dashboard.dashboardId} className="dashboard-card">
              <div className="dashboard-icon">📈</div>
              <div className="dashboard-content">
                <h4>{dashboard.title}</h4>
                <p>{dashboard.description || t("metrics.noDescription", "Aucune description")}</p>
                <span className="dashboard-panels">{dashboard.panels} panels</span>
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
