// IAM / OBSERVABILITY / AUDIT - AuditTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getAuditLogs, AuditLog } from "./AuditTab.service";
import "./AuditTab.css";

export function AuditTab() {
  const { t } = useTranslation("iam/observability");
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ action: "", status: "" });

  useEffect(() => {
    loadLogs();
  }, [filter]);

  const loadLogs = async () => {
    setLoading(true);
    const data = await getAuditLogs(filter);
    setLogs(data);
    setLoading(false);
  };

  return (
    <div className="audit-tab">
      <div className="audit-filters">
        <select value={filter.action} onChange={(e) => setFilter({ ...filter, action: e.target.value })}>
          <option value="">{t("audit.allActions", "Toutes les actions")}</option>
          <option value="create">{t("audit.create", "Création")}</option>
          <option value="update">{t("audit.update", "Modification")}</option>
          <option value="delete">{t("audit.delete", "Suppression")}</option>
        </select>
        <select value={filter.status} onChange={(e) => setFilter({ ...filter, status: e.target.value })}>
          <option value="">{t("audit.allStatus", "Tous les statuts")}</option>
          <option value="success">{t("audit.success", "Succès")}</option>
          <option value="failure">{t("audit.failure", "Échec")}</option>
        </select>
        <button className="btn-refresh" onClick={loadLogs}>{t("common.refresh", "Actualiser")}</button>
      </div>
      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : logs.length === 0 ? (
        <div className="empty-state">{t("audit.empty", "Aucun log d'audit")}</div>
      ) : (
        <table className="audit-table">
          <thead>
            <tr>
              <th>{t("audit.timestamp", "Date")}</th>
              <th>{t("audit.action", "Action")}</th>
              <th>{t("audit.actor", "Acteur")}</th>
              <th>{t("audit.resource", "Ressource")}</th>
              <th>{t("audit.status", "Statut")}</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td className="timestamp">{new Date(log.timestamp).toLocaleString()}</td>
                <td><span className={`action-badge ${log.action}`}>{log.action}</span></td>
                <td>{log.actor}</td>
                <td className="resource">{log.resource}</td>
                <td><span className={`status-badge ${log.status}`}>{log.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AuditTab;
