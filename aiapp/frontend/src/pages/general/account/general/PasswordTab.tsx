// GENERAL / ACCOUNT / PROFILE / IDENTITY / PASSWORD - Tab
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { changePassword } from "./PasswordTab.service";
import "./PasswordTab.css";

export function PasswordTab() {
  const { t } = useTranslation("general/account");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError(t("password.mismatch", "Les mots de passe ne correspondent pas"));
      return;
    }
    try {
      await changePassword(currentPassword, newPassword);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setError("");
    } catch {
      setError(t("password.error", "Erreur lors du changement"));
    }
  };

  return (
    <div className="password-tab">
      <h3>{t("password.title", "Mot de passe")}</h3>
      <form className="password-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>{t("password.current", "Mot de passe actuel")}</label>
          <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
        </div>
        <div className="form-group">
          <label>{t("password.new", "Nouveau mot de passe")}</label>
          <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
          <p className="password-rules">{t("password.rules", "Min. 8 caracteres, 1 majuscule, 1 chiffre")}</p>
        </div>
        <div className="form-group">
          <label>{t("password.confirm", "Confirmer")}</label>
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" className="btn-primary">{t("password.change", "Changer")}</button>
      </form>
    </div>
  );
}

export default PasswordTab;
