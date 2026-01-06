// ============================================================
// AGREEMENT POPUP MODAL - Accepter un contrat
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPost } from "../../../../../services/api";
import "./BillingModal.css";

interface AgreementPopupModalProps {
  isOpen: boolean;
  agreementId: number;
  onClose: () => void;
  onSuccess: () => void;
}

interface Contract {
  active: boolean;
  date: string;
  name: string;
  pdf: string;
  text: string;
}

export function AgreementPopupModal({ isOpen, agreementId, onClose, onSuccess }: AgreementPopupModalProps) {
  const { t } = useTranslation("general/billing/contracts");
  const [contract, setContract] = useState<Contract | null>(null);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasRead, setHasRead] = useState(false);

  useEffect(() => {
    if (isOpen && agreementId) {
      loadContract();
    }
  }, [isOpen, agreementId]);

  const loadContract = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await ovhGet<Contract>(`/me/agreements/${agreementId}/contract`);
      setContract(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.agreement.loadError", "Failed to load contract"));
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const handleAccept = async () => {
    setAccepting(true);
    setError(null);
    try {
      await ovhPost(`/me/agreements/${agreementId}/accept`, {});
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.agreement.acceptError", "Failed to accept"));
    } finally {
      setAccepting(false);
    }
  };

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal billing-modal-lg" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">
            {contract?.name || t("modal.agreement.title", "Accept agreement")}
          </h2>
          <button className="billing-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          {loading ? (
            <div className="billing-modal-loading">
              <div className="billing-modal-spinner"></div>
              <p>{t("modal.agreement.loading", "Loading contract...")}</p>
            </div>
          ) : error ? (
            <div className="billing-modal-info billing-modal-danger">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M15 9l-6 6M9 9l6 6"/>
              </svg>
              <span>{error}</span>
            </div>
          ) : contract ? (
            <>
              <p className="billing-modal-description">
                {t("modal.agreement.description", "Please read and accept the following agreement to continue.")}
              </p>

              <div style={{
                maxHeight: "300px",
                overflow: "auto",
                padding: "16px",
                background: "var(--color-neutral-050)",
                borderRadius: "8px",
                marginBottom: "16px",
                fontSize: "13px",
                lineHeight: "1.6",
                whiteSpace: "pre-wrap"
              }}>
                {contract.text}
              </div>

              {contract.pdf && (
                <a
                  href={contract.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "var(--color-primary-600)", marginBottom: "16px" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                  </svg>
                  {t("modal.agreement.downloadPdf", "Download PDF")}
                </a>
              )}

              <label className="billing-modal-checkbox">
                <input
                  type="checkbox"
                  checked={hasRead}
                  onChange={(e) => setHasRead(e.target.checked)}
                />
                <span>{t("modal.agreement.confirmRead", "I have read and accept the terms of this agreement")}</span>
              </label>
            </>
          ) : null}
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose} disabled={accepting}>
            {t("actions.cancel", "Cancel")}
          </button>
          <button
            className="billing-modal-btn billing-modal-btn-primary"
            onClick={handleAccept}
            disabled={!hasRead || accepting || loading}
          >
            {accepting ? t("actions.accepting", "Accepting...") : t("actions.accept", "Accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
