// GENERAL / ACCOUNT / PROFILE / EXPERT - IamTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getIamSettings, updateIamSettings, IamSettings } from "./IamTab.service";
import "./IamTab.css";

export function IamTab() {
  const { t } = useTranslation("general/account");
  const [settings, setSettings] = useState<IamSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getIamSettings().then(setSettings).finally(() => setLoading(false));
  }, []);

  const handleToggle = async (key: keyof IamSettings) => {
    if (!settings) return;
    const newSettings = { ...settings, [key]: !settings[key] };
    setSettings(newSettings);
    await updateIamSettings({ [key]: newSettings[key] });
  };

  if (loading) return <div className="iam-tab"><p>Chargement...</p></div>;
  if (!settings) return <div className="iam-tab"><p>Erreur de chargement</p></div>;

  return (
    <div className="iam-tab">
      <h3>{t("account.iam.title", "Gestion IAM")}</h3>
      <div className="iam-settings">
        <h4>{t("account.iam.settings", "Paramètres IAM")}</h4>
        <div className="iam-option">
          <div>
            <div className="iam-option-label">{t("account.iam.identities", "Identités")}</div>
            <div className="iam-option-desc">{t("account.iam.identitiesDesc", "Gérer les utilisateurs et groupes")}</div>
          </div>
          <div
            className={"iam-toggle" + (settings.identitiesEnabled ? " active" : "")}
            onClick={() => handleToggle("identitiesEnabled")}
          />
        </div>
        <div className="iam-option">
          <div>
            <div className="iam-option-label">{t("account.iam.policies", "Politiques")}</div>
            <div className="iam-option-desc">{t("account.iam.policiesDesc", "Définir les règles d'accès")}</div>
          </div>
          <div
            className={"iam-toggle" + (settings.policiesEnabled ? " active" : "")}
            onClick={() => handleToggle("policiesEnabled")}
          />
        </div>
        <div className="iam-option">
          <div>
            <div className="iam-option-label">{t("account.iam.resourceGroups", "Groupes de ressources")}</div>
            <div className="iam-option-desc">{t("account.iam.resourceGroupsDesc", "Organiser les ressources par groupe")}</div>
          </div>
          <div
            className={"iam-toggle" + (settings.resourceGroupsEnabled ? " active" : "")}
            onClick={() => handleToggle("resourceGroupsEnabled")}
          />
        </div>
      </div>
      <a href="/iam" className="iam-link">{t("account.iam.goToIam", "Accéder à la console IAM →")}</a>
    </div>
  );
}

export default IamTab;
