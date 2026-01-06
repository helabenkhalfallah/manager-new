// ============================================================
// PRIVATE-CLOUD / STORAGE / GENERAL - Tab General
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getNasHaDetails, NasHaDetails } from "./GeneralTab.service";
import "./GeneralTab.css";

interface GeneralTabProps {
  serviceId: string;
}

export function GeneralTab({ serviceId }: GeneralTabProps) {
  const { t } = useTranslation("private-cloud/storage/general");
  const [details, setDetails] = useState<NasHaDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (serviceId) {
      getNasHaDetails(serviceId)
        .then(setDetails)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [serviceId]);

  if (loading) {
    return <div className="general-loading">{t("loading", "Chargement...")}</div>;
  }

  if (!details) {
    return <div className="general-error">{t("error", "Erreur de chargement")}</div>;
  }

  return (
    <div className="general-tab">
      <div className="info-grid">
        <div className="info-card">
          <h3>{t("info.service", "Service")}</h3>
          <dl>
            <dt>{t("info.name", "Nom")}</dt>
            <dd>{details.serviceName}</dd>
            <dt>{t("info.ip", "Adresse IP")}</dt>
            <dd>{details.ip}</dd>
            <dt>{t("info.datacenter", "Datacenter")}</dt>
            <dd>{details.datacenter}</dd>
          </dl>
        </div>

        <div className="info-card">
          <h3>{t("info.storage", "Stockage")}</h3>
          <dl>
            <dt>{t("info.capacity", "Capacité")}</dt>
            <dd>{details.zpoolSize} Go</dd>
            <dt>{t("info.used", "Utilisé")}</dt>
            <dd>{details.zpoolCapacity}%</dd>
            <dt>{t("info.protocol", "Protocole")}</dt>
            <dd>{details.protocol}</dd>
          </dl>
        </div>

        <div className="info-card">
          <h3>{t("info.partitions", "Partitions")}</h3>
          <div className="partition-count">{details.partitionCount}</div>
          <p>{t("info.partitionsDesc", "partitions configurées")}</p>
        </div>
      </div>
    </div>
  );
}

export default GeneralTab;
