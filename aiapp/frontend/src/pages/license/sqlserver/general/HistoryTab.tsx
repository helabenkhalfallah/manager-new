// LICENCE / SQLSERVER / GENERAL - HistoriqueTab
// ============================================================
// Composant affichant l'historique/changelog de la licence SQL Server
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { Task } from "../../sqlserver.types";
import { getHistoryEvents, HistoryEvent } from "./HistoriqueTab.service";
import "./HistoriqueTab.css";

interface HistoriqueTabProps {
  licenseId: string;
  onRefresh?: () => void;
}

export default function HistoriqueTab({ licenseId, onRefresh }: HistoriqueTabProps) {
  const { t } = useTranslation("licence/sqlserver");
  const { t: tCommon } = useTranslation("common");

  const [events, setEvents] = useState<HistoryEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHistory = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getHistoryEvents(licenseId);
      setEvents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de chargement");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [licenseId]);

  const handleRefresh = () => {
    loadHistory();
    onRefresh?.();
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "done":
        return "check-circle";
      case "doing":
        return "clock";
      case "error":
        return "x-circle";
      case "cancelled":
        return "slash";
      default:
        return "circle";
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "done":
        return "historique-tab-status-done";
      case "doing":
        return "historique-tab-status-doing";
      case "error":
        return "historique-tab-status-error";
      case "cancelled":
        return "historique-tab-status-cancelled";
      default:
        return "historique-tab-status-default";
    }
  };

  if (loading) {
    return <div className="historique-tab-loading">{tCommon("loading")}</div>;
  }

  if (error) {
    return (
      <div className="historique-tab-error">
        <p>{error}</p>
        <button className="historique-tab-btn historique-tab-btn-primary" onClick={handleRefresh}>
          {tCommon("actions.retry")}
        </button>
      </div>
    );
  }

  return (
    <div className="historique-tab">
      <div className="historique-tab-header">
        <h3>{t("historique.title")}</h3>
        <button
          className="historique-tab-btn historique-tab-btn-outline"
          onClick={handleRefresh}
        >
          {tCommon("actions.refresh")}
        </button>
      </div>

      {events.length === 0 ? (
        <div className="historique-tab-empty">
          <p>{t("historique.empty")}</p>
        </div>
      ) : (
        <div className="historique-tab-timeline">
          {events.map((event) => (
            <div key={event.id} className="historique-tab-event">
              <div className={`historique-tab-event-icon ${getStatusClass(event.status)}`}>
                <span className="historique-tab-icon-dot" />
              </div>
              <div className="historique-tab-event-content">
                <div className="historique-tab-event-header">
                  <span className="historique-tab-event-action">{event.action}</span>
                  <span className={`historique-tab-event-status ${getStatusClass(event.status)}`}>
                    {t(`historique.status.${event.status}`)}
                  </span>
                </div>
                <div className="historique-tab-event-meta">
                  <span className="historique-tab-event-date">
                    {formatDate(event.date)}
                  </span>
                  {event.details && (
                    <span className="historique-tab-event-details">
                      {event.details}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="historique-tab-table-container">
        <table className="historique-tab-table">
          <thead>
            <tr>
              <th>{t("historique.columns.id")}</th>
              <th>{t("historique.columns.action")}</th>
              <th>{t("historique.columns.status")}</th>
              <th>{t("historique.columns.date")}</th>
              <th>{t("historique.columns.details")}</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td className="historique-tab-mono">{event.id}</td>
                <td>{event.action}</td>
                <td>
                  <span className={`historique-tab-badge ${getStatusClass(event.status)}`}>
                    {t(`historique.status.${event.status}`)}
                  </span>
                </td>
                <td>{formatDate(event.date)}</td>
                <td>{event.details || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export { HistoriqueTab };
