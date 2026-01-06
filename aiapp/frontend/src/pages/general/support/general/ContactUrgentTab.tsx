// GENERAL / SUPPORT / GENERAL - ContactUrgentTab
import { useTranslation } from "react-i18next";
import "./ContactUrgentTab.css";

export function ContactUrgentTab() {
  const { t } = useTranslation("general/support/index");

  const emergencyContacts = [
    {
      region: t("urgent.regions.france", "France"),
      phone: "+33 9 72 10 10 07",
      hours: t("urgent.hours.24h", "24h/24 - 7j/7"),
    },
    {
      region: t("urgent.regions.europe", "Europe"),
      phone: "+33 9 72 10 10 07",
      hours: t("urgent.hours.24h", "24h/24 - 7j/7"),
    },
    {
      region: t("urgent.regions.canada", "Canada"),
      phone: "+1 855 684 5463",
      hours: t("urgent.hours.24h", "24h/24 - 7j/7"),
    },
  ];

  return (
    <div className="contact-urgent-tab">
      <div className="urgent-warning">
        <div className="urgent-warning-icon">⚠️</div>
        <div>
          <h3>{t("urgent.warning.title", "Contact d'urgence")}</h3>
          <p>
            {t("urgent.warning.description", "Ce canal est réservé aux incidents critiques impactant la production. Pour les demandes non urgentes, utilisez le système de tickets.")}
          </p>
        </div>
      </div>

      <div className="urgent-criteria">
        <h4>{t("urgent.criteria.title", "Critères d'urgence")}</h4>
        <ul>
          <li>{t("urgent.criteria.item1", "Panne totale de service en production")}</li>
          <li>{t("urgent.criteria.item2", "Incident de sécurité majeur")}</li>
          <li>{t("urgent.criteria.item3", "Perte de données critique")}</li>
          <li>{t("urgent.criteria.item4", "Infrastructure inaccessible")}</li>
        </ul>
      </div>

      <div className="urgent-contacts">
        <h4>{t("urgent.contacts.title", "Numéros d'urgence")}</h4>
        <div className="urgent-contacts-grid">
          {emergencyContacts.map((contact, index) => (
            <div key={index} className="urgent-contact-card">
              <div className="urgent-contact-region">{contact.region}</div>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="urgent-contact-phone">
                {contact.phone}
              </a>
              <div className="urgent-contact-hours">{contact.hours}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="urgent-alternative">
        <h4>{t("urgent.alternative.title", "Alternative")}</h4>
        <p>
          {t("urgent.alternative.description", "Vous pouvez également créer un ticket avec priorité haute depuis le centre d'aide OVHcloud.")}
        </p>
        <a
          href="https://help.ovhcloud.com/csm?id=csm_get_help"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          {t("urgent.alternative.button", "Créer un ticket urgent")}
        </a>
      </div>
    </div>
  );
}
