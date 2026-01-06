// ============================================================
// COMMITMENT PAGE - Gestion des engagements
// Sub-page de ServicesTab
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPost } from "../../../../services/api";
import type { TabProps } from "../../billing.types";
import "./CommitmentPage.css";

// ============ TYPES ============

interface CommitmentPageProps extends TabProps {
  serviceId: string;
  onBack: () => void;
}

interface Commitment {
  currentPeriod?: {
    endDate: string;
    from: string;
    to: string;
  };
  pendingUpgrade?: boolean;
  upcomingCommitment?: {
    period: number;
    price: { currencyCode: string; text: string; value: number };
    savings: { currencyCode: string; text: string; value: number };
  };
}

interface AvailableCommitment {
  period: number;
  price: { currencyCode: string; text: string; value: number };
  savings: { currencyCode: string; text: string; value: number };
  savingsPercentage: number;
}

// ============ HELPERS ============

const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
  day: "numeric", month: "long", year: "numeric"
});

// ============ COMPOSANT ============

export function CommitmentPage({ serviceId, onBack, credentials }: CommitmentPageProps) {
  const { t } = useTranslation("general/billing/services");
  const [commitment, setCommitment] = useState<Commitment | null>(null);
  const [availableCommitments, setAvailableCommitments] = useState<AvailableCommitment[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPeriod, setSelectedPeriod] = useState<number | null>(null);

  useEffect(() => {
    loadCommitment();
  }, [serviceId]);

  const loadCommitment = async () => {
    setLoading(true);
    setError(null);
    try {
      const [commitmentData, available] = await Promise.all([
        ovhGet<Commitment>(`/services/${encodeURIComponent(serviceId)}/billing/engagement`).catch(() => null),
        ovhGet<AvailableCommitment[]>(`/services/${encodeURIComponent(serviceId)}/billing/engagement/available`).catch(() => []),
      ]);
      setCommitment(commitmentData);
      setAvailableCommitments(available);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadError", "Failed to load"));
    } finally {
      setLoading(false);
    }
  };

  const handleCommit = async () => {
    if (!selectedPeriod) return;
    setUpdating(true);
    try {
      await ovhPost(`/services/${encodeURIComponent(serviceId)}/billing/engagement`, {
        period: selectedPeriod,
      });
      await loadCommitment();
      setSelectedPeriod(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.commitError", "Failed to commit"));
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="commitment-page">
        <div className="commitment-loading">
          <div className="commitment-spinner"></div>
          <p>{t("commitment.loading", "Loading commitment...")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="commitment-page">
      {/* Header */}
      <div className="commitment-header">
        <button onClick={onBack} className="commitment-back-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t("commitment.back", "Back")}
        </button>
        <h2>{t("commitment.title", "Commitment")}</h2>
      </div>

      {error && (
        <div className="commitment-error">
          {error}
          <button onClick={loadCommitment} className="commitment-btn commitment-btn-secondary">
            {t("actions.retry", "Retry")}
          </button>
        </div>
      )}

      {/* Current commitment */}
      {commitment?.currentPeriod && (
        <div className="commitment-current-card">
          <h3>{t("commitment.current", "Current commitment")}</h3>
          <div className="commitment-grid">
            <div className="commitment-row">
              <span className="commitment-label">{t("commitment.startDate", "Start date")}</span>
              <span className="commitment-value">{formatDate(commitment.currentPeriod.from)}</span>
            </div>
            <div className="commitment-row">
              <span className="commitment-label">{t("commitment.endDate", "End date")}</span>
              <span className="commitment-value">{formatDate(commitment.currentPeriod.to)}</span>
            </div>
          </div>
        </div>
      )}

      {/* No commitment */}
      {!commitment?.currentPeriod && (
        <div className="commitment-no-commitment">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3>{t("commitment.noCommitment.title", "No active commitment")}</h3>
          <p>{t("commitment.noCommitment.description", "You don't have an active commitment for this service.")}</p>
        </div>
      )}

      {/* Available commitments */}
      {availableCommitments.length > 0 && (
        <div className="commitment-available-card">
          <h3>{t("commitment.available", "Available commitment options")}</h3>
          <p className="commitment-available-subtitle">
            {t("commitment.availableDescription", "Commit to a longer period and save on your monthly costs.")}
          </p>
          <div className="commitment-options">
            {availableCommitments.map((opt) => (
              <div
                key={opt.period}
                className={`commitment-option ${selectedPeriod === opt.period ? "selected" : ""}`}
                onClick={() => setSelectedPeriod(opt.period)}
              >
                <div className="commitment-option-header">
                  <span className="commitment-option-period">
                    {opt.period} {t("commitment.months", "months")}
                  </span>
                  {opt.savingsPercentage > 0 && (
                    <span className="commitment-option-savings-badge">
                      -{opt.savingsPercentage}%
                    </span>
                  )}
                </div>
                <div className="commitment-option-price">{opt.price.text}/mo</div>
                {opt.savings.value > 0 && (
                  <div className="commitment-option-savings">
                    {t("commitment.save", "Save")} {opt.savings.text}
                  </div>
                )}
              </div>
            ))}
          </div>

          {selectedPeriod && (
            <div className="commitment-confirm">
              <p>
                {t("commitment.confirmText", "You are about to commit for {{months}} months.", { months: selectedPeriod })}
              </p>
              <button
                onClick={handleCommit}
                disabled={updating}
                className="commitment-btn commitment-btn-primary"
              >
                {updating ? t("commitment.committing", "Committing...") : t("commitment.confirm", "Confirm commitment")}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
