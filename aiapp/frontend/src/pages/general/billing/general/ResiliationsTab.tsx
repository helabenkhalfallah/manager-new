// ============================================================
// RESILIATIONS TAB - Services résiliés ou en cours de résiliation
// NAV1: general / NAV2: billing / NAV3: renouvellement
// ISOLÉ - Aucune dépendance vers d'autres tabs
// Préfixe CSS: .resiliations-
// ============================================================

import "./ResiliationsTab.css";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import * as resiliationsService from "./ResiliationsTab.service";
import type { ServiceResiliation } from "../../billing.types";

// ============ COMPOSANT ============

export function ResiliationsTab() {
  const { t } = useTranslation("general/billing/resiliations");
  const [resiliations, setResiliations] = useState<ServiceResiliation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadResiliations();
  }, []);

  const loadResiliations = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await resiliationsService.getResiliations();
      setResiliations(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadFailed", "Erreur de chargement"));
    } finally {
      setLoading(false);
    }
  };

  const handleUndo = async (serviceId: string) => {
    if (!confirm(t("confirm.undo", "Voulez-vous annuler cette résiliation ?"))) return;
    try {
      await resiliationsService.undoResiliation(serviceId);
      loadResiliations();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.undoFailed", "Erreur lors de l'annulation"));
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("fr-FR");
  };

  if (loading) {
    return (
      <div className="resiliations-loading">
        <div className="resiliations-spinner"></div>
        <p>{t("loading", "Chargement...")}</p>
      </div>
    );
  }

  return (
    <div className="resiliations-content">
      <div className="resiliations-header">
        <h2>{t("title", "Résiliations")}</h2>
        <p>{t("description", "Services résiliés ou en cours de résiliation")}</p>
      </div>

      {error && (
        <div className="resiliations-error">
          <span>{error}</span>
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {resiliations.length === 0 ? (
        <div className="resiliations-empty">
          <p>{t("empty", "Aucune résiliation en cours")}</p>
        </div>
      ) : (
        <div className="resiliations-list">
          <table className="resiliations-table">
            <thead>
              <tr>
                <th>{t("table.service", "Service")}</th>
                <th>{t("table.type", "Type")}</th>
                <th>{t("table.terminationDate", "Date de fin")}</th>
                <th>{t("table.status", "Statut")}</th>
                <th>{t("table.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {resiliations.map((resiliation) => (
                <tr key={resiliation.serviceId}>
                  <td>
                    <div className="resiliations-name">{resiliation.serviceName}</div>
                    <div className="resiliations-id">{resiliation.serviceId}</div>
                  </td>
                  <td>{resiliation.serviceType}</td>
                  <td>{formatDate(resiliation.terminationDate)}</td>
                  <td>
                    <span className={`resiliations-status resiliations-status-${resiliation.status}`}>
                      {t(`status.${resiliation.status}`, resiliation.status)}
                    </span>
                  </td>
                  <td>
                    {resiliation.canBeUndone && resiliation.status === "pending" && (
                      <button
                        className="resiliations-btn-undo"
                        onClick={() => handleUndo(resiliation.serviceId)}
                      >
                        {t("actions.undo", "Annuler")}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="resiliations-info">
        <h4>{t("info.title", "À propos des résiliations")}</h4>
        <p>{t("info.description", "Vous pouvez annuler une résiliation tant que le service n'a pas été effectivement supprimé.")}</p>
      </div>
    </div>
  );
}
