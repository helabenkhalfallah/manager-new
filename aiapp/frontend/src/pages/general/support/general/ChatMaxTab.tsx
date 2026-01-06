// GENERAL / SUPPORT / GENERAL - ChatMaxTab
import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./ChatMaxTab.css";

export function ChatMaxTab() {
  const { t } = useTranslation("general/support/index");
  const [chatOpen, setChatOpen] = useState(false);

  const handleOpenChat = () => {
    window.open("https://help.ovhcloud.com/csm?id=csm_chat", "_blank");
    setChatOpen(true);
  };

  return (
    <div className="chatmax-tab">
      <div className="chatmax-header">
        <h3>{t("chat.title", "Chat Max")}</h3>
        <p>{t("chat.description", "Discutez en temps réel avec un conseiller OVHcloud")}</p>
      </div>

      <div className="chatmax-availability">
        <div className="chatmax-status">
          <span className="chatmax-status-dot available"></span>
          <span>{t("chat.available", "Chat disponible")}</span>
        </div>
        <p className="chatmax-hours">
          {t("chat.hours", "Du lundi au vendredi, 9h-18h (heure de Paris)")}
        </p>
      </div>

      <div className="chatmax-features">
        <h4>{t("chat.features.title", "Avantages du Chat Max")}</h4>
        <ul>
          <li>{t("chat.features.instant", "Réponse instantanée")}</li>
          <li>{t("chat.features.expert", "Conseillers experts OVHcloud")}</li>
          <li>{t("chat.features.history", "Historique des conversations")}</li>
          <li>{t("chat.features.files", "Partage de fichiers possible")}</li>
        </ul>
      </div>

      <div className="chatmax-actions">
        <button className="btn-primary" onClick={handleOpenChat}>
          {t("chat.start", "Démarrer un chat")}
        </button>
        {chatOpen && (
          <p className="chatmax-note">
            {t("chat.opened", "Le chat a été ouvert dans un nouvel onglet")}
          </p>
        )}
      </div>

      <div className="chatmax-note-box">
        <p>
          {t("chat.note", "Le Chat Max est disponible selon votre niveau de support. Consultez votre contrat pour plus d'informations.")}
        </p>
      </div>
    </div>
  );
}
