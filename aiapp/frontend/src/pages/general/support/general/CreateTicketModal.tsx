// GENERAL / SUPPORT / GENERAL - CreateTicketModal
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "@/services/api";

interface CreateTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface TicketFormData {
  subject: string;
  body: string;
  category: string;
  serviceName: string;
  priority: string;
}

const CATEGORIES = [
  { value: "billing", label: "Facturation" },
  { value: "technical", label: "Technique" },
  { value: "commercial", label: "Commercial" },
  { value: "abuse", label: "Abus" },
  { value: "other", label: "Autre" },
];

const PRIORITIES = [
  { value: "low", label: "Basse" },
  { value: "medium", label: "Moyenne" },
  { value: "high", label: "Haute" },
];

export function CreateTicketModal({ isOpen, onClose, onSuccess }: CreateTicketModalProps) {
  const { t } = useTranslation("general/support/index");
  const [formData, setFormData] = useState<TicketFormData>({
    subject: "",
    body: "",
    category: "technical",
    serviceName: "",
    priority: "medium",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await ovhPost("/support/tickets", {
        subject: formData.subject,
        body: formData.body,
        category: formData.category,
        serviceName: formData.serviceName || undefined,
        priority: formData.priority,
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("ticket.create.error", "Erreur lors de la création"));
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof TicketFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{t("ticket.create.title", "Créer un ticket")}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="modal-error">{error}</div>}

            <div className="form-group">
              <label>{t("ticket.create.subject", "Sujet")} *</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => handleChange("subject", e.target.value)}
                placeholder={t("ticket.create.subjectPlaceholder", "Décrivez brièvement votre problème")}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>{t("ticket.create.category", "Catégorie")}</label>
                <select
                  value={formData.category}
                  onChange={(e) => handleChange("category", e.target.value)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {t(`ticket.categories.${cat.value}`, cat.label)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>{t("ticket.create.priority", "Priorité")}</label>
                <select
                  value={formData.priority}
                  onChange={(e) => handleChange("priority", e.target.value)}
                >
                  {PRIORITIES.map((p) => (
                    <option key={p.value} value={p.value}>
                      {t(`ticket.priorities.${p.value}`, p.label)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>{t("ticket.create.service", "Service concerné")}</label>
              <input
                type="text"
                value={formData.serviceName}
                onChange={(e) => handleChange("serviceName", e.target.value)}
                placeholder={t("ticket.create.servicePlaceholder", "ex: ns1234567.ip-12-34-56.eu")}
              />
              <span className="form-hint">
                {t("ticket.create.serviceHint", "Optionnel - nom du service concerné")}
              </span>
            </div>

            <div className="form-group">
              <label>{t("ticket.create.body", "Description")} *</label>
              <textarea
                value={formData.body}
                onChange={(e) => handleChange("body", e.target.value)}
                placeholder={t("ticket.create.bodyPlaceholder", "Décrivez votre problème en détail...")}
                rows={6}
                required
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              {t("common.cancel", "Annuler")}
            </button>
            <button type="submit" className="btn-primary" disabled={loading || !formData.subject || !formData.body}>
              {loading ? t("common.creating", "Création...") : t("ticket.create.submit", "Créer le ticket")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTicketModal;
