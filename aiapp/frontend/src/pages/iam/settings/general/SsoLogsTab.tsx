// IAM / SETTINGS / SSO - LogsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSsoLogs, SsoLog } from "./LogsTab.service";
import "./LogsTab.css";

interface Props {
  providerId?: string;
}

export function LogsTab({ providerId }: Props) {
  const { t } = useTranslation("iam/settings");
  const [logs, setLogs] = useState<SsoLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (providerId) {
      loadLogs();
    } else {
      setLoading(false);
    }
  }, [providerId]);

  const loadLogs = async () => {
    setLoading(true);
    const data = await getSsoLogs(providerId || "");
    setLogs(data);
    setLoading(false);
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "success": return "status-success";
      case "failed": return "status-error";
      default: return "";
    }
  };

  if (!providerId) {
    return (
      <div className="sso-logs-tab">
        <div className="empty-state">
          <p>{t("sso.selectProvider", "Sélectionnez un fournisseur SSO")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sso-logs-tab">
      <div className="tab-header">
        <h3>{t("sso.logs", "Logs d'authentification")}</h3>
        <button className="btn-refresh" onClick={loadLogs}>{t("common.refresh", "Actualiser")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : logs.length === 0 ? (
        <div className="empty-state">
          <p>{t("sso.noLogs", "Aucun log d'authentification")}</p>
        </div>
      ) : (
        <div className="logs-list">
          {logs.map((log, index) => (
            <div key={index} className={`log-item ${getStatusClass(log.status)}`}>
              <div className="log-time">{new Date(log.timestamp).toLocaleString()}</div>
              <div className="log-content">
                <span className="log-action">{log.action}</span>
                <span className="log-user">{log.user || "-"}</span>
              </div>
              <div className={`log-status ${getStatusClass(log.status)}`}>{log.status}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LogsTab;
