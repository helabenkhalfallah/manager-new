// ############################################################
// #  HOUSING/GENERAL - COMPOSANT TAB STRICTEMENT ISOLÉ      #
// #  CSS LOCAL : ./GeneralTab.css                            #
// #  I18N LOCAL : bare-metal/housing/general                 #
// #  SERVICE LOCAL : ./GeneralTab.service.ts                 #
// #  CLASSES CSS : .housing-general-*                        #
// ############################################################

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { generalService } from "./GeneralTab.service";
import type { HousingDetails, HousingServiceInfos } from "../housing.types";
import "./GeneralTab.css";

// ============================================================
// PROPS
// ============================================================
interface GeneralTabProps {
  serviceName: string;
  details?: HousingDetails;
  serviceInfos?: HousingServiceInfos;
  loading: boolean;
  onRefresh: () => void;
}

// ============================================================
// COMPOSANT PRINCIPAL
// ============================================================
export default function GeneralTab({
  serviceName,
  details,
  serviceInfos,
  loading,
  onRefresh,
}: GeneralTabProps) {
  const { t } = useTranslation("bare-metal/housing/general");

  if (loading) {
    return (
      <div className="housing-general-loading">
        <div className="housing-general-spinner"></div>
        <p>{t("loading")}</p>
      </div>
    );
  }

  if (!details) {
    return (
      <div className="housing-general-error">
        <p>{t("error")}</p>
        <button onClick={onRefresh} className="housing-general-btn-retry">
          {t("retry")}
        </button>
      </div>
    );
  }

  return (
    <div className="housing-general">
      {/* Info Banner */}
      <div className="housing-general-banner">
        <div className="housing-general-banner-icon">ℹ️</div>
        <div className="housing-general-banner-content">
          <h3>{t("info.title")}</h3>
          <p>{t("info.description")}</p>
        </div>
      </div>

      {/* Section Informations */}
      <div className="housing-general-section">
        <h2 className="housing-general-section-title">{t("section.info")}</h2>
        <div className="housing-general-card">
          <div className="housing-general-row">
            <span className="housing-general-label">{t("field.name")}</span>
            <span className="housing-general-value">{details.serviceName}</span>
          </div>
          <div className="housing-general-row">
            <span className="housing-general-label">{t("field.datacenter")}</span>
            <span className="housing-general-value">{details.datacenter}</span>
          </div>
          <div className="housing-general-row">
            <span className="housing-general-label">{t("field.rack")}</span>
            <span className="housing-general-value">{details.rack}</span>
          </div>
          {details.cooling && (
            <div className="housing-general-row">
              <span className="housing-general-label">Cooling</span>
              <span className="housing-general-value">{details.cooling}</span>
            </div>
          )}
        </div>
      </div>

      {/* Section Abonnement */}
      {serviceInfos && (
        <div className="housing-general-section">
          <h2 className="housing-general-section-title">{t("section.subscription")}</h2>
          <div className="housing-general-card">
            {serviceInfos.creation && (
              <div className="housing-general-row">
                <span className="housing-general-label">Création</span>
                <span className="housing-general-value">
                  {new Date(serviceInfos.creation).toLocaleDateString()}
                </span>
              </div>
            )}
            {serviceInfos.expiration && (
              <div className="housing-general-row">
                <span className="housing-general-label">{t("field.expiration")}</span>
                <span className="housing-general-value">
                  {new Date(serviceInfos.expiration).toLocaleDateString()}
                </span>
              </div>
            )}
            {serviceInfos.renewalType && (
              <div className="housing-general-row">
                <span className="housing-general-label">{t("field.renewal")}</span>
                <span className="housing-general-value">{serviceInfos.renewalType}</span>
              </div>
            )}
            {serviceInfos.status && (
              <div className="housing-general-row">
                <span className="housing-general-label">Statut</span>
                <span
                  className={`housing-general-badge ${
                    serviceInfos.status === "ok"
                      ? "housing-general-badge-success"
                      : "housing-general-badge-warning"
                  }`}
                >
                  {serviceInfos.status}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Options */}
      {details.options && details.options.length > 0 && (
        <div className="housing-general-section">
          <h2 className="housing-general-section-title">Options</h2>
          <div className="housing-general-card">
            <div className="housing-general-options">
              {details.options.map((option, idx) => (
                <span key={idx} className="housing-general-option-tag">
                  {option}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
