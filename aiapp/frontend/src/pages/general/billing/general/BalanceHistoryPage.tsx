// ============================================================
// BALANCE HISTORY PAGE - Historique solde
// Sub-page de PaymentsTab
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet } from "../../../../services/api";
import type { TabProps } from "../../billing.types";
import "./BalanceHistoryPage.css";

// ============ TYPES ============

interface BalanceHistoryPageProps extends TabProps {
  onBack: () => void;
}

interface BalanceEntry {
  balance: { currencyCode: string; text: string; value: number };
  date: string;
}

interface DebtAccount {
  active: boolean;
  dueAmount: { currencyCode: string; text: string; value: number };
  pendingAmount: { currencyCode: string; text: string; value: number };
  todoAmount: { currencyCode: string; text: string; value: number };
  unmaturedAmount: { currencyCode: string; text: string; value: number };
}

// ============ HELPERS ============

const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
  day: "numeric", month: "short", year: "numeric"
});

// ============ COMPOSANT ============

export function BalanceHistoryPage({ onBack, credentials }: BalanceHistoryPageProps) {
  const { t } = useTranslation("general/billing/payments");
  const [debtAccount, setDebtAccount] = useState<DebtAccount | null>(null);
  const [history, setHistory] = useState<BalanceEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Get debt account status
      const debtData = await ovhGet<DebtAccount>("/me/debtAccount").catch(() => null);
      setDebtAccount(debtData);

      // For balance history, we'd need to aggregate from multiple sources
      // This is a simplified version showing current status
      if (debtData) {
        setHistory([
          {
            balance: debtData.todoAmount,
            date: new Date().toISOString(),
          },
        ]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadError", "Failed to load"));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="balance-history-page">
        <div className="balance-history-loading">
          <div className="balance-history-spinner"></div>
          <p>{t("history.loading", "Loading balance history...")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="balance-history-page">
      {/* Header */}
      <div className="balance-history-header">
        <button onClick={onBack} className="balance-history-back-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t("history.back", "Back")}
        </button>
        <h2>{t("history.title", "Balance history")}</h2>
      </div>

      {error && (
        <div className="balance-history-error">
          {error}
          <button onClick={loadData} className="balance-history-btn balance-history-btn-secondary">
            {t("actions.retry", "Retry")}
          </button>
        </div>
      )}

      {/* Current status card */}
      {debtAccount && (
        <div className="balance-history-status-card">
          <h3>{t("history.currentStatus", "Current account status")}</h3>
          <div className="balance-history-status-grid">
            <div className="balance-history-status-item">
              <span className="balance-history-status-label">{t("history.dueAmount", "Due amount")}</span>
              <span className={`balance-history-status-value ${debtAccount.dueAmount.value > 0 ? "negative" : ""}`}>
                {debtAccount.dueAmount.text}
              </span>
            </div>
            <div className="balance-history-status-item">
              <span className="balance-history-status-label">{t("history.pendingAmount", "Pending")}</span>
              <span className="balance-history-status-value">{debtAccount.pendingAmount.text}</span>
            </div>
            <div className="balance-history-status-item">
              <span className="balance-history-status-label">{t("history.todoAmount", "To pay")}</span>
              <span className={`balance-history-status-value ${debtAccount.todoAmount.value > 0 ? "warning" : ""}`}>
                {debtAccount.todoAmount.text}
              </span>
            </div>
            <div className="balance-history-status-item">
              <span className="balance-history-status-label">{t("history.unmaturedAmount", "Future")}</span>
              <span className="balance-history-status-value">{debtAccount.unmaturedAmount.text}</span>
            </div>
          </div>
        </div>
      )}

      {/* No balance / balanced status */}
      {debtAccount && debtAccount.todoAmount.value === 0 && debtAccount.dueAmount.value === 0 && (
        <div className="balance-history-balanced">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3>{t("history.balanced.title", "Account balanced")}</h3>
          <p>{t("history.balanced.description", "Your account has no outstanding balance.")}</p>
        </div>
      )}

      {/* Outstanding balance warning */}
      {debtAccount && (debtAccount.todoAmount.value > 0 || debtAccount.dueAmount.value > 0) && (
        <div className="balance-history-warning-card">
          <div className="balance-history-warning-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <div className="balance-history-warning-content">
            <h4>{t("history.warning.title", "Outstanding balance")}</h4>
            <p>{t("history.warning.description", "You have an outstanding balance on your account. Please settle it to avoid service interruption.")}</p>
          </div>
          <button className="balance-history-btn balance-history-btn-primary">
            {t("history.payNow", "Pay now")}
          </button>
        </div>
      )}
    </div>
  );
}
