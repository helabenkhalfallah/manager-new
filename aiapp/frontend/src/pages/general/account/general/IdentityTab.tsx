// ============================================================
// IDENTITY TAB - Édition du profil utilisateur
// Styles: ./IdentityTab.css (préfixe .identity-)
// Service: ./IdentityTab.service.ts (ISOLÉ)
// Types: ../../account.types.ts (niveau NAV2 uniquement)
// ============================================================

import "./IdentityTab.css";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { OvhUser } from "../../../../account.types";
import * as identityService from "./IdentityTab.service";

// ============ TYPES LOCAUX ============

interface IdentityTabProps {
  user: OvhUser | null;
}

// ============ COMPOSANT ============

export function IdentityTab({ user }: IdentityTabProps) {
  const { t } = useTranslation("general/account/identity");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstname: "",
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    country: "",
    language: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        firstname: user.firstname || "",
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
        zip: user.zip || "",
        country: user.country || "",
        language: user.language || "",
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
    setSuccess(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await identityService.updateProfile({
        firstname: formData.firstname,
        name: formData.name,
        phone: formData.phone || undefined,
        address: formData.address || undefined,
        city: formData.city || undefined,
        zip: formData.zip || undefined,
      });
      setSuccess(t("success", "Profil mis à jour avec succès"));
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.updateFailed", "Erreur lors de la mise à jour"));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (user) {
      setFormData({
        firstname: user.firstname || "",
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
        zip: user.zip || "",
        country: user.country || "",
        language: user.language || "",
      });
    }
    setError(null);
    setSuccess(null);
  };

  return (
    <div className="identity-content">
      <div className="identity-header">
        <h2>{t("title", "Informations personnelles")}</h2>
        <p>{t("description", "Gérez vos informations d'identité")}</p>
      </div>

      <form onSubmit={handleSubmit} className="identity-form">
        {/* Section Identité */}
        <div className="identity-section">
          <h3>{t("sections.identity", "Identité")}</h3>

          <div className="identity-form-row">
            <div className="identity-form-group">
              <label htmlFor="identity-firstname">{t("fields.firstname", "Prénom")} *</label>
              <input
                type="text"
                id="identity-firstname"
                name="firstname"
                value={formData.firstname}
                onChange={handleChange}
                required
              />
            </div>
            <div className="identity-form-group">
              <label htmlFor="identity-name">{t("fields.name", "Nom")} *</label>
              <input
                type="text"
                id="identity-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="identity-form-group">
            <label htmlFor="identity-email">{t("fields.email", "Email")}</label>
            <input
              type="email"
              id="identity-email"
              name="email"
              value={formData.email}
              disabled
              className="identity-input-disabled"
            />
            <small>{t("hints.emailDisabled", "L'email ne peut pas être modifié ici")}</small>
          </div>

          <div className="identity-form-group">
            <label htmlFor="identity-phone">{t("fields.phone", "Téléphone")}</label>
            <input
              type="tel"
              id="identity-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+33612345678"
            />
          </div>
        </div>

        {/* Section Adresse */}
        <div className="identity-section">
          <h3>{t("sections.address", "Adresse")}</h3>

          <div className="identity-form-group">
            <label htmlFor="identity-address">{t("fields.address", "Adresse")}</label>
            <input
              type="text"
              id="identity-address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="123 rue Example"
            />
          </div>

          <div className="identity-form-row">
            <div className="identity-form-group">
              <label htmlFor="identity-zip">{t("fields.zip", "Code postal")}</label>
              <input
                type="text"
                id="identity-zip"
                name="zip"
                value={formData.zip}
                onChange={handleChange}
                placeholder="75001"
              />
            </div>
            <div className="identity-form-group">
              <label htmlFor="identity-city">{t("fields.city", "Ville")}</label>
              <input
                type="text"
                id="identity-city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Paris"
              />
            </div>
          </div>

          <div className="identity-form-group">
            <label htmlFor="identity-country">{t("fields.country", "Pays")}</label>
            <input
              type="text"
              id="identity-country"
              name="country"
              value={formData.country}
              disabled
              className="identity-input-disabled"
            />
            <small>{t("hints.countryDisabled", "Le pays ne peut pas être modifié")}</small>
          </div>
        </div>

        {/* Section Préférences */}
        <div className="identity-section">
          <h3>{t("sections.preferences", "Préférences")}</h3>

          <div className="identity-form-group">
            <label htmlFor="identity-language">{t("fields.language", "Langue")}</label>
            <input
              type="text"
              id="identity-language"
              name="language"
              value={formData.language}
              disabled
              className="identity-input-disabled"
            />
            <small>{t("hints.languageDisabled", "La langue peut être changée dans les préférences")}</small>
          </div>

          <div className="identity-form-group">
            <label>{t("fields.nichandle", "Identifiant client")}</label>
            <input
              type="text"
              value={user?.nichandle || ""}
              disabled
              className="identity-input-disabled"
            />
            <small>{t("hints.nichandleDisabled", "L'identifiant client ne peut pas être modifié")}</small>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <div className="identity-message identity-message-error">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="identity-message identity-message-success">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{success}</span>
          </div>
        )}

        {/* Actions */}
        <div className="identity-actions">
          <button
            type="button"
            className="identity-btn identity-btn-secondary"
            onClick={handleReset}
            disabled={loading}
          >
            {t("buttons.reset", "Réinitialiser")}
          </button>
          <button
            type="submit"
            className="identity-btn identity-btn-primary"
            disabled={loading}
          >
            {loading ? t("buttons.saving", "Enregistrement...") : t("buttons.save", "Enregistrer")}
          </button>
        </div>
      </form>
    </div>
  );
}
