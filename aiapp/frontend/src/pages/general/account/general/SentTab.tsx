// GENERAL / ACCOUNT / PROFILE / CONTACTS / SENT - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSentRequests, cancelRequest, SentRequest } from "./SentTab.service";
import "./SentTab.css";

export function SentTab() {
  const { t } = useTranslation("general/account");
  const [requests, setRequests] = useState<SentRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getSentRequests().then(setRequests);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id: string) => {
    await cancelRequest(id);
    refresh();
  };

  if (loading) return <div className="sent-tab"><p>Chargement...</p></div>;

  return (
    <div className="sent-tab">
      <h3>{t("contacts.sent.title", "Demandes envoyees")}</h3>
      {requests.length === 0 ? (
        <p>{t("contacts.sent.empty", "Aucune demande")}</p>
      ) : (
        <div className="sent-list">
          {requests.map((req) => (
            <div key={req.id} className="sent-item">
              <div className="sent-info">
                <span className="sent-to">{req.toNic}</span>
                <span className="sent-service">{req.serviceName} - {req.type}</span>
              </div>
              <span className={"status-badge " + req.status}>{req.status}</span>
              {req.status === "pending" && (
                <button className="btn-cancel" onClick={() => handleCancel(req.id)}>{t("cancel", "Annuler")}</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SentTab;
