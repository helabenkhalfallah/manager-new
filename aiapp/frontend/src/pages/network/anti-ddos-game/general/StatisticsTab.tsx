// ============================================================
// NETWORK / ANTI-DDOS-GAME / STATISTIQUES - Tab
// ============================================================

import { useTranslation } from "react-i18next";
import "./StatisticsTab.css";

interface StatisticsTabProps {
  ipId: string;
}

export function StatisticsTab({ ipId }: StatisticsTabProps) {
  const { t } = useTranslation("network/anti-ddos-game/statistiques");

  if (!ipId) {
    return (
      <div className="statistics-tab">
        <p className="info-text">{t("selectIp", "Sélectionnez une IP pour voir ses statistiques.")}</p>
      </div>
    );
  }

  return (
    <div className="statistics-tab">
      <h3>{t("title", "Statistiques Anti-DDoS")}</h3>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-value">0</span>
          <span className="stat-label">{t("stats.attacksBlocked", "Attaques bloquées")}</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">0 M</span>
          <span className="stat-label">{t("stats.packetsFiltered", "Paquets filtrés")}</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">0 Gbps</span>
          <span className="stat-label">{t("stats.peakBandwidth", "Pic de bande passante")}</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">-</span>
          <span className="stat-label">{t("stats.lastAttack", "Dernière attaque")}</span>
        </div>
      </div>
    </div>
  );
}

export default StatisticsTab;
