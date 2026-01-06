// IAM / OBSERVABILITY / AUDIT - SystemTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSystemLogs, SystemLog } from "./SystemTab.service";
import "./SystemTab.css";

export function SystemTab() {
  const { t } = useTranslation("iam/observability");
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [levelFilter, setLevelFilter] = useState("");

  useEffect(() => {
    loadLogs();
  }, [levelFilter]);

  const loadLogs = async () => {
    setLoading(true);
    const data = await getSystemLogs(levelFilter || undefined);
    setLogs(data);
    setLoading(false);
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case "info": return "ℹ️";
      case "warning": return "⚠️";
      case "error": return "❌";
      default: return "📋";
    }
  };

  return (
    <div className="system-tab">
      <div className="system-header">
        <h3>{t("system.title", "Logs système")}</h3>
        <div className="system-filters">
          <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)}>
            <option value="">{t("system.allLevels", "Tous les niveaux")}</option>
            <option value="info">Info</option>
            <option value="warning">Warning</option>
            <option value="error">Error</option>
          </select>
          <button className="btn-refresh" onClick={loadLogs}>{t("common.refresh", "Actualiser")}</button>
        </div>
      </div>
      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : logs.length === 0 ? (
        <div className="empty-state">{t("system.empty", "Aucun log système")}</div>
      ) : (
        <div className="logs-list">
          {logs.map((log) => (
            <div key={log.id} className={`log-entry ${log.level}`}>
              <span className="log-icon">{getLevelIcon(log.level)}</span>
              <div className="log-content">
                <div className="log-header">
                  <span className="log-service">{log.service}</span>
                  <span className="log-time">{new Date(log.timestamp).toLocaleString()}</span>
                </div>
                <div className="log-message">{log.message}</div>
              </div>
              <span className={`log-level ${log.level}`}>{log.level}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SystemTab;
