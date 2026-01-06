// GENERAL / ACCOUNT / PROFILE / CONTACTS / RECEIVED - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getReceivedRequests, acceptRequest, refuseRequest, ContactRequest } from "./ReceivedTab.service";
import "./ReceivedTab.css";

export function ReceivedTab() {
  const { t } = useTranslation("general/account");
  const [requests, setRequests] = useState<ContactRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getReceivedRequests().then(setRequests);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, []);

  const handleAccept = async (id: string) => {
    await acceptRequest(id);
    refresh();
  };

  const handleRefuse = async (id: string) => {
    await refuseRequest(id);
    refresh();
  };

  if (loading) return <div className="received-tab"><p>Chargement...</p></div>;

  return (
    <div className="received-tab">
      <h3>{t("contacts.received.title", "Demandes recues")}</h3>
      {requests.length === 0 ? (
        <p>{t("contacts.received.empty", "Aucune demande")}</p>
      ) : (
        <div className="requests-list">
          {requests.filter((r) => r.status === "pending").map((req) => (
            <div key={req.id} className="request-item">
              <div className="request-info">
                <span className="request-from">{req.fromNic}</span>
                <span className="request-service">{req.serviceName} - {req.type}</span>
              </div>
              <div className="request-actions">
                <button className="btn-accept" onClick={() => handleAccept(req.id)}>{t("accept", "Accepter")}</button>
                <button className="btn-refuse" onClick={() => handleRefuse(req.id)}>{t("refuse", "Refuser")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ReceivedTab;
