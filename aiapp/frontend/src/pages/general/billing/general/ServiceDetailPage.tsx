// ============================================================
// SERVICE DETAIL PAGE - Détail service
// Sub-page de ServicesTab
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPut } from "../../../../services/api";
import type { TabProps, ServiceRenewal } from "../../billing.types";
import "./ServiceDetailPage.css";

// ============ TYPES ============

interface ServiceDetailPageProps extends TabProps {
  serviceId: string;
  onBack: () => void;
}

interface ServiceInfo {
  serviceId: string;
  billing: {
    expirationDate?: string;
    nextBillingDate?: string;
    plan?: {
      code: string;
      invoiceName: string;
    };
  };
  resource: {
    displayName: string;
    name: string;
    product?: {
      description: string;
      name: string;
    };
  };
  route: {
    path: string;
    url?: string;
    vars?: Array<{ key: string; value: string }>;
  };
}

interface RenewInfo {
  automatic: boolean;
  deleteAtExpiration: boolean;
  forced: boolean;
  manualPayment?: boolean;
  period?: number;
}

// ============ HELPERS ============

const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
  day: "numeric", month: "long", year: "numeric"
});

// ============ COMPOSANT ============

export function ServiceDetailPage({ serviceId, onBack, credentials }: ServiceDetailPageProps) {
  const { t } = useTranslation("general/billing/services");
  const [service, setService] = useState<ServiceInfo | null>(null);
  const [renew, setRenew] = useState<RenewInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadServiceDetail();
  }, [serviceId]);

  const loadServiceDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const serviceData = await ovhGet<ServiceInfo>(`/services/${encodeURIComponent(serviceId)}`);
      setService(serviceData);

      // Try to get renew info from billing API
      try {
        const renewData = await ovhGet<RenewInfo>(`/services/${encodeURIComponent(serviceId)}/billing/engagement`);
        setRenew(renewData);
      } catch {
        // Renew info not available for all services
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadError", "Failed to load service"));
    } finally {
      setLoading(false);
    }
  };

  const toggleAutoRenew = async () => {
    if (!renew) return;
    setUpdating(true);
    try {
      await ovhPut(`/services/${encodeURIComponent(serviceId)}/billing/engagement`, {
        ...renew,
        automatic: !renew.automatic,
      });
      setRenew(prev => prev ? { ...prev, automatic: !prev.automatic } : null);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.updateError", "Failed to update"));
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="service-detail-page">
        <div className="service-detail-loading">
          <div className="service-detail-spinner"></div>
          <p>{t("detail.loading", "Loading service...")}</p>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="service-detail-page">
        <div className="service-detail-error">
          <p>{error || t("detail.notFound", "Service not found")}</p>
          <button onClick={onBack} className="service-detail-btn service-detail-btn-secondary">
            {t("detail.back", "Back")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="service-detail-page">
      {/* Header */}
      <div className="service-detail-header">
        <button onClick={onBack} className="service-detail-back-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t("detail.back", "Back")}
        </button>
        <div className="service-detail-title-group">
          <h2>{service.resource.displayName || service.resource.name}</h2>
          {service.resource.product && (
            <span className="service-detail-product">{service.resource.product.name}</span>
          )}
        </div>
      </div>

      {/* Main content */}
      <div className="service-detail-content">
        {/* Info card */}
        <div className="service-detail-card">
          <h3>{t("detail.information", "Service information")}</h3>
          <div className="service-detail-grid">
            <div className="service-detail-row">
              <span className="service-detail-label">{t("detail.serviceId", "Service ID")}</span>
              <span className="service-detail-value">{service.serviceId}</span>
            </div>
            <div className="service-detail-row">
              <span className="service-detail-label">{t("detail.name", "Name")}</span>
              <span className="service-detail-value">{service.resource.name}</span>
            </div>
            {service.billing.plan && (
              <div className="service-detail-row">
                <span className="service-detail-label">{t("detail.plan", "Plan")}</span>
                <span className="service-detail-value">{service.billing.plan.invoiceName}</span>
              </div>
            )}
            {service.resource.product?.description && (
              <div className="service-detail-row">
                <span className="service-detail-label">{t("detail.description", "Description")}</span>
                <span className="service-detail-value">{service.resource.product.description}</span>
              </div>
            )}
          </div>
        </div>

        {/* Billing card */}
        <div className="service-detail-card">
          <h3>{t("detail.billing", "Billing")}</h3>
          <div className="service-detail-grid">
            {service.billing.expirationDate && (
              <div className="service-detail-row">
                <span className="service-detail-label">{t("detail.expiration", "Expiration")}</span>
                <span className="service-detail-value">{formatDate(service.billing.expirationDate)}</span>
              </div>
            )}
            {service.billing.nextBillingDate && (
              <div className="service-detail-row">
                <span className="service-detail-label">{t("detail.nextBilling", "Next billing")}</span>
                <span className="service-detail-value">{formatDate(service.billing.nextBillingDate)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Renewal card */}
        {renew && (
          <div className="service-detail-card">
            <h3>{t("detail.renewal", "Renewal")}</h3>
            <div className="service-detail-grid">
              <div className="service-detail-row">
                <span className="service-detail-label">{t("detail.autoRenew", "Automatic renewal")}</span>
                <div className="service-detail-toggle-container">
                  <button
                    onClick={toggleAutoRenew}
                    disabled={updating}
                    className={`service-detail-toggle ${renew.automatic ? "active" : ""}`}
                  >
                    <span className="service-detail-toggle-slider"></span>
                  </button>
                  <span className="service-detail-toggle-label">
                    {renew.automatic ? t("detail.enabled", "Enabled") : t("detail.disabled", "Disabled")}
                  </span>
                </div>
              </div>
              {renew.deleteAtExpiration && (
                <div className="service-detail-row service-detail-row-warning">
                  <span className="service-detail-label">{t("detail.deleteAtExpiration", "Delete at expiration")}</span>
                  <span className="service-detail-value service-detail-value-warning">
                    {t("detail.yes", "Yes")}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="service-detail-actions">
          {service.route.url && (
            <a
              href={service.route.url}
              target="_blank"
              rel="noopener noreferrer"
              className="service-detail-btn service-detail-btn-primary"
            >
              {t("detail.manage", "Manage service")}
            </a>
          )}
          <button className="service-detail-btn service-detail-btn-danger">
            {t("detail.terminate", "Terminate")}
          </button>
        </div>
      </div>
    </div>
  );
}
