// IAM / SETTINGS / API-KEYS - StatisticsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getApiKeyStats, ApiKeyStats } from "./StatisticsTab.service";
import "./StatisticsTab.css";

interface Props {
  credentialId?: number;
}

export function StatisticsTab({ credentialId }: Props) {
  const { t } = useTranslation("iam/settings");
  const [stats, setStats] = useState<ApiKeyStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (credentialId) {
      loadStats();
    } else {
      setLoading(false);
    }
  }, [credentialId]);

  const loadStats = async () => {
    setLoading(true);
    const data = await getApiKeyStats(credentialId || 0);
    setStats(data);
    setLoading(false);
  };

  if (!credentialId) {
    return (
      <div className="apikeys-stats-tab">
        <div className="empty-state">
          <p>{t("apiKeys.selectKey", "Sélectionnez une clé API")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="apikeys-stats-tab">
      <div className="tab-header">
        <h3>{t("apiKeys.statistics", "Statistics")}</h3>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : stats ? (
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">{t("apiKeys.totalCalls", "Appels totaux")}</span>
            <span className="stat-value">{stats.totalCalls.toLocaleString()}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">{t("apiKeys.lastUse", "Dernière utilisation")}</span>
            <span className="stat-value">{stats.lastUse ? new Date(stats.lastUse).toLocaleString() : "-"}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">{t("apiKeys.successRate", "Taux de succès")}</span>
            <span className="stat-value">{stats.successRate}%</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">{t("apiKeys.avgResponseTime", "Temps de réponse moyen")}</span>
            <span className="stat-value">{stats.avgResponseTime}ms</span>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <p>{t("apiKeys.noStats", "Aucune statistique disponible")}</p>
        </div>
      )}
    </div>
  );
}

export default StatisticsTab;
