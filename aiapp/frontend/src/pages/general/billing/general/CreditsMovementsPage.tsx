// ============================================================
// CREDITS MOVEMENTS PAGE - Mouvements crédits
// Sub-page de PrepaidTab
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet } from "../../../../services/api";
import type { TabProps } from "../../billing.types";
import "./CreditsMovementsPage.css";

// ============ TYPES ============

interface CreditsMovementsPageProps extends TabProps {
  onBack: () => void;
}

interface Credit {
  balance: { currencyCode: string; text: string; value: number };
  balanceDetails?: Array<{
    amount: { currencyCode: string; text: string; value: number };
    balanceSubName?: string;
    expiring?: string;
  }>;
}

interface CreditMovement {
  amount: { currencyCode: string; text: string; value: number };
  balance: { currencyCode: string; text: string; value: number };
  creditId?: string;
  date: string;
  description: string;
  movementId: number;
  operation: "credit" | "debit" | "expiration";
  orderId?: number;
  previousBalance: { currencyCode: string; text: string; value: number };
}

// ============ HELPERS ============

const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
  day: "numeric", month: "short", year: "numeric"
});

// ============ COMPOSANT ============

export function CreditsMovementsPage({ onBack, credentials }: CreditsMovementsPageProps) {
  const { t } = useTranslation("general/billing/prepaid");
  const [balance, setBalance] = useState<Credit | null>(null);
  const [movements, setMovements] = useState<CreditMovement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Get current credit balance
      const creditBalance = await ovhGet<Credit>("/me/credit/balance").catch(() => null);
      setBalance(creditBalance);

      // Get credit movements
      const movementIds = await ovhGet<number[]>("/me/credit/balance/movement").catch(() => []);
      const movementDetails = await Promise.all(
        (movementIds as number[]).slice(0, 50).map(id =>
          ovhGet<CreditMovement>(`/me/credit/balance/movement/${id}`).catch(() => null)
        )
      );
      setMovements(movementDetails.filter((m): m is CreditMovement => m !== null));
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadError", "Failed to load"));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="credits-movements-page">
        <div className="credits-movements-loading">
          <div className="credits-movements-spinner"></div>
          <p>{t("credits.loading", "Loading credits...")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="credits-movements-page">
      {/* Header */}
      <div className="credits-movements-header">
        <button onClick={onBack} className="credits-movements-back-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t("credits.back", "Back")}
        </button>
        <h2>{t("credits.title", "Credits & movements")}</h2>
      </div>

      {error && (
        <div className="credits-movements-error">
          {error}
          <button onClick={loadData} className="credits-movements-btn credits-movements-btn-secondary">
            {t("actions.retry", "Retry")}
          </button>
        </div>
      )}

      {/* Balance card */}
      {balance && (
        <div className="credits-movements-balance-card">
          <div className="credits-movements-balance-header">
            <h3>{t("credits.currentBalance", "Current balance")}</h3>
            <span className="credits-movements-balance-value">{balance.balance.text}</span>
          </div>
          {balance.balanceDetails && balance.balanceDetails.length > 0 && (
            <div className="credits-movements-balance-details">
              {balance.balanceDetails.map((detail, idx) => (
                <div key={idx} className="credits-movements-balance-detail">
                  <span>{detail.balanceSubName || t("credits.credit", "Credit")}</span>
                  <span>{detail.amount.text}</span>
                  {detail.expiring && (
                    <span className="credits-movements-expiring">
                      {t("credits.expires", "Expires")}: {formatDate(detail.expiring)}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Movements list */}
      {movements.length === 0 ? (
        <div className="credits-movements-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3>{t("credits.empty.title", "No movements")}</h3>
          <p>{t("credits.empty.description", "No credit movements found.")}</p>
        </div>
      ) : (
        <div className="credits-movements-table-container">
          <table className="credits-movements-table">
            <thead>
              <tr>
                <th>{t("credits.columns.date", "Date")}</th>
                <th>{t("credits.columns.description", "Description")}</th>
                <th>{t("credits.columns.operation", "Operation")}</th>
                <th>{t("credits.columns.amount", "Amount")}</th>
                <th>{t("credits.columns.balance", "Balance")}</th>
              </tr>
            </thead>
            <tbody>
              {movements.map((m) => (
                <tr key={m.movementId}>
                  <td>{formatDate(m.date)}</td>
                  <td>{m.description}</td>
                  <td>
                    <span className={`credits-movements-badge credits-movements-badge-${m.operation}`}>
                      {m.operation === "credit" && t("credits.credit", "Credit")}
                      {m.operation === "debit" && t("credits.debit", "Debit")}
                      {m.operation === "expiration" && t("credits.expiration", "Expired")}
                    </span>
                  </td>
                  <td className={`credits-movements-amount credits-movements-amount-${m.operation}`}>
                    {m.operation === "credit" ? "+" : "-"}{m.amount.text}
                  </td>
                  <td>{m.balance.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
