// ============================================================
// EXPIRATIONS TAB - Services arrivant à expiration
// NAV1: general / NAV2: billing / NAV3: renouvellement
// ISOLÉ - Aucune dépendance vers d'autres tabs
// Préfixe CSS: .expirations-
// ============================================================

import "./ExpirationsTab.css";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import * as expirationsService from "./ExpirationsTab.service";
import type { ServiceRenewal } from "../../billing.types";

// ============ COMPOSANT ============

export function ExpirationsTab() {
  const { t } = useTranslation("general/billing/expirations");
  const [services, setServices] = useState<ServiceRenewal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadExpirations();
  }, []);

  const loadExpirations = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await expirationsService.getExpiringServices();
      setServices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadFailed", "Erreur de chargement"));
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("fr-FR");
  };

  const getDaysUntilExpiration = (dateStr: string) => {
    const now = new Date();
    const exp = new Date(dateStr);
    const diff = Math.ceil((exp.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  const getExpirationClass = (days: number) => {
    if (days < 0) return "expired";
    if (days <= 7) return "critical";
    if (days <= 30) return "warning";
    return "ok";
  };

  if (loading) {
    return (
      <div className="expirations-loading">
        <div className="expirations-spinner"></div>
        <p>{t("loading", "Chargement...")}</p>
      </div>
    );
  }

  return (
    <div className="expirations-content">
      <div className="expirations-header">
        <h2>{t("title", "Expirations à venir")}</h2>
        <p>{t("description", "Services arrivant à expiration dans les 90 prochains jours")}</p>
      </div>

      {error && (
        <div className="expirations-error">
          <span>{error}</span>
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {services.length === 0 ? (
        <div className="expirations-empty">
          <p>{t("empty", "Aucune expiration à venir")}</p>
          <p className="expirations-empty-hint">{t("emptyHint", "Tous vos services sont à jour")}</p>
        </div>
      ) : (
        <div className="expirations-list">
          {services.map((service) => {
            const days = getDaysUntilExpiration(service.expirationDate);
            const statusClass = getExpirationClass(days);

            return (
              <div key={service.serviceId} className={`expirations-card expirations-card-${statusClass}`}>
                <div className="expirations-card-header">
                  <span className="expirations-card-name">{service.serviceName}</span>
                  <span className={`expirations-badge expirations-badge-${statusClass}`}>
                    {days < 0
                      ? t("status.expired", "Expiré")
                      : days === 0
                      ? t("status.today", "Aujourd'hui")
                      : t("status.daysLeft", "{{days}} jours", { days })}
                  </span>
                </div>
                <div className="expirations-card-body">
                  <div className="expirations-card-info">
                    <span className="expirations-card-label">{t("fields.type", "Type")}</span>
                    <span>{service.serviceType}</span>
                  </div>
                  <div className="expirations-card-info">
                    <span className="expirations-card-label">{t("fields.expiration", "Expiration")}</span>
                    <span>{formatDate(service.expirationDate)}</span>
                  </div>
                  <div className="expirations-card-info">
                    <span className="expirations-card-label">{t("fields.renewal", "Renouvellement")}</span>
                    <span>
                      {service.renewalType?.startsWith("automatic")
                        ? t("type.auto", "Automatique")
                        : t("type.manual", "Manuel")}
                    </span>
                  </div>
                </div>
                <div className="expirations-card-actions">
                  <button className="expirations-btn-renew">{t("actions.renew", "Renouveler")}</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
