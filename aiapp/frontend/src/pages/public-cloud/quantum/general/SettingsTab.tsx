// PUBLIC-CLOUD / QUANTUM / SETTINGS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getQuantumSettings, updateQuantumSettings, QuantumSettings } from "./SettingsTab.service";
import "./SettingsTab.css";

interface Props {
  projectId: string;
}

export function SettingsTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/quantum");
  const [settings, setSettings] = useState<QuantumSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getQuantumSettings(projectId).then(setSettings).finally(() => setLoading(false));
  }, [projectId]);

  const handleSave = async () => {
    if (settings) {
      await updateQuantumSettings(projectId, settings);
      alert(t("settings.saved", "Paramètres sauvegardés"));
    }
  };

  const toggleSetting = (key: keyof QuantumSettings) => {
    if (settings && typeof settings[key] === "boolean") {
      setSettings({ ...settings, [key]: !settings[key] });
    }
  };

  if (loading) return <div className="quantum-settings-tab"><p>Chargement...</p></div>;
  if (!settings) return <div className="quantum-settings-tab"><p>Erreur de chargement</p></div>;

  return (
    <div className="quantum-settings-tab">
      <h3>{t("settings.title", "Paramètres Quantum")}</h3>
      <div className="settings-section">
        <h4>{t("settings.general", "Général")}</h4>
        <div className="setting-row">
          <div className="setting-label">
            <span>{t("settings.defaultProvider", "Fournisseur par défaut")}</span>
          </div>
          <div className="setting-control">
            <select value={settings.defaultProvider} onChange={(e) => setSettings({ ...settings, defaultProvider: e.target.value as QuantumSettings["defaultProvider"] })}>
              <option value="quandela">Quandela</option>
              <option value="ibm">IBM Quantum</option>
              <option value="pasqal">Pasqal</option>
            </select>
          </div>
        </div>
      </div>
      <div className="settings-section">
        <h4>{t("settings.automation", "Automatisation")}</h4>
        <div className="setting-row">
          <div className="setting-label">
            <span>{t("settings.autoShutdown", "Arrêt automatique")}</span>
            <small>{t("settings.autoShutdownDesc", "Arrêter les notebooks inactifs")}</small>
          </div>
          <div className={"setting-toggle" + (settings.autoShutdownEnabled ? " active" : "")} onClick={() => toggleSetting("autoShutdownEnabled")} />
        </div>
        {settings.autoShutdownEnabled && (
          <div className="setting-row">
            <div className="setting-label">
              <span>{t("settings.shutdownAfter", "Arrêter après (minutes)")}</span>
            </div>
            <div className="setting-control">
              <input type="number" value={settings.autoShutdownMinutes} onChange={(e) => setSettings({ ...settings, autoShutdownMinutes: parseInt(e.target.value) || 60 })} />
            </div>
          </div>
        )}
      </div>
      <div className="settings-section">
        <h4>{t("settings.notifications", "Notifications")}</h4>
        <div className="setting-row">
          <div className="setting-label">
            <span>{t("settings.enableNotifications", "Activer les notifications")}</span>
          </div>
          <div className={"setting-toggle" + (settings.notificationsEnabled ? " active" : "")} onClick={() => toggleSetting("notificationsEnabled")} />
        </div>
        <div className="setting-row">
          <div className="setting-label">
            <span>{t("settings.creditAlert", "Alerte crédits (seuil)")}</span>
          </div>
          <div className="setting-control">
            <input type="number" value={settings.creditAlertThreshold} onChange={(e) => setSettings({ ...settings, creditAlertThreshold: parseInt(e.target.value) || 100 })} />
          </div>
        </div>
      </div>
      <button className="btn-save" onClick={handleSave}>{t("settings.save", "Sauvegarder")}</button>
    </div>
  );
}

export default SettingsTab;
