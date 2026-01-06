// ============================================================
// PRIVATE-CLOUD / STORAGE / METRICS - Tab Metrics
// ============================================================

import { useTranslation } from "react-i18next";
import "./MetricsTab.css";

interface MetricsTabProps {
  serviceId: string;
}

export function MetricsTab({ serviceId }: MetricsTabProps) {
  const { t } = useTranslation("private-cloud/storage/metrics");

  return (
    <div className="metrics-tab">
      <h2>{t("title", "Métriques")}</h2>
      <p className="metrics-info">
        {t("description", "Métriques de performance pour le NAS-HA")} {serviceId}
      </p>

      <div className="metrics-grid">
        <div className="metric-card">
          <h3>{t("metrics.iops", "IOPS")}</h3>
          <div className="metric-value">--</div>
          <p>{t("metrics.iopsDesc", "Opérations par seconde")}</p>
        </div>

        <div className="metric-card">
          <h3>{t("metrics.latency", "Latence")}</h3>
          <div className="metric-value">-- ms</div>
          <p>{t("metrics.latencyDesc", "Temps de réponse moyen")}</p>
        </div>

        <div className="metric-card">
          <h3>{t("metrics.throughput", "Débit")}</h3>
          <div className="metric-value">-- MB/s</div>
          <p>{t("metrics.throughputDesc", "Bande passante utilisée")}</p>
        </div>

        <div className="metric-card">
          <h3>{t("metrics.connections", "Connexions")}</h3>
          <div className="metric-value">--</div>
          <p>{t("metrics.connectionsDesc", "Clients connectés")}</p>
        </div>
      </div>
    </div>
  );
}

export default MetricsTab;
