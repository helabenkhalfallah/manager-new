// LICENCE / CPANEL / GENERAL - HistoriqueTab
// ============================================================
// Component showing license history/changelog
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { Task } from "../../cpanel.types";
import { getLicenseHistory, formatHistoryDate, getActionLabel } from "./HistoriqueTab.service";
import "./HistoriqueTab.css";

interface HistoriqueTabProps {
  licenseId: string;
}

interface HistoryEntry {
  id: number;
  action: string;
  status: Task["status"];
  startDate?: string;
  doneDate?: string;
  details?: string;
}

export default function HistoriqueTab({ licenseId }: HistoriqueTabProps) {
  const { t } = useTranslation("licence/cpanel");
  const { t: tCommon } = useTranslation("common");

  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const loadHistory = async () => {
    if (!licenseId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getLicenseHistory(licenseId);
      setHistory(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de chargement");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [licenseId]);

  const filteredHistory = filter === "all"
    ? history
    : history.filter(entry => entry.status === filter);

  const getStatusBadgeClass = (status: Task["status"]) => {
    const classes: Record<string, string> = {
      done: "historique-tab-badge-success",
      doing: "historique-tab-badge-info",
      todo: "historique-tab-badge-warning",
      error: "historique-tab-badge-danger",
      cancelled: "historique-tab-badge-muted",
    };
    return classes[status] || "historique-tab-badge-default";
  };

  if (loading) {
    return <div className="historique-tab-loading">{tCommon("loading")}</div>;
  }

  if (error) {
    return (
      <div className="historique-tab-error">
        <p>{error}</p>
        <button className="historique-tab-btn historique-tab-btn-outline" onClick={loadHistory}>
          {tCommon("actions.retry")}
        </button>
      </div>
    );
  }

  return (
    <div className="historique-tab">
      <div className="historique-tab-toolbar">
        <h2>{t("historique.title", "Historique")}</h2>
        <div className="historique-tab-toolbar-actions">
          <select
            className="historique-tab-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">{t("historique.filterAll", "Tous")}</option>
            <option value="done">{t("historique.filterDone", "Termines")}</option>
            <option value="doing">{t("historique.filterDoing", "En cours")}</option>
            <option value="error">{t("historique.filterError", "Erreurs")}</option>
            <option value="cancelled">{t("historique.filterCancelled", "Annules")}</option>
          </select>
          <button
            className="historique-tab-btn historique-tab-btn-outline"
            onClick={loadHistory}
          >
            {tCommon("actions.refresh")}
          </button>
        </div>
      </div>

      {filteredHistory.length === 0 ? (
        <div className="historique-tab-empty">
          <p>{t("historique.empty", "Aucun historique disponible")}</p>
        </div>
      ) : (
        <div className="historique-tab-timeline">
          {filteredHistory.map((entry, index) => (
            <div key={entry.id} className="historique-tab-entry">
              <div className="historique-tab-entry-marker">
                <div className={`historique-tab-dot ${getStatusBadgeClass(entry.status)}`} />
                {index < filteredHistory.length - 1 && (
                  <div className="historique-tab-line" />
                )}
              </div>
              <div className="historique-tab-entry-content">
                <div className="historique-tab-entry-header">
                  <span className="historique-tab-entry-action">
                    {getActionLabel(entry.action, t)}
                  </span>
                  <span className={`historique-tab-badge ${getStatusBadgeClass(entry.status)}`}>
                    {t(`historique.status.${entry.status}`, entry.status)}
                  </span>
                </div>
                <div className="historique-tab-entry-meta">
                  {entry.startDate && (
                    <span className="historique-tab-entry-date">
                      {t("historique.startedAt", "Debut")}: {formatHistoryDate(entry.startDate)}
                    </span>
                  )}
                  {entry.doneDate && (
                    <span className="historique-tab-entry-date">
                      {t("historique.completedAt", "Fin")}: {formatHistoryDate(entry.doneDate)}
                    </span>
                  )}
                </div>
                {entry.details && (
                  <div className="historique-tab-entry-details">
                    {entry.details}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="historique-tab-summary">
        <span>{t("historique.total", "Total")}: {history.length}</span>
        <span>{t("historique.displayed", "Affiches")}: {filteredHistory.length}</span>
      </div>
    </div>
  );
}

export { HistoriqueTab };
