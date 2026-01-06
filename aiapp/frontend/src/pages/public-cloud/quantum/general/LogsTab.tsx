// PUBLIC-CLOUD / QUANTUM / LOGS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getQuantumLogs, QuantumLog } from "./LogsTab.service";
import "./LogsTab.css";

interface Props {
  projectId: string;
}

export function LogsTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/quantum");
  const [logs, setLogs] = useState<QuantumLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [levelFilter, setLevelFilter] = useState<string>("all");

  useEffect(() => {
    const filters = levelFilter !== "all" ? { level: levelFilter } : undefined;
    getQuantumLogs(projectId, filters).then(setLogs).finally(() => setLoading(false));
  }, [projectId, levelFilter]);

  if (loading) return <div className="quantum-logs-tab"><p>Chargement...</p></div>;

  return (
    <div className="quantum-logs-tab">
      <h3>{t("logs.title", "Logs Quantum")}</h3>
      <div className="logs-filters">
        <select value={levelFilter} onChange={(e) => setLevelFilter(e.target.value)}>
          <option value="all">{t("logs.filterAll", "Tous les niveaux")}</option>
          <option value="info">Info</option>
          <option value="warning">Warning</option>
          <option value="error">Error</option>
        </select>
      </div>
      {logs.length === 0 ? (
        <p>{t("logs.empty", "Aucun log")}</p>
      ) : (
        <div className="logs-list">
          {logs.map((log, i) => (
            <div key={i} className="log-entry">
              <span className="log-time">{log.timestamp}</span>
              <span className={"log-level " + log.level}>{log.level}</span>
              <span className="log-message">{log.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LogsTab;
