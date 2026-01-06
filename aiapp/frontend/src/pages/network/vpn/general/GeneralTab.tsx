// ============================================================
// NETWORK / VPN / GENERAL - Tab General (detail tunnel)
// ============================================================

import { useTranslation } from "react-i18next";
import "./GeneralTab.css";

interface GeneralTabProps {
  serviceId: string;
}

export function GeneralTab({ serviceId }: GeneralTabProps) {
  const { t } = useTranslation("network/vpn/general");

  return (
    <div className="vpn-general-tab">
      <p className="info-text">
        {t("selectTunnel", "Sélectionnez un tunnel dans la liste pour voir ses détails.")}
      </p>

      {serviceId && (
        <div className="tunnel-details">
          <h3>{t("configuration", "Configuration IPsec")}</h3>
          <div className="config-grid">
            <div className="config-item">
              <label>{t("config.ikeVersion", "Version IKE")}</label>
              <span>IKEv2</span>
            </div>
            <div className="config-item">
              <label>{t("config.encryption", "Chiffrement")}</label>
              <span>AES-256-GCM</span>
            </div>
            <div className="config-item">
              <label>{t("config.integrity", "Intégrité")}</label>
              <span>SHA-256</span>
            </div>
            <div className="config-item">
              <label>{t("config.dh", "Groupe DH")}</label>
              <span>Group 14 (2048 bits)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GeneralTab;
