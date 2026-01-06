// IAM / OBSERVABILITY / LOGS - AlertsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getLogsAlerts, toggleAlert, LogAlert } from "./LogsAlertsTab.service";
import "./LogsAlertsTab.css";

interface Props {
  serviceId?: string;
}

export function AlertsTab({ serviceId }: Props) {
  const { t } = useTranslation("iam/observability");
  const [alerts, setAlerts] = useState<LogAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (serviceId) {
      loadAlerts();
    }
  }, [serviceId]);

  const loadAlerts = async () => {
    setLoading(true);
    const data = await getLogsAlerts(serviceId || "");
    setAlerts(data);
    setLoading(false);
  };

  const handleToggle = async (alertId: string, enabled: boolean) => {
    await toggleAlert(serviceId || "", alertId, enabled);
    setAlerts(alerts.map(a => a.alertId === alertId ? { ...a, enabled } : a));
  };

  return (
    <div className="logs-alerts-tab">
      <div className="alerts-header">
        <h3>{t("logs.alerts", "Alertes")}</h3>
        <button className="btn-create">{t("logs.createAlert", "Créer une alerte")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : alerts.length === 0 ? (
        <div className="empty-state">
          <p>{t("logs.noAlerts", "Aucune alerte configurée")}</p>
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
                <h4>{alert.title}</h4>
                <div className="alert-condition">
                  <span className="label">{t("logs.condition", "Condition")}:</span>
                  <code>{alert.condition}</code>
                </div>
                <div className="alert-threshold">
                  <span className="label">{t("logs.threshold", "Seuil")}:</span>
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
