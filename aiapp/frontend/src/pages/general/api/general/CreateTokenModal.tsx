// GENERAL / API / TOKEN - CreateTokenModal
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "@/services/api";

interface CreateTokenModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface TokenFormData {
  applicationName: string;
  applicationDescription: string;
  accessRules: string;
  validity: string;
}

const VALIDITY_OPTIONS = [
  { value: "unlimited", label: "Illimité" },
  { value: "1day", label: "1 jour" },
  { value: "7days", label: "7 jours" },
  { value: "30days", label: "30 jours" },
  { value: "1year", label: "1 an" },
];

export function CreateTokenModal({ isOpen, onClose, onSuccess }: CreateTokenModalProps) {
  const { t } = useTranslation("general/api");
  const [formData, setFormData] = useState<TokenFormData>({
    applicationName: "",
    applicationDescription: "",
    accessRules: "GET /*",
    validity: "unlimited",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await ovhPost("/me/api/credential", {
        applicationName: formData.applicationName,
        applicationDescription: formData.applicationDescription,
        accessRules: formData.accessRules.split("\n").map((rule) => {
          const [method, path] = rule.trim().split(" ");
          return { method, path };
        }),
        validity: formData.validity,
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("token.create.error", "Erreur lors de la création"));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof TokenFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{t("token.create.title", "Créer un token API")}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="modal-error">{error}</div>}

            <div className="form-group">
              <label>{t("token.create.name", "Nom de l'application")}</label>
              <input
                type="text"
                value={formData.applicationName}
                onChange={(e) => handleChange("applicationName", e.target.value)}
                placeholder={t("token.create.namePlaceholder", "Mon application")}
                required
              />
            </div>

            <div className="form-group">
              <label>{t("token.create.description", "Description")}</label>
              <input
                type="text"
                value={formData.applicationDescription}
                onChange={(e) => handleChange("applicationDescription", e.target.value)}
                placeholder={t("token.create.descriptionPlaceholder", "Description de l'application")}
              />
            </div>

            <div className="form-group">
              <label>{t("token.create.accessRules", "Règles d'accès")}</label>
              <textarea
                value={formData.accessRules}
                onChange={(e) => handleChange("accessRules", e.target.value)}
                placeholder="GET /*&#10;POST /domain/*"
                rows={4}
              />
              <span className="form-hint">
                {t("token.create.accessRulesHint", "Une règle par ligne: METHOD /path")}
              </span>
            </div>

            <div className="form-group">
              <label>{t("token.create.validity", "Validité")}</label>
              <select
                value={formData.validity}
                onChange={(e) => handleChange("validity", e.target.value)}
              >
                {VALIDITY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {t(`token.create.validity.${opt.value}`, opt.label)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              {t("common.cancel", "Annuler")}
            </button>
            <button type="submit" className="btn-primary" disabled={loading || !formData.applicationName}>
              {loading ? t("common.creating", "Création...") : t("token.create.submit", "Créer le token")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTokenModal;
