// GENERAL / ACCOUNT / SECURITY / SESSIONS / ACTIVE - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getActiveSessions, revokeSession, revokeAllSessions, ActiveSession } from "./ActiveSessionsTab.service";
import "./ActiveSessionsTab.css";

export function ActiveSessionsTab() {
  const { t } = useTranslation("general/account");
  const [sessions, setSessions] = useState<ActiveSession[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getActiveSessions().then(setSessions);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, []);

  const handleRevoke = async (id: string) => {
    await revokeSession(id);
    refresh();
  };

  const handleRevokeAll = async () => {
    await revokeAllSessions();
    refresh();
  };

  if (loading) return <div className="active-sessions-tab"><p>Chargement...</p></div>;

  return (
    <div className="active-sessions-tab">
      <h3>{t("sessions.active.title", "Sessions actives")}</h3>
      {sessions.length === 0 ? (
        <p>{t("sessions.active.empty", "Aucune session active")}</p>
      ) : (
        <>
          <div className="sessions-list">
            {sessions.map((s) => (
              <div key={s.id} className={"session-item" + (s.current ? " current" : "")}>
                <div className="session-info">
                  <span className="session-ip">{s.ip}{s.current && <span className="current-badge">{t("sessions.current", "Actuelle")}</span>}</span>
                  <span className="session-agent">{s.userAgent}</span>
                  <span className="session-time">{s.lastActivity}</span>
                </div>
                {!s.current && <button className="btn-revoke" onClick={() => handleRevoke(s.id)}>{t("sessions.revoke", "Revoquer")}</button>}
              </div>
            ))}
          </div>
          <button className="btn-revoke-all" onClick={handleRevokeAll}>{t("sessions.revokeAll", "Revoquer toutes")}</button>
        </>
      )}
    </div>
  );
}

export default ActiveSessionsTab;
