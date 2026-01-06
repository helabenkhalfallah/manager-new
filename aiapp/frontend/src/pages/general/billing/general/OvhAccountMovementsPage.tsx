// ============================================================
// OVH ACCOUNT MOVEMENTS PAGE - Mouvements compte prépayé
// Sub-page de PrepaidTab
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet } from "../../../../services/api";
import type { TabProps } from "../../billing.types";
import "./OvhAccountMovementsPage.css";

// ============ TYPES ============

interface OvhAccountMovementsPageProps extends TabProps {
  onBack: () => void;
}

interface OvhAccountMovement {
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

export function OvhAccountMovementsPage({ onBack, credentials }: OvhAccountMovementsPageProps) {
  const { t } = useTranslation("general/billing/prepaid");
  const [movements, setMovements] = useState<OvhAccountMovement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadMovements();
  }, []);

  const loadMovements = async () => {
    setLoading(true);
    setError(null);
    try {
      const movementIds = await ovhGet<number[]>("/me/ovhAccount/default/movements");
      const movementDetails = await Promise.all(
        movementIds.slice(0, 50).map(id =>
          ovhGet<OvhAccountMovement>(`/me/ovhAccount/default/movements/${id}`).catch(() => null)
        )
      );
      setMovements(movementDetails.filter((m): m is OvhAccountMovement => m !== null));
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadError", "Failed to load movements"));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="ovh-movements-page">
        <div className="ovh-movements-loading">
          <div className="ovh-movements-spinner"></div>
          <p>{t("movements.loading", "Loading movements...")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="ovh-movements-page">
      {/* Header */}
      <div className="ovh-movements-header">
        <button onClick={onBack} className="ovh-movements-back-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t("movements.back", "Back")}
        </button>
        <h2>{t("movements.title", "Prepaid account movements")}</h2>
      </div>

      {error && (
        <div className="ovh-movements-error">
          {error}
          <button onClick={loadMovements} className="ovh-movements-btn ovh-movements-btn-secondary">
            {t("actions.retry", "Retry")}
          </button>
        </div>
      )}

      {/* Movements list */}
      {movements.length === 0 ? (
        <div className="ovh-movements-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
          </svg>
          <h3>{t("movements.empty.title", "No movements")}</h3>
          <p>{t("movements.empty.description", "No movements found for your prepaid account.")}</p>
        </div>
      ) : (
        <div className="ovh-movements-table-container">
          <table className="ovh-movements-table">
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
                    <span className={`ovh-movements-badge ovh-movements-badge-${m.operation}`}>
                      {m.operation === "credit" ? t("movements.credit", "Credit") : t("movements.debit", "Debit")}
                    </span>
                  </td>
                  <td className={`ovh-movements-amount ovh-movements-amount-${m.operation}`}>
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
