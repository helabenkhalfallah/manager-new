// PUBLIC-CLOUD / QUANTUM / METRICS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getQuantumMetrics, QuantumMetrics } from "./MetricsTab.service";
import "./MetricsTab.css";

interface Props {
  projectId: string;
}

export function MetricsTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/quantum");
  const [metrics, setMetrics] = useState<QuantumMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState("7d");

  useEffect(() => {
    getQuantumMetrics(projectId, period).then(setMetrics).finally(() => setLoading(false));
  }, [projectId, period]);

  if (loading) return <div className="quantum-metrics-tab"><p>Chargement...</p></div>;
  if (!metrics) return <div className="quantum-metrics-tab"><p>Erreur de chargement</p></div>;

  return (
    <div className="quantum-metrics-tab">
      <h3>{t("metrics.title", "Métriques Quantum")}</h3>
      <div className="metrics-period">
        <select value={period} onChange={(e) => setPeriod(e.target.value)}>
          <option value="24h">{t("metrics.last24h", "Dernières 24h")}</option>
          <option value="7d">{t("metrics.last7d", "7 derniers jours")}</option>
          <option value="30d">{t("metrics.last30d", "30 derniers jours")}</option>
        </select>
      </div>
      <div className="metrics-summary">
        <div className="metric-card">
          <div className="metric-value">{metrics.creditsUsed}</div>
          <div className="metric-label">{t("metrics.creditsUsed", "Crédits utilisés")}</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">{metrics.jobsExecuted}</div>
          <div className="metric-label">{t("metrics.jobsExecuted", "Jobs exécutés")}</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">{Math.round(metrics.averageJobDuration)}s</div>
          <div className="metric-label">{t("metrics.avgDuration", "Durée moyenne")}</div>
        </div>
      </div>
      {metrics.byProvider.length > 0 && (
        <div className="providers-breakdown">
          <h4>{t("metrics.byProvider", "Par fournisseur")}</h4>
          {metrics.byProvider.map((p) => (
            <div key={p.provider} className="provider-row">
              <span className="provider-name">{p.provider}</span>
              <div className="provider-stats">
                <span>{p.credits} crédits</span>
                <span>{p.jobs} jobs</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MetricsTab;
