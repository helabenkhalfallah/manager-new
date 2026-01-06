// GENERAL / ACCOUNT / SECURITY / SESSIONS / HISTORY - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSessionHistory, SessionHistory } from "./SessionHistoryTab.service";
import "./SessionHistoryTab.css";

export function SessionHistoryTab() {
  const { t } = useTranslation("general/account");
  const [history, setHistory] = useState<SessionHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSessionHistory().then(setHistory).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="session-history-tab"><p>Chargement...</p></div>;

  return (
    <div className="session-history-tab">
      <h3>{t("sessions.history.title", "Historique des connexions")}</h3>
      {history.length === 0 ? (
        <p>{t("sessions.history.empty", "Aucun historique")}</p>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>{t("sessions.date", "Date")}</th>
              <th>{t("sessions.ip", "IP")}</th>
              <th>{t("sessions.action", "Action")}</th>
              <th>{t("sessions.status", "Statut")}</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h) => (
              <tr key={h.id}>
                <td>{h.date}</td>
                <td>{h.ip}</td>
                <td><span className={"action-badge " + h.action}>{h.action}</span></td>
                <td><span className={"status-icon " + (h.success ? "success" : "failed")}>{h.success ? "V" : "X"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default SessionHistoryTab;
