// ============================================================
// VOUCHER MOVEMENTS PAGE - Mouvements vouchers
// Sub-page de VouchersTab
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet } from "../../../../services/api";
import type { TabProps } from "../../billing.types";
import "./VoucherMovementsPage.css";

// ============ TYPES ============

interface VoucherMovementsPageProps extends TabProps {
  voucherId: number;
  onBack: () => void;
}

interface VoucherMovement {
  amount: { currencyCode: string; text: string; value: number };
  balance: { currencyCode: string; text: string; value: number };
  date: string;
  description: string;
  movementId: number;
  operation: "credit" | "debit";
  order?: number;
  previousBalance: { currencyCode: string; text: string; value: number };
}

// ============ HELPERS ============

const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
  day: "numeric", month: "short", year: "numeric"
});

// ============ COMPOSANT ============

export function VoucherMovementsPage({ voucherId, onBack, credentials }: VoucherMovementsPageProps) {
  const { t } = useTranslation("general/billing/vouchers");
  const [movements, setMovements] = useState<VoucherMovement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadMovements();
  }, [voucherId]);

  const loadMovements = async () => {
    setLoading(true);
    setError(null);
    try {
      const movementIds = await ovhGet<number[]>(`/me/voucher/${voucherId}/movement`);
      const movementDetails = await Promise.all(
        movementIds.map(id => ovhGet<VoucherMovement>(`/me/voucher/${voucherId}/movement/${id}`).catch(() => null))
      );
      setMovements(movementDetails.filter((m): m is VoucherMovement => m !== null));
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadError", "Failed to load movements"));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="voucher-movements-page">
        <div className="voucher-movements-loading">
          <div className="voucher-movements-spinner"></div>
          <p>{t("movements.loading", "Loading movements...")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="voucher-movements-page">
      {/* Header */}
      <div className="voucher-movements-header">
        <button onClick={onBack} className="voucher-movements-back-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t("movements.back", "Back")}
        </button>
        <h2>{t("movements.title", "Voucher movements")}</h2>
      </div>

      {error && (
        <div className="voucher-movements-error">
          {error}
          <button onClick={loadMovements} className="voucher-movements-btn voucher-movements-btn-secondary">
            {t("actions.retry", "Retry")}
          </button>
        </div>
      )}

      {/* Movements list */}
      {movements.length === 0 ? (
        <div className="voucher-movements-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
          <h3>{t("movements.empty.title", "No movements")}</h3>
          <p>{t("movements.empty.description", "No movements found for this voucher.")}</p>
        </div>
      ) : (
        <div className="voucher-movements-table-container">
          <table className="voucher-movements-table">
            <thead>
              <tr>
                <th>{t("movements.columns.date", "Date")}</th>
                <th>{t("movements.columns.description", "Description")}</th>
                <th>{t("movements.columns.operation", "Operation")}</th>
                <th>{t("movements.columns.amount", "Amount")}</th>
                <th>{t("movements.columns.balance", "Balance")}</th>
              </tr>
            </thead>
            <tbody>
              {movements.map((m) => (
                <tr key={m.movementId}>
                  <td>{formatDate(m.date)}</td>
                  <td>{m.description}</td>
                  <td>
                    <span className={`voucher-movements-badge voucher-movements-badge-${m.operation}`}>
                      {m.operation === "credit" ? t("movements.credit", "Credit") : t("movements.debit", "Debit")}
                    </span>
                  </td>
                  <td className={`voucher-movements-amount voucher-movements-amount-${m.operation}`}>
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
