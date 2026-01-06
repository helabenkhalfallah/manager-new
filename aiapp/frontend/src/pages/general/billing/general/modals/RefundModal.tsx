// ============================================================
// REFUND MODAL - Détails d'un avoir/remboursement
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet } from "../../../../../services/api";
import "./BillingModal.css";

interface RefundModalProps {
  isOpen: boolean;
  refundId: string;
  onClose: () => void;
}

interface RefundDetail {
  refundId: string;
  date: string;
  orderId?: number;
  originalBillId?: string;
  pdfUrl: string;
  priceWithTax: { currencyCode: string; text: string; value: number };
  priceWithoutTax: { currencyCode: string; text: string; value: number };
  tax: { currencyCode: string; text: string; value: number };
}

export function RefundModal({ isOpen, refundId, onClose }: RefundModalProps) {
  const { t } = useTranslation("general/billing/refunds");
  const [refund, setRefund] = useState<RefundDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && refundId) loadRefund();
  }, [isOpen, refundId]);

  const loadRefund = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await ovhGet<RefundDetail>(`/me/refund/${encodeURIComponent(refundId)}`);
      setRefund(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("modal.refund.loadError", "Failed to load"));
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric"
  });

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.refund.title", "Refund details")}</h2>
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
            </div>
          ) : error ? (
            <div className="billing-modal-info billing-modal-danger">
              <span>{error}</span>
            </div>
          ) : refund ? (
            <>
              <div className="billing-modal-summary" style={{ marginBottom: "20px" }}>
                <div className="billing-modal-summary-row">
                  <span className="billing-modal-summary-label">{t("modal.refund.id", "Refund ID")}</span>
                  <span className="billing-modal-summary-value">{refund.refundId}</span>
                </div>
                <div className="billing-modal-summary-row">
                  <span className="billing-modal-summary-label">{t("modal.refund.date", "Date")}</span>
                  <span className="billing-modal-summary-value">{formatDate(refund.date)}</span>
                </div>
                {refund.originalBillId && (
                  <div className="billing-modal-summary-row">
                    <span className="billing-modal-summary-label">{t("modal.refund.originalBill", "Original invoice")}</span>
                    <span className="billing-modal-summary-value">{refund.originalBillId}</span>
                  </div>
                )}
                {refund.orderId && (
                  <div className="billing-modal-summary-row">
                    <span className="billing-modal-summary-label">{t("modal.refund.orderId", "Order ID")}</span>
                    <span className="billing-modal-summary-value">#{refund.orderId}</span>
                  </div>
                )}
              </div>

              <div className="billing-modal-summary">
                <div className="billing-modal-summary-row">
                  <span className="billing-modal-summary-label">{t("modal.refund.amountHT", "Amount excl. tax")}</span>
                  <span className="billing-modal-summary-value">{refund.priceWithoutTax.text}</span>
                </div>
                <div className="billing-modal-summary-row">
                  <span className="billing-modal-summary-label">{t("modal.refund.tax", "Tax")}</span>
                  <span className="billing-modal-summary-value">{refund.tax.text}</span>
                </div>
                <div className="billing-modal-summary-row billing-modal-summary-total">
                  <span className="billing-modal-summary-label">{t("modal.refund.amountTTC", "Amount incl. tax")}</span>
                  <span className="billing-modal-summary-value" style={{ color: "#10B981" }}>
                    +{refund.priceWithTax.text}
                  </span>
                </div>
              </div>

              {refund.pdfUrl && (
                <div style={{ marginTop: "20px" }}>
                  <a
                    href={refund.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="billing-modal-btn billing-modal-btn-primary"
                    style={{ width: "100%", textDecoration: "none" }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                    </svg>
                    {t("modal.refund.downloadPdf", "Download PDF")}
                  </a>
                </div>
              )}
            </>
          ) : null}
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose}>
            {t("actions.close", "Close")}
          </button>
        </div>
      </div>
    </div>
  );
}
