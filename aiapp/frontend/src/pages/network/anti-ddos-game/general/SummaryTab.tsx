// ============================================================
// NETWORK / ANTI-DDOS-GAME / RECAPITULATIF - Vue All
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getGameProtections, GameProtection } from "./SummaryTab.service";
import "./SummaryTab.css";

export function SummaryTab() {
  const { t } = useTranslation("network/anti-ddos-game/summary");
  const [protections, setProtections] = useState<GameProtection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getGameProtections()
      .then(setProtections)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="summary-loading">{t("loading", "Chargement...")}</div>;
  }

  return (
    <div className="summary-tab">
      <div className="summary-header">
        <h2>{t("title", "Protection Anti-DDoS Game")}</h2>
      </div>

      {protections.length === 0 ? (
        <div className="summary-empty">
          <p>{t("empty", "Aucune IP avec protection Game activée")}</p>
        </div>
      ) : (
        <table className="summary-table">
          <thead>
            <tr>
              <th>{t("columns.ip", "Adresse IP")}</th>
              <th>{t("columns.profile", "Profil")}</th>
              <th>{t("columns.status", "Statut")}</th>
              <th>{t("columns.lastAttack", "Dernière attaque")}</th>
            </tr>
          </thead>
          <tbody>
            {protections.map((protection) => (
              <tr key={protection.ipAddress}>
                <td><code>{protection.ipAddress}</code></td>
                <td>
                  <span className="profile-badge">{protection.profile}</span>
                </td>
                <td>
                  <span className={`status-badge ${protection.enabled ? "enabled" : "disabled"}`}>
                    {protection.enabled ? t("status.enabled", "Activé") : t("status.disabled", "Désactivé")}
                  </span>
                </td>
                <td>{protection.lastAttack ? new Date(protection.lastAttack).toLocaleDateString() : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default SummaryTab;
