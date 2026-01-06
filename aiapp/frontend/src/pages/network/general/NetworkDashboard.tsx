// ============================================================
// NETWORK / GENERAL - Dashboard Hub Network
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getNetworkSummary, NetworkSummary } from "./NetworkDashboard.service";
import "./NetworkDashboard.css";

export function NetworkDashboard() {
  const { t } = useTranslation("network/general");
  const [summary, setSummary] = useState<NetworkSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNetworkSummary()
      .then(setSummary)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="network-dashboard">
        <div className="dashboard-loading">{t("loading", "Chargement...")}</div>
      </div>
    );
  }

  return (
    <div className="network-dashboard">
      <header className="dashboard-header">
        <h1>{t("title", "Network")}</h1>
        <p className="dashboard-subtitle">
          {t("subtitle", "Gérez votre infrastructure réseau OVHcloud")}
        </p>
      </header>

      <div className="dashboard-grid">
        {/* IPs */}
        <div className="dashboard-card">
          <div className="card-icon">🌐</div>
          <div className="card-content">
            <h3>{t("cards.ips.title", "Adresses IP")}</h3>
            <div className="card-count">{summary?.ipsCount ?? 0}</div>
            <p>{t("cards.ips.description", "IP publiques et blocs")}</p>
          </div>
        </div>

        {/* vRack */}
        <div className="dashboard-card">
          <div className="card-icon">🔗</div>
          <div className="card-content">
            <h3>{t("cards.vrack.title", "vRack")}</h3>
            <div className="card-count">{summary?.vrackCount ?? 0}</div>
            <p>{t("cards.vrack.description", "Réseaux privés virtuels")}</p>
          </div>
        </div>

        {/* Load Balancers */}
        <div className="dashboard-card">
          <div className="card-icon">⚖️</div>
          <div className="card-content">
            <h3>{t("cards.loadBalancers.title", "Load Balancers")}</h3>
            <div className="card-count">{summary?.loadBalancersCount ?? 0}</div>
            <p>{t("cards.loadBalancers.description", "Répartiteurs de charge")}</p>
          </div>
        </div>

        {/* CDN */}
        <div className="dashboard-card">
          <div className="card-icon">🚀</div>
          <div className="card-content">
            <h3>{t("cards.cdn.title", "CDN")}</h3>
            <div className="card-count">{summary?.cdnCount ?? 0}</div>
            <p>{t("cards.cdn.description", "Content Delivery Network")}</p>
          </div>
        </div>

        {/* OVHcloud Connect */}
        <div className="dashboard-card">
          <div className="card-icon">🔌</div>
          <div className="card-content">
            <h3>{t("cards.ovhcloudConnect.title", "OVHcloud Connect")}</h3>
            <div className="card-count">{summary?.ovhcloudConnectCount ?? 0}</div>
            <p>{t("cards.ovhcloudConnect.description", "Connexions dédiées")}</p>
          </div>
        </div>

        {/* Anti-DDoS */}
        <div className="dashboard-card">
          <div className="card-icon">🛡️</div>
          <div className="card-content">
            <h3>{t("cards.antiDdos.title", "Anti-DDoS")}</h3>
            <div className="card-count">{summary?.antiDdosCount ?? 0}</div>
            <p>{t("cards.antiDdos.description", "Protection VAC")}</p>
          </div>
        </div>
      </div>

      <section className="dashboard-quicklinks">
        <h2>{t("quicklinks.title", "Accès rapides")}</h2>
        <div className="quicklinks-grid">
          <a href="/network/subnet" className="quicklink">
            {t("quicklinks.ips", "Gérer les IPs")}
          </a>
          <a href="/network/vrack" className="quicklink">
            {t("quicklinks.vrack", "Configurer vRack")}
          </a>
          <a href="/network/load-balancer" className="quicklink">
            {t("quicklinks.loadBalancer", "Load Balancers")}
          </a>
          <a href="/network/cdn" className="quicklink">
            {t("quicklinks.cdn", "CDN")}
          </a>
        </div>
      </section>
    </div>
  );
}

export default NetworkDashboard;
