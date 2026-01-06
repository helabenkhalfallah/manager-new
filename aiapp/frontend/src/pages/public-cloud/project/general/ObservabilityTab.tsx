// PUBLIC-CLOUD / PROJET / OBSERVABILITE - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getMetricsConfig, getLogsConfig, getAlertRules, enableMetrics, MetricsConfig, LogsConfig, AlertRule } from "./ObservabilityTab.service";
import "./ObservabilityTab.css";

interface Props {
  projectId: string;
}

export function ObservabilityTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/project");
  const [metrics, setMetrics] = useState<MetricsConfig | null>(null);
  const [logs, setLogs] = useState<LogsConfig | null>(null);
  const [alerts, setAlerts] = useState<AlertRule[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    const [m, l, a] = await Promise.all([
      getMetricsConfig(projectId),
      getLogsConfig(projectId),
      getAlertRules(projectId),
    ]);
    setMetrics(m);
    setLogs(l);
    setAlerts(a);
  };

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleEnableMetrics = async () => {
    await enableMetrics(projectId);
    refresh();
  };

  if (loading) return <div className="observability-tab"><p>Chargement...</p></div>;

  return (
    <div className="observability-tab">
      <h3>{t("obs.title", "Observabilité")}</h3>
      <div className="obs-sections">
        <div className="obs-section">
          <h4>
            {t("obs.metrics", "Métriques")}
            <span className={"obs-status " + (metrics?.enabled ? "enabled" : "disabled")}>
              {metrics?.enabled ? "Activé" : "Désactivé"}
            </span>
          </h4>
          {metrics?.enabled ? (
            <div className="obs-config">
              <div className="obs-config-item">
                <span className="obs-config-label">Rétention</span>
                <span className="obs-config-value">{metrics.retentionDays} jours</span>
              </div>
              <div className="obs-config-item">
                <span className="obs-config-label">Endpoint</span>
                <span className="obs-config-value">{metrics.endpoint || "-"}</span>
              </div>
            </div>
          ) : (
            <button className="btn-enable" onClick={handleEnableMetrics}>
              {t("obs.enableMetrics", "Activer les métriques")}
            </button>
          )}
        </div>
        <div className="obs-section">
          <h4>
            {t("obs.logs", "Logs")}
            <span className={"obs-status " + (logs?.enabled ? "enabled" : "disabled")}>
              {logs?.enabled ? "Activé" : "Désactivé"}
            </span>
          </h4>
          {logs?.enabled && (
            <div className="obs-config">
              <div className="obs-config-item">
                <span className="obs-config-label">Rétention</span>
                <span className="obs-config-value">{logs.retentionDays} jours</span>
              </div>
            </div>
          )}
        </div>
        <div className="obs-section">
          <h4>{t("obs.alerts", "Alertes")}</h4>
          <div className="alerts-list">
            {alerts.length === 0 ? (
              <p>{t("obs.noAlerts", "Aucune alerte configurée")}</p>
            ) : (
              alerts.map((alert) => (
                <div key={alert.id} className="alert-item">
                  <span className="alert-name">{alert.name}</span>
                  <span className="alert-condition">{alert.metric} {alert.condition} {alert.threshold}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ObservabilityTab;
