// ============================================================
// DEBTS TAB - Gestion des dettes/impayés
// NAV1: general / NAV2: billing / NAV3: facturation
// ISOLÉ - Aucune dépendance vers d'autres tabs
// Préfixe CSS: .dettes-
// ============================================================

import "./DebtsTab.css";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import * as debtsService from "./DebtsTab.service";
import type { DebtAccount, Debt } from "../../billing.types";

// ============ COMPOSANT ============

export function DebtsTab() {
  const { t } = useTranslation("general/billing/dettes");
  const [account, setAccount] = useState<DebtAccount | null>(null);
  const [debts, setDebts] = useState<Debt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [accountData, debtsData] = await Promise.all([
        debtsService.getDebtAccount(),
        debtsService.getDebts(),
      ]);
      setAccount(accountData);
      setDebts(debtsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadFailed", "Erreur de chargement"));
    } finally {
      setLoading(false);
    }
  };

  const formatAmount = (amount: { text: string; value: number }) => {
    return amount.text || `${amount.value.toFixed(2)} €`;
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("fr-FR");
  };

  if (loading) {
    return (
      <div className="dettes-loading">
        <div className="dettes-spinner"></div>
        <p>{t("loading", "Chargement...")}</p>
      </div>
    );
  }

  return (
    <div className="dettes-content">
      <div className="dettes-header">
        <h2>{t("title", "Dettes et impayés")}</h2>
        <p>{t("description", "Consultez et régularisez vos impayés")}</p>
      </div>

      {error && (
        <div className="dettes-error">
          <span>{error}</span>
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {account && account.active && (
        <div className="dettes-summary">
          <div className="dettes-summary-card">
            <span className="dettes-summary-label">{t("summary.due", "Montant dû")}</span>
            <span className="dettes-summary-value dettes-value-danger">{formatAmount(account.dueAmount)}</span>
          </div>
          <div className="dettes-summary-card">
            <span className="dettes-summary-label">{t("summary.pending", "En attente")}</span>
            <span className="dettes-summary-value">{formatAmount(account.pendingAmount)}</span>
          </div>
          <div className="dettes-summary-card">
            <span className="dettes-summary-label">{t("summary.todo", "À régler")}</span>
            <span className="dettes-summary-value">{formatAmount(account.todoAmount)}</span>
          </div>
        </div>
      )}

      {debts.length === 0 ? (
        <div className="dettes-empty">
          <p>{t("empty", "Aucune dette en cours")}</p>
          <p className="dettes-empty-hint">{t("emptyHint", "Votre compte est à jour")}</p>
        </div>
      ) : (
        <div className="dettes-list">
          <table className="dettes-table">
            <thead>
              <tr>
                <th>{t("table.id", "ID")}</th>
                <th>{t("table.date", "Date")}</th>
                <th>{t("table.dueDate", "Échéance")}</th>
                <th>{t("table.amount", "Montant")}</th>
                <th>{t("table.dueAmount", "Reste dû")}</th>
                <th>{t("table.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {debts.map((debt) => (
                <tr key={debt.debtId}>
                  <td>#{debt.debtId}</td>
                  <td>{formatDate(debt.date)}</td>
                  <td>{formatDate(debt.dueDate)}</td>
                  <td>{formatAmount(debt.amount)}</td>
                  <td className="dettes-value-danger">{formatAmount(debt.dueAmount)}</td>
                  <td>
                    <button className="dettes-btn-pay">
                      {t("actions.pay", "Payer")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
