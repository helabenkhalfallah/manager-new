// ============================================================
// NETWORK / VPN / LOGS - Tab Logs
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getLogs, VpnLog } from "./LogsTab.service";
import "./LogsTab.css";

interface LogsTabProps {
  serviceId: string;
}

export function LogsTab({ serviceId }: LogsTabProps) {
  const { t } = useTranslation("network/vpn/logs");
  const [logs, setLogs] = useState<VpnLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLogs(serviceId)
      .then(setLogs)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [serviceId]);

  if (loading) {
    return <div className="logs-loading">{t("loading", "Chargement...")}</div>;
  }

  return (
    <div className="vpn-logs-tab">
      <div className="logs-header">
        <h2>{t("title", "Logs VPN")}</h2>
        <button className="btn-secondary">{t("actions.refresh", "Actualiser")}</button>
      </div>

      {logs.length === 0 ? (
        <div className="logs-empty">{t("empty", "Aucun log disponible")}</div>
      ) : (
        <div className="logs-list">
          {logs.map((log, idx) => (
            <div key={idx} className={`log-entry log-${log.level}`}>
              <span className="log-time">{new Date(log.timestamp).toLocaleString()}</span>
              <span className={`log-level level-${log.level}`}>{log.level.toUpperCase()}</span>
              <span className="log-message">{log.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LogsTab;
