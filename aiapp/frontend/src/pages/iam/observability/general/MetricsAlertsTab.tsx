// IAM / OBSERVABILITY / METRICS - AlertsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getMetricsAlerts, toggleAlert, MetricsAlert } from "./MetricsAlertsTab.service";
import "./MetricsAlertsTab.css";

interface Props {
  serviceId?: string;
}

export function AlertsTab({ serviceId }: Props) {
  const { t } = useTranslation("iam/observability");
  const [alerts, setAlerts] = useState<MetricsAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (serviceId) {
      loadAlerts();
    }
  }, [serviceId]);

  const loadAlerts = async () => {
    setLoading(true);
    const data = await getMetricsAlerts(serviceId || "");
    setAlerts(data);
    setLoading(false);
  };

  const handleToggle = async (alertId: string, enabled: boolean) => {
    await toggleAlert(serviceId || "", alertId, enabled);
    setAlerts(alerts.map(a => a.alertId === alertId ? { ...a, enabled } : a));
  };

  return (
    <div className="metrics-alerts-tab">
      <div className="alerts-header">
        <h3>{t("metrics.alerts", "Alertes métriques")}</h3>
        <button className="btn-create">{t("metrics.createAlert", "Créer une alerte")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : alerts.length === 0 ? (
        <div className="empty-state">
          <p>{t("metrics.noAlerts", "Aucune alerte configurée")}</p>
        </div>
      ) : (
        <div className="alerts-list">
          {alerts.map((alert) => (
            <div key={alert.alertId} className={`alert-card ${alert.enabled ? "enabled" : "disabled"}`}>
              <div className="alert-status">
                <button
                  className={`toggle-btn ${alert.enabled ? "on" : "off"}`}
                  onClick={() => handleToggle(alert.alertId, !alert.enabled)}
                >
                  {alert.enabled ? "ON" : "OFF"}
                </button>
              </div>
              <div className="alert-content">
                <h4>{alert.name}</h4>
                <div className="alert-query">
                  <span className="label">{t("metrics.query", "Requête")}:</span>
                  <code>{alert.query}</code>
                </div>
                <div className="alert-threshold">
                  <span className="label">{t("metrics.threshold", "Seuil")}:</span>
                  <span>{alert.threshold}</span>
                </div>
              </div>
              <div className="alert-actions">
                <button className="btn-edit">{t("common.edit", "Modifier")}</button>
                <button className="btn-delete">{t("common.delete", "Supprimer")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AlertsTab;
