// ============================================================
// NETWORK / ANTI-DDOS-GAME / GENERAL - Tab Detail
// ============================================================

import { useTranslation } from "react-i18next";
import "./GeneralTab.css";

interface GeneralTabProps {
  ipId: string;
}

export function GeneralTab({ ipId }: GeneralTabProps) {
  const { t } = useTranslation("network/anti-ddos-game/general");

  if (!ipId) {
    return (
      <div className="game-general-tab">
        <p className="info-text">{t("selectIp", "Sélectionnez une IP pour voir sa configuration.")}</p>
      </div>
    );
  }

  return (
    <div className="game-general-tab">
      <h3>{t("title", "Configuration Anti-DDoS Game")}</h3>

      <div className="config-section">
        <h4>{t("protection.title", "Protection")}</h4>
        <div className="config-row">
          <label>{t("protection.status", "Statut")}</label>
          <span className="status-active">{t("protection.active", "Actif")}</span>
        </div>
        <div className="config-row">
          <label>{t("protection.ip", "Adresse IP")}</label>
          <code>{ipId}</code>
        </div>
      </div>

      <div className="config-section">
        <h4>{t("filtering.title", "Filtrage")}</h4>
        <div className="config-row">
          <label>{t("filtering.mode", "Mode")}</label>
          <span>Auto</span>
        </div>
        <div className="config-row">
          <label>{t("filtering.threshold", "Seuil de déclenchement")}</label>
          <span>1 Gbps</span>
        </div>
      </div>
    </div>
  );
}

export default GeneralTab;
