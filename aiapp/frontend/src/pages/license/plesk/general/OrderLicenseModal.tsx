// LICENCE / PLESK / GENERAL - OrderLicenseModal
// ============================================================
// PLESK ORDER LICENSE MODAL - Modale de commande nouvelle licence
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPost } from "@/services/api";
import type { PleskOption } from "../plesk.types";

interface OrderLicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function OrderLicenseModal({ isOpen, onClose, onSuccess }: OrderLicenseModalProps) {
  const { t } = useTranslation("licence/plesk");
  const { t: tCommon } = useTranslation("common");

  const [step, setStep] = useState<"form" | "confirm" | "success">("form");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form fields
  const [ip, setIp] = useState("");
  const [version, setVersion] = useState("PLESK_12");
  const [domainNumber, setDomainNumber] = useState("10");

  const versions: PleskOption[] = [
    { label: "Plesk 12", version: "PLESK_12" },
    { label: "Plesk 17", version: "PLESK_17" },
    { label: "Plesk 18", version: "PLESK_18" },
    { label: "Plesk Obsidian", version: "PLESK_OBSIDIAN" },
  ];

  const domainOptions = ["10", "30", "100", "300", "unlimited"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!ip.trim()) {
      setError(t("order.errors.ipRequired"));
      return;
    }

    // IP validation
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(ip)) {
      setError(t("order.errors.ipInvalid"));
      return;
    }

    setStep("confirm");
  };

  const handleConfirm = async () => {
    setLoading(true);
    setError(null);

    try {
      await ovhPost("/order/license/plesk/new", {
        ip,
        version,
        domainNumber: domainNumber === "unlimited" ? null : parseInt(domainNumber, 10),
      });
      setStep("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("order.errors.generic"));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep("form");
    setIp("");
    setVersion("PLESK_12");
    setDomainNumber("10");
    setError(null);
    onClose();
  };

  const handleSuccessClose = () => {
    handleClose();
    onSuccess();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{t("order.title")}</h2>
          <button className="modal-close" onClick={handleClose}>
            &times;
          </button>
        </div>

        <div className="modal-body">
          {step === "form" && (
            <form onSubmit={handleSubmit}>
              {error && <div className="modal-error">{error}</div>}

              <div className="modal-form-group">
                <label htmlFor="order-ip">{t("order.fields.ip")}</label>
                <input
                  id="order-ip"
                  type="text"
                  value={ip}
                  onChange={(e) => setIp(e.target.value)}
                  placeholder="192.168.1.1"
                  className="modal-input"
                />
                <span className="modal-hint">{t("order.hints.ip")}</span>
              </div>

              <div className="modal-form-group">
                <label htmlFor="order-version">{t("order.fields.version")}</label>
                <select
                  id="order-version"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  className="modal-select"
                >
                  {versions.map((v) => (
                    <option key={v.version} value={v.version}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="modal-form-group">
                <label htmlFor="order-domains">{t("order.fields.domainNumber")}</label>
                <select
                  id="order-domains"
                  value={domainNumber}
                  onChange={(e) => setDomainNumber(e.target.value)}
                  className="modal-select"
                >
                  {domainOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === "unlimited" ? t("order.domainUnlimited") : opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="modal-actions">
                <button type="button" className="modal-btn modal-btn-outline" onClick={handleClose}>
                  {tCommon("actions.cancel")}
                </button>
                <button type="submit" className="modal-btn modal-btn-primary">
                  {t("order.actions.continue")}
                </button>
              </div>
            </form>
          )}

          {step === "confirm" && (
            <div className="modal-confirm">
              <p>{t("order.confirmMessage")}</p>

              <div className="modal-summary">
                <div className="modal-summary-item">
                  <span className="modal-summary-label">{t("order.fields.ip")}</span>
                  <span className="modal-summary-value">{ip}</span>
                </div>
                <div className="modal-summary-item">
                  <span className="modal-summary-label">{t("order.fields.version")}</span>
                  <span className="modal-summary-value">
                    {versions.find((v) => v.version === version)?.label || version}
                  </span>
                </div>
                <div className="modal-summary-item">
                  <span className="modal-summary-label">{t("order.fields.domainNumber")}</span>
                  <span className="modal-summary-value">
                    {domainNumber === "unlimited" ? t("order.domainUnlimited") : domainNumber}
                  </span>
                </div>
              </div>

              {error && <div className="modal-error">{error}</div>}

              <div className="modal-actions">
                <button
                  type="button"
                  className="modal-btn modal-btn-outline"
                  onClick={() => setStep("form")}
                  disabled={loading}
                >
                  {tCommon("actions.back")}
                </button>
                <button
                  type="button"
                  className="modal-btn modal-btn-primary"
                  onClick={handleConfirm}
                  disabled={loading}
                >
                  {loading ? tCommon("loading") : t("order.actions.confirm")}
                </button>
              </div>
            </div>
          )}

          {step === "success" && (
            <div className="modal-success">
              <div className="modal-success-icon">&#10003;</div>
              <p>{t("order.successMessage")}</p>
              <div className="modal-actions">
                <button
                  type="button"
                  className="modal-btn modal-btn-primary"
                  onClick={handleSuccessClose}
                >
                  {tCommon("actions.close")}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
