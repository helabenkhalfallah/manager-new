// IAM / OBSERVABILITY / AUDIT - AccessTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getAccessLogs, AccessLog } from "./AccessTab.service";
import "./AccessTab.css";

export function AccessTab() {
  const { t } = useTranslation("iam/observability");
  const [logs, setLogs] = useState<AccessLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    const data = await getAccessLogs();
    setLogs(data);
    setLoading(false);
  };

  const getStatusClass = (status: number) => {
    if (status >= 200 && status < 300) return "success";
    if (status >= 400 && status < 500) return "warning";
    if (status >= 500) return "error";
    return "";
  };

  return (
    <div className="access-tab">
      <div className="access-header">
        <h3>{t("access.title", "Logs d'accès API")}</h3>
        <button className="btn-refresh" onClick={loadLogs}>{t("common.refresh", "Actualiser")}</button>
      </div>
      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : logs.length === 0 ? (
        <div className="empty-state">{t("access.empty", "Aucun log d'accès")}</div>
      ) : (
        <table className="access-table">
          <thead>
            <tr>
              <th>{t("access.timestamp", "Date")}</th>
              <th>{t("access.user", "Utilisateur")}</th>
              <th>{t("access.ip", "IP")}</th>
              <th>{t("access.method", "Méthode")}</th>
              <th>{t("access.path", "Chemin")}</th>
              <th>{t("access.status", "Statut")}</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td className="timestamp">{new Date(log.timestamp).toLocaleString()}</td>
                <td>{log.user}</td>
                <td className="ip">{log.ip}</td>
                <td><span className={`method-badge ${log.method.toLowerCase()}`}>{log.method}</span></td>
                <td className="path">{log.path}</td>
                <td><span className={`status-code ${getStatusClass(log.status)}`}>{log.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AccessTab;
