// IAM / OBSERVABILITY / AUDIT - SecurityTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSecurityEvents, SecurityEvent } from "./SecurityTab.service";
import "./SecurityTab.css";

export function SecurityTab() {
  const { t } = useTranslation("iam/observability");
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState("");

  useEffect(() => {
    loadEvents();
  }, [typeFilter]);

  const loadEvents = async () => {
    setLoading(true);
    const data = await getSecurityEvents(typeFilter || undefined);
    setEvents(data);
    setLoading(false);
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case "login": return "🔓";
      case "logout": return "🔒";
      case "password_change": return "🔑";
      case "2fa_enabled": return "🛡️";
      case "suspicious": return "⚠️";
      default: return "📋";
    }
  };

  return (
    <div className="security-tab">
      <div className="security-header">
        <h3>{t("security.title", "Événements de sécurité")}</h3>
        <div className="security-filters">
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="">{t("security.allTypes", "Tous les types")}</option>
            <option value="login">{t("security.login", "Connexion")}</option>
            <option value="logout">{t("security.logout", "Déconnexion")}</option>
            <option value="password_change">{t("security.passwordChange", "Changement MDP")}</option>
            <option value="2fa_enabled">{t("security.2fa", "2FA activé")}</option>
            <option value="suspicious">{t("security.suspicious", "Suspect")}</option>
          </select>
          <button className="btn-refresh" onClick={loadEvents}>{t("common.refresh", "Actualiser")}</button>
        </div>
      </div>
      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : events.length === 0 ? (
        <div className="empty-state">{t("security.empty", "Aucun événement")}</div>
      ) : (
        <div className="events-list">
          {events.map((event) => (
            <div key={event.id} className={`event-card ${event.success ? "success" : "failure"}`}>
              <span className="event-icon">{getEventIcon(event.type)}</span>
              <div className="event-content">
                <div className="event-header">
                  <span className="event-type">{t(`security.${event.type}`, event.type)}</span>
                  <span className="event-time">{new Date(event.timestamp).toLocaleString()}</span>
                </div>
                <div className="event-details">
                  <span className="event-user">{event.user}</span>
                  <span className="event-ip">{event.ip}</span>
                </div>
              </div>
              <span className={`event-status ${event.success ? "success" : "failure"}`}>
                {event.success ? t("security.success", "Succès") : t("security.failure", "Échec")}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SecurityTab;
