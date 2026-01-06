// ============================================================
// NETWORK / ANTI-DDOS-GAME / PROFILS - Tab Profils
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./ProfilesTab.css";

interface ProfilesTabProps {
  ipId: string;
}

const GAME_PROFILES = [
  { id: "minecraft", name: "Minecraft", ports: "25565" },
  { id: "ark", name: "ARK: Survival", ports: "7777-7778, 27015" },
  { id: "cs2", name: "Counter-Strike 2", ports: "27015-27020" },
  { id: "rust", name: "Rust", ports: "28015-28016" },
  { id: "fivem", name: "FiveM (GTA V)", ports: "30120" },
  { id: "valheim", name: "Valheim", ports: "2456-2458" },
  { id: "terraria", name: "Terraria", ports: "7777" },
  { id: "custom", name: "Custom", ports: "Custom" },
];

export function ProfilesTab({ ipId }: ProfilesTabProps) {
  const { t } = useTranslation("network/anti-ddos-game/profils");
  const [selectedProfile, setSelectedProfile] = useState("minecraft");

  if (!ipId) {
    return (
      <div className="profils-tab">
        <p className="info-text">{t("selectIp", "Sélectionnez une IP pour configurer son profil.")}</p>
      </div>
    );
  }

  return (
    <div className="profils-tab">
      <h3>{t("title", "Profils de jeu")}</h3>
      <p className="info-text">{t("description", "Sélectionnez le profil correspondant à votre serveur de jeu.")}</p>

      <div className="profiles-grid">
        {GAME_PROFILES.map((profile) => (
          <button
            key={profile.id}
            className={`profile-card ${selectedProfile === profile.id ? "selected" : ""}`}
            onClick={() => setSelectedProfile(profile.id)}
          >
            <span className="profile-name">{profile.name}</span>
            <span className="profile-ports">Ports: {profile.ports}</span>
          </button>
        ))}
      </div>

      <div className="profile-actions">
        <button className="btn-primary">{t("actions.apply", "Appliquer le profil")}</button>
      </div>
    </div>
  );
}

export default ProfilesTab;
