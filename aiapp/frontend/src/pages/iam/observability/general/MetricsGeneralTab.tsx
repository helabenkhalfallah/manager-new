// IAM / OBSERVABILITY / METRICS - GeneralTab (TSDB)
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getMetricsServices, MetricsService } from "./MetricsGeneralTab.service";
import "./MetricsGeneralTab.css";

interface Props {
  serviceId?: string;
}

export function GeneralTab({ serviceId }: Props) {
  const { t } = useTranslation("iam/observability");
  const [services, setServices] = useState<MetricsService[]>([]);
  const [selectedService, setSelectedService] = useState<string>(serviceId || "");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    setLoading(true);
    const data = await getMetricsServices();
    setServices(data);
    if (data.length > 0 && !selectedService) {
      setSelectedService(data[0].serviceName);
    }
    setLoading(false);
  };

  const currentService = services.find(s => s.serviceName === selectedService);

  return (
    <div className="metrics-general-tab">
      <div className="metrics-service-selector">
        <label>{t("metrics.selectService", "Service Metrics")}</label>
        <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
          {services.map((svc) => (
            <option key={svc.serviceName} value={svc.serviceName}>{svc.displayName || svc.serviceName}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : currentService ? (
        <div className="service-details">
          <div className="details-grid">
            <div className="detail-card">
              <span className="detail-label">{t("metrics.serviceName", "Service")}</span>
              <span className="detail-value">{currentService.displayName || currentService.serviceName}</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">{t("metrics.plan", "Plan")}</span>
              <span className="detail-value">{currentService.plan}</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">{t("metrics.region", "Région")}</span>
              <span className="detail-value">{currentService.region}</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">{t("metrics.state", "État")}</span>
              <span className={`state-badge ${currentService.state.toLowerCase()}`}>{currentService.state}</span>
            </div>
          </div>

          <div className="quick-actions">
            <h4>{t("metrics.quickActions", "Actions rapides")}</h4>
            <div className="actions-grid">
              <button className="action-btn"><span className="icon">📊</span>{t("metrics.viewDashboard", "Voir Grafana")}</button>
              <button className="action-btn"><span className="icon">🔑</span>{t("metrics.manageTokens", "Gérer les tokens")}</button>
              <button className="action-btn"><span className="icon">📈</span>{t("metrics.queryMetrics", "Requêter")}</button>
              <button className="action-btn"><span className="icon">⚙️</span>{t("metrics.settings", "Paramètres")}</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="empty-state">{t("metrics.noService", "Aucun service Metrics")}</div>
      )}
    </div>
  );
}

export default GeneralTab;
