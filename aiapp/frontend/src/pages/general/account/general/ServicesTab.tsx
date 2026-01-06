// GENERAL / ACCOUNT / PROFILE / CONTACTS / SERVICES - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getServiceContacts, ServiceContact } from "./ServicesTab.service";
import "./ServicesTab.css";

export function ServicesTab() {
  const { t } = useTranslation("general/account");
  const [contacts, setContacts] = useState<ServiceContact[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServiceContacts().then(setContacts).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="services-tab"><p>Chargement...</p></div>;

  return (
    <div className="services-tab">
      <h3>{t("contacts.services.title", "Contacts par service")}</h3>
      {contacts.length === 0 ? (
        <p>{t("contacts.services.empty", "Aucun service")}</p>
      ) : (
        <table className="services-table">
          <thead>
            <tr>
              <th>{t("contacts.service", "Service")}</th>
              <th>{t("contacts.admin", "Admin")}</th>
              <th>{t("contacts.tech", "Tech")}</th>
              <th>{t("contacts.billing", "Facturation")}</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((c) => (
              <tr key={c.serviceName}>
                <td>{c.serviceName}</td>
                <td>{c.adminContact}</td>
                <td>{c.techContact}</td>
                <td>{c.billingContact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ServicesTab;
