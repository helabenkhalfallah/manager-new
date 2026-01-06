// ============================================================
// GENERAL / CARBON / DASHBOARD - Component
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getCarbonFootprint, getCarbonHistory, calculateEquivalents } from "./CarbonDashboard.service";
import { CarbonFootprint, CarbonHistory, CarbonEquivalent } from "../../carbon.types";
import "./CarbonDashboard.css";

export function CarbonDashboard() {
  const { t } = useTranslation("general/carbon");
  const [footprint, setFootprint] = useState<CarbonFootprint | null>(null);
  const [history, setHistory] = useState<CarbonHistory[]>([]);
  const [equivalents, setEquivalents] = useState<CarbonEquivalent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getCarbonFootprint(), getCarbonHistory()])
      .then(([fp, hist]) => {
        setFootprint(fp);
        setHistory(hist);
        setEquivalents(calculateEquivalents(fp.totalKgCO2));
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="carbon-dashboard"><p className="loading">{t("loading", "Chargement...")}</p></div>;
  }

  const getBarHeight = (kgCO2: number) => {
    const maxHeight = 100;
    return Math.min(maxHeight, (kgCO2 / 100) * maxHeight);
  };

  return (
    <div className="carbon-dashboard">
      <h2>{t("title", "Empreinte Carbone")}</h2>
      <p className="subtitle">{t("subtitle", "Estimez l'impact environnemental de vos services OVHcloud")}</p>

      <div className="carbon-summary">
        <div className="total-card">
          <span className="total-value">{footprint?.totalKgCO2.toLocaleString() || 0}</span>
          <span className="total-unit">kg CO2</span>
          <span className="total-period">{footprint?.period}</span>
        </div>

        <div className="equivalents-grid">
          {equivalents.map((eq) => (
            <div key={eq.type} className="equivalent-card">
              <span className="eq-icon">{eq.type === "car" ? "car" : eq.type === "flight" ? "plane" : "tree"}</span>
              <span className="eq-value">{eq.value.toLocaleString()}</span>
              <span className="eq-unit">{eq.unit}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="carbon-breakdown">
        <h3>{t("breakdown.title", "Repartition par service")}</h3>
        <div className="breakdown-list">
          {footprint?.breakdown.map((item) => (
            <div key={item.serviceType} className="breakdown-item">
              <span className="service-name">{item.serviceType}</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: item.percentage + "%" }} />
              </div>
              <span className="service-value">{item.kgCO2.toLocaleString()} kg ({item.percentage.toFixed(1)}%)</span>
            </div>
          ))}
        </div>
      </div>

      <div className="carbon-history">
        <h3>{t("history.title", "Historique mensuel")}</h3>
        <div className="history-chart">
          {history.map((h) => (
            <div key={h.month} className="history-bar">
              <div className="bar" style={{ height: getBarHeight(h.kgCO2) + "%" }} />
              <span className="month">{h.month}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CarbonDashboard;
