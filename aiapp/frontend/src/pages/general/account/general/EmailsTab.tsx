// GENERAL / ACCOUNT / PROFILE / COMMUNICATIONS / EMAILS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getEmails, Email } from "./EmailsTab.service";
import "./EmailsTab.css";

export function EmailsTab() {
  const { t } = useTranslation("general/account");
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEmails().then(setEmails).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="emails-tab"><p>Chargement...</p></div>;

  return (
    <div className="emails-tab">
      <h3>{t("comm.emails.title", "Historique des emails")}</h3>
      {emails.length === 0 ? (
        <p>{t("comm.emails.empty", "Aucun email")}</p>
      ) : (
        <div className="emails-list">
          {emails.map((email) => (
            <div key={email.id} className={"email-item" + (email.read ? "" : " unread")}>
              <span className="email-subject">{email.subject}</span>
              <span className="email-type">{email.type}</span>
              <span className="email-date">{email.date}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmailsTab;
