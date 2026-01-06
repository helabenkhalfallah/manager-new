// ============================================================
// MODAL - Create Office 365 Tenant
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhApi } from "../../../../services/api";
import "./CreateTenantModal.css";

interface CreateTenantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface CreateTenantData {
  tenantName: string;
  adminEmail: string;
  plan: OfficePlan;
}

type OfficePlan = "business" | "proPlus" | "enterprise";

const OFFICE_PLANS: { id: OfficePlan; label: string; description: string }[] = [
  { id: "business", label: "Microsoft 365 Business", description: "Pour les PME (jusqu'a 300 utilisateurs)" },
  { id: "proPlus", label: "Microsoft 365 Apps", description: "Applications Office sans Exchange" },
  { id: "enterprise", label: "Microsoft 365 Enterprise", description: "Pour les grandes organisations" },
];

/** Modal de creation d'un tenant Office 365. */
export function CreateTenantModal({ isOpen, onClose, onSuccess }: CreateTenantModalProps) {
  const { t } = useTranslation("licence/office");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [tenantName, setTenantName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [plan, setPlan] = useState<OfficePlan>("business");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!tenantName.trim()) {
      setError(t("createTenant.errors.tenantNameRequired", "Le nom du tenant est requis"));
      return;
    }

    if (!adminEmail.trim() || !adminEmail.includes("@")) {
      setError(t("createTenant.errors.adminEmailInvalid", "L'email administrateur est invalide"));
      return;
    }

    setLoading(true);
    try {
      await ovhApi.post<void>("/license/office", {
        tenantName: tenantName.trim(),
        adminEmail: adminEmail.trim(),
        plan,
      });
      onSuccess();
      handleClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("createTenant.errors.generic", "Une erreur est survenue"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setTenantName("");
    setAdminEmail("");
    setPlan("business");
    setError(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="office-modal-overlay" onClick={handleClose}>
      <div className="office-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="office-modal-header">
          <h2 className="office-modal-title">{t("createTenant.title", "Creer un tenant Office 365")}</h2>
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

            {/* Tenant name */}
            <div className="office-form-group">
              <label className="office-form-label">{t("createTenant.fields.tenantName", "Nom du tenant")}</label>
              <input
                type="text"
                className="office-form-input"
                value={tenantName}
                onChange={(e) => setTenantName(e.target.value)}
                placeholder={t("createTenant.placeholders.tenantName", "mon-entreprise")}
                disabled={loading}
              />
              <p className="office-form-hint">{t("createTenant.hints.tenantName", "Ce nom sera utilise pour identifier votre organisation")}</p>
            </div>

            {/* Admin email */}
            <div className="office-form-group">
              <label className="office-form-label">{t("createTenant.fields.adminEmail", "Email administrateur")}</label>
              <input
                type="email"
                className="office-form-input"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder={t("createTenant.placeholders.adminEmail", "admin@exemple.com")}
                disabled={loading}
              />
              <p className="office-form-hint">{t("createTenant.hints.adminEmail", "L'administrateur recevra les informations de connexion")}</p>
            </div>

            {/* Plan selection */}
            <div className="office-form-group">
              <label className="office-form-label">{t("createTenant.fields.plan", "Offre Microsoft 365")}</label>
              <div className="office-plan-grid">
                {OFFICE_PLANS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`office-plan-btn ${plan === p.id ? "selected" : ""}`}
                    onClick={() => setPlan(p.id)}
                    disabled={loading}
                  >
                    <span className="office-plan-name">{p.label}</span>
                    <span className="office-plan-desc">{p.description}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="office-modal-footer">
            <button type="button" className="office-btn-cancel" onClick={handleClose} disabled={loading}>
              {t("common.cancel", "Annuler")}
            </button>
            <button type="submit" className="office-btn-confirm" disabled={loading || !tenantName.trim() || !adminEmail.trim()}>
              {loading ? t("common.creating", "Creation...") : t("createTenant.submit", "Creer le tenant")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTenantModal;
