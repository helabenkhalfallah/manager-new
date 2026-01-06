// GENERAL / ACCOUNT / PROFILE / COMMUNICATIONS / GDPR - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getGdprRequests, requestDataExport, requestDataDeletion, GdprRequest } from "./GdprTab.service";
import "./GdprTab.css";

export function GdprTab() {
  const { t } = useTranslation("general/account");
  const [requests, setRequests] = useState<GdprRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getGdprRequests().then(setRequests);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, []);

  const handleExport = async () => {
    await requestDataExport();
    refresh();
  };

  if (loading) return <div className="gdpr-tab"><p>Chargement...</p></div>;

  return (
    <div className="gdpr-tab">
      <h3>{t("gdpr.title", "RGPD - Mes donnees")}</h3>
      <div className="gdpr-section">
        <h4>{t("gdpr.export.title", "Exporter mes donnees")}</h4>
        <p>{t("gdpr.export.desc", "Telechargez une copie de toutes vos donnees personnelles")}</p>
        <button className="btn-primary" onClick={handleExport}>{t("gdpr.export.btn", "Demander l'export")}</button>
      </div>
      <div className="gdpr-section">
        <h4>{t("gdpr.delete.title", "Supprimer mon compte")}</h4>
        <p>{t("gdpr.delete.desc", "Cette action est irreversible. Tous vos services seront resilies.")}</p>
        <button className="btn-danger" onClick={requestDataDeletion}>{t("gdpr.delete.btn", "Supprimer")}</button>
      </div>
      {requests.length > 0 && (
        <div className="requests-history">
          <h4>{t("gdpr.history", "Historique des demandes")}</h4>
          {requests.map((req) => (
            <div key={req.id} className="request-item">
              <span>{req.type} - {req.status}</span>
              <span>{req.date}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GdprTab;
