// ============================================================
// SERVICES TAB - Liste des services avec renouvellement
// NAV1: general / NAV2: billing / NAV3: renouvellement
// ISOLÉ - Aucune dépendance vers d'autres tabs
// Préfixe CSS: .renew-services-
// ============================================================

import "./ServicesTab.css";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import * as servicesService from "./ServicesTab.service";
import type { ServiceRenewal } from "../../billing.types";

// ============ COMPOSANT ============

export function ServicesTab() {
  const { t } = useTranslation("general/billing/services");
  const [services, setServices] = useState<ServiceRenewal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "auto" | "manual">("all");

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await servicesService.getServices();
      setServices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadFailed", "Erreur de chargement"));
    } finally {
      setLoading(false);
    }
  };

  const filteredServices = services.filter((s) => {
    if (filter === "all") return true;
    if (filter === "auto") return s.renewalType?.startsWith("automatic");
    return s.renewalType === "manual";
  });

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("fr-FR");
  };

  if (loading) {
    return (
      <div className="renew-services-loading">
        <div className="renew-services-spinner"></div>
        <p>{t("loading", "Chargement...")}</p>
      </div>
    );
  }

  return (
    <div className="renew-services-content">
      <div className="renew-services-header">
        <div>
          <h2>{t("title", "Mes services")}</h2>
          <p>{t("description", "Gérez le renouvellement de vos services")}</p>
        </div>
        <div className="renew-services-filters">
          <button
            className={`renew-services-filter ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            {t("filters.all", "Tous")}
          </button>
          <button
            className={`renew-services-filter ${filter === "auto" ? "active" : ""}`}
            onClick={() => setFilter("auto")}
          >
            {t("filters.auto", "Automatique")}
          </button>
          <button
            className={`renew-services-filter ${filter === "manual" ? "active" : ""}`}
            onClick={() => setFilter("manual")}
          >
            {t("filters.manual", "Manuel")}
          </button>
        </div>
      </div>

      {error && (
        <div className="renew-services-error">
          <span>{error}</span>
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {filteredServices.length === 0 ? (
        <div className="renew-services-empty">
          <p>{t("empty", "Aucun service trouvé")}</p>
        </div>
      ) : (
        <div className="renew-services-list">
          <table className="renew-services-table">
            <thead>
              <tr>
                <th>{t("table.service", "Service")}</th>
                <th>{t("table.type", "Type")}</th>
                <th>{t("table.expiration", "Expiration")}</th>
                <th>{t("table.renewal", "Renouvellement")}</th>
                <th>{t("table.status", "Statut")}</th>
              </tr>
            </thead>
            <tbody>
              {filteredServices.map((service) => (
                <tr key={service.serviceId}>
                  <td>
                    <div className="renew-services-name">{service.serviceName}</div>
                    <div className="renew-services-id">{service.serviceId}</div>
                  </td>
                  <td>{service.serviceType}</td>
                  <td>{formatDate(service.expirationDate)}</td>
                  <td>
                    <span className={`renew-services-type renew-services-type-${service.renewalType || 'unknown'}`}>
                      {service.renewalType?.startsWith("automatic") ? t("type.auto", "Auto") : t("type.manual", "Manuel")}
                    </span>
                  </td>
                  <td>
                    <span className={`renew-services-status renew-services-status-${service.status}`}>
                      {t(`status.${service.status}`, service.status)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
