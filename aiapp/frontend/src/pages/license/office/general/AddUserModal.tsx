// ============================================================
// MODAL - Add User to Office 365 Tenant
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhApi } from "../../../../services/api";
import "./AddUserModal.css";

interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  tenantId: string;
  onSuccess: () => void;
}

interface AddUserData {
  email: string;
  firstName: string;
  lastName: string;
  licenseType: OfficeLicenseType;
}

type OfficeLicenseType = "business" | "businessEssentials" | "businessPremium" | "proPlus" | "enterpriseE1" | "enterpriseE3" | "enterpriseE5";

const LICENSE_TYPES: { id: OfficeLicenseType; label: string }[] = [
  { id: "business", label: "Microsoft 365 Business Basic" },
  { id: "businessEssentials", label: "Microsoft 365 Business Standard" },
  { id: "businessPremium", label: "Microsoft 365 Business Premium" },
  { id: "proPlus", label: "Microsoft 365 Apps for Business" },
  { id: "enterpriseE1", label: "Microsoft 365 E1" },
  { id: "enterpriseE3", label: "Microsoft 365 E3" },
  { id: "enterpriseE5", label: "Microsoft 365 E5" },
];

/** Modal d'ajout d'un utilisateur a un tenant Office 365. */
export function AddUserModal({ isOpen, onClose, tenantId, onSuccess }: AddUserModalProps) {
  const { t } = useTranslation("licence/office");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [licenseType, setLicenseType] = useState<OfficeLicenseType>("business");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!firstName.trim()) {
      setError(t("addUser.errors.firstNameRequired", "Le prenom est requis"));
      return;
    }

    if (!lastName.trim()) {
      setError(t("addUser.errors.lastNameRequired", "Le nom est requis"));
      return;
    }

    if (!email.trim() || !email.includes("@")) {
      setError(t("addUser.errors.emailInvalid", "L'email est invalide"));
      return;
    }

    setLoading(true);
    try {
      await ovhApi.post<void>(`/license/office/${tenantId}/user`, {
        activationEmail: email.trim(),
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        licence: licenseType,
      });
      onSuccess();
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("addUser.errors.generic", "Une erreur est survenue"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setEmail("");
    setFirstName("");
    setLastName("");
    setLicenseType("business");
    setError(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="office-modal-overlay" onClick={handleClose}>
      <div className="office-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="office-modal-header">
          <h2 className="office-modal-title">{t("addUser.title", "Ajouter un utilisateur")}</h2>
          <button className="office-modal-close" onClick={handleClose}>x</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="office-modal-body">
            {error && (
              <div className="office-modal-error">
                <span className="office-error-icon">!</span>
                {error}
              </div>
            )}

            {/* First name + Last name */}
            <div className="office-form-row">
              <div className="office-form-group">
                <label className="office-form-label">{t("addUser.fields.firstName", "Prenom")}</label>
                <input
                  type="text"
                  className="office-form-input"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder={t("addUser.placeholders.firstName", "Jean")}
                  disabled={loading}
                />
              </div>
              <div className="office-form-group">
                <label className="office-form-label">{t("addUser.fields.lastName", "Nom")}</label>
                <input
                  type="text"
                  className="office-form-input"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder={t("addUser.placeholders.lastName", "Dupont")}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Email */}
            <div className="office-form-group">
              <label className="office-form-label">{t("addUser.fields.email", "Email d'activation")}</label>
              <input
                type="email"
                className="office-form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("addUser.placeholders.email", "utilisateur@exemple.com")}
                disabled={loading}
              />
              <p className="office-form-hint">{t("addUser.hints.email", "L'utilisateur recevra ses identifiants a cette adresse")}</p>
            </div>

            {/* License type */}
            <div className="office-form-group">
              <label className="office-form-label">{t("addUser.fields.licenseType", "Type de licence")}</label>
              <select
                className="office-form-select"
                value={licenseType}
                onChange={(e) => setLicenseType(e.target.value as OfficeLicenseType)}
                disabled={loading}
              >
                {LICENSE_TYPES.map((lic) => (
                  <option key={lic.id} value={lic.id}>
                    {lic.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="office-modal-footer">
            <button type="button" className="office-btn-cancel" onClick={handleClose} disabled={loading}>
              {t("common.cancel", "Annuler")}
            </button>
            <button
              type="submit"
              className="office-btn-confirm"
              disabled={loading || !firstName.trim() || !lastName.trim() || !email.trim()}
            >
              {loading ? t("common.adding", "Ajout...") : t("addUser.submit", "Ajouter l'utilisateur")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddUserModal;
