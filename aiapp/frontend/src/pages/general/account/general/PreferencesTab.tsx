// GENERAL / ACCOUNT / PROFILE / COMMUNICATIONS / PREFERENCES - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getPreferences, updatePreferences, CommPreferences } from "./PreferencesTab.service";
import "./PreferencesTab.css";

export function PreferencesTab() {
  const { t } = useTranslation("general/account");
  const [prefs, setPrefs] = useState<CommPreferences | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPreferences().then(setPrefs).finally(() => setLoading(false));
  }, []);

  const toggle = async (key: keyof CommPreferences) => {
    if (!prefs) return;
    const newValue = !prefs[key];
    setPrefs({ ...prefs, [key]: newValue });
    await updatePreferences({ [key]: newValue });
  };

  if (loading) return <div className="preferences-tab"><p>Chargement...</p></div>;

  return (
    <div className="preferences-tab">
      <h3>{t("comm.prefs.title", "Preferences de communication")}</h3>
      <div className="pref-item">
        <div><span className="pref-label">{t("comm.prefs.commercial", "Offres commerciales")}</span><p className="pref-desc">{t("comm.prefs.commercialDesc", "Recevoir les offres promotionnelles")}</p></div>
        <label className="toggle"><input type="checkbox" checked={prefs?.commercialEmails || false} onChange={() => toggle("commercialEmails")} /><span className="toggle-slider"></span></label>
      </div>
      <div className="pref-item">
        <div><span className="pref-label">{t("comm.prefs.newsletter", "Newsletter")}</span><p className="pref-desc">{t("comm.prefs.newsletterDesc", "Actualites et nouveautes OVHcloud")}</p></div>
        <label className="toggle"><input type="checkbox" checked={prefs?.newsletterEmails || false} onChange={() => toggle("newsletterEmails")} /><span className="toggle-slider"></span></label>
      </div>
      <div className="pref-item">
        <div><span className="pref-label">{t("comm.prefs.technical", "Notifications techniques")}</span><p className="pref-desc">{t("comm.prefs.technicalDesc", "Alertes et maintenances")}</p></div>
        <label className="toggle"><input type="checkbox" checked={prefs?.technicalEmails || false} onChange={() => toggle("technicalEmails")} /><span className="toggle-slider"></span></label>
      </div>
    </div>
  );
}

export default PreferencesTab;
