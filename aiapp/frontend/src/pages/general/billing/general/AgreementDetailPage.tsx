// ============================================================
// AGREEMENT DETAIL PAGE - Détail contrat
// Sub-page de ContractsTab
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPost } from "../../../../services/api";
import type { TabProps } from "../../billing.types";
import "./AgreementDetailPage.css";

// ============ TYPES ============

interface AgreementDetailPageProps extends TabProps {
  agreementId: number;
  onBack: () => void;
}

interface AgreementDetail {
  id: number;
  agreed: "todo" | "ok" | "ko";
  contractId: number;
  date: string;
}

interface Contract {
  active: boolean;
  date: string;
  name: string;
  pdf: string;
  text: string;
}

// ============ HELPERS ============

const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
  day: "numeric", month: "long", year: "numeric"
});

// ============ COMPOSANT ============

export function AgreementDetailPage({ agreementId, onBack, credentials }: AgreementDetailPageProps) {
  const { t } = useTranslation("general/billing/contracts");
  const [agreement, setAgreement] = useState<AgreementDetail | null>(null);
  const [contract, setContract] = useState<Contract | null>(null);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadAgreementDetail();
  }, [agreementId]);

  const loadAgreementDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const agreementData = await ovhGet<AgreementDetail>(`/me/agreements/${agreementId}`);
      setAgreement(agreementData);

      const contractData = await ovhGet<Contract>(`/me/agreements/${agreementId}/contract`);
      setContract(contractData);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadError", "Failed to load agreement"));
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async () => {
    setAccepting(true);
    try {
      await ovhPost(`/me/agreements/${agreementId}/accept`, {});
      setAgreement(prev => prev ? { ...prev, agreed: "ok" } : null);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.acceptError", "Failed to accept agreement"));
    } finally {
      setAccepting(false);
    }
  };

  if (loading) {
    return (
      <div className="agreement-detail-page">
        <div className="agreement-detail-loading">
          <div className="agreement-detail-spinner"></div>
          <p>{t("detail.loading", "Loading agreement...")}</p>
        </div>
      </div>
    );
  }

  if (error || !agreement) {
    return (
      <div className="agreement-detail-page">
        <div className="agreement-detail-error">
          <p>{error || t("detail.notFound", "Agreement not found")}</p>
          <button onClick={onBack} className="agreement-detail-btn agreement-detail-btn-secondary">
            {t("detail.back", "Back")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="agreement-detail-page">
      {/* Header */}
      <div className="agreement-detail-header">
        <button onClick={onBack} className="agreement-detail-back-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t("detail.back", "Back")}
        </button>
        <h2>{contract?.name || t("detail.title", "Agreement")}</h2>
        <span className={`agreement-detail-status agreement-detail-status-${agreement.agreed}`}>
          {agreement.agreed === "ok" && t("status.accepted", "Accepted")}
          {agreement.agreed === "todo" && t("status.pending", "Pending")}
          {agreement.agreed === "ko" && t("status.refused", "Refused")}
        </span>
      </div>

      {/* Main content */}
      <div className="agreement-detail-content">
        {/* Info card */}
        <div className="agreement-detail-card">
          <h3>{t("detail.information", "Agreement information")}</h3>
          <div className="agreement-detail-grid">
            <div className="agreement-detail-row">
              <span className="agreement-detail-label">{t("detail.id", "Agreement ID")}</span>
              <span className="agreement-detail-value">{agreement.id}</span>
            </div>
            <div className="agreement-detail-row">
              <span className="agreement-detail-label">{t("detail.date", "Date")}</span>
              <span className="agreement-detail-value">{formatDate(agreement.date)}</span>
            </div>
            {contract && (
              <>
                <div className="agreement-detail-row">
                  <span className="agreement-detail-label">{t("detail.contractName", "Contract")}</span>
                  <span className="agreement-detail-value">{contract.name}</span>
                </div>
                <div className="agreement-detail-row">
                  <span className="agreement-detail-label">{t("detail.contractDate", "Contract date")}</span>
                  <span className="agreement-detail-value">{formatDate(contract.date)}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Contract text */}
        {contract?.text && (
          <div className="agreement-detail-card">
            <h3>{t("detail.contractText", "Contract content")}</h3>
            <div className="agreement-detail-contract-text">
              {contract.text}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="agreement-detail-actions">
          {contract?.pdf && (
            <a
              href={contract.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="agreement-detail-btn agreement-detail-btn-secondary"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
              {t("detail.downloadPDF", "Download PDF")}
            </a>
          )}
          {agreement.agreed === "todo" && (
            <button
              onClick={handleAccept}
              disabled={accepting}
              className="agreement-detail-btn agreement-detail-btn-primary"
            >
              {accepting ? t("detail.accepting", "Accepting...") : t("detail.accept", "Accept agreement")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
