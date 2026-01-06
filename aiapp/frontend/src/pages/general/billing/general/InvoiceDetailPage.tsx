// ============================================================
// INVOICE DETAIL PAGE - Détail facture
// Sub-page de InvoicesTab
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet } from "../../../../services/api";
import type { Invoice, TabProps } from "../../billing.types";
import "./InvoiceDetailPage.css";

// ============ TYPES ============

interface InvoiceDetailPageProps extends TabProps {
  billId: string;
  onBack: () => void;
}

interface InvoiceDetail {
  billId: string;
  date: string;
  orderId: number;
  password: string;
  pdfUrl: string;
  htmlUrl: string;
  priceWithTax: { currencyCode: string; text: string; value: number };
  priceWithoutTax: { currencyCode: string; text: string; value: number };
  tax: { currencyCode: string; text: string; value: number };
}

interface InvoiceDebt {
  balanceAmount: { currencyCode: string; text: string; value: number };
  cashing: { currencyCode: string; text: string; value: number };
  orderId: number;
  pendingAmount: { currencyCode: string; text: string; value: number };
  todoAmount: { currencyCode: string; text: string; value: number };
}

// ============ HELPERS ============

const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
  day: "numeric", month: "long", year: "numeric"
});

// ============ COMPOSANT ============

export function InvoiceDetailPage({ billId, onBack, credentials }: InvoiceDetailPageProps) {
  const { t } = useTranslation("general/billing/invoices");
  const [invoice, setInvoice] = useState<InvoiceDetail | null>(null);
  const [debt, setDebt] = useState<InvoiceDebt | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadInvoiceDetail();
  }, [billId]);

  const loadInvoiceDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const [invoiceData, debtData] = await Promise.all([
        ovhGet<InvoiceDetail>(`/me/bill/${encodeURIComponent(billId)}`),
        ovhGet<InvoiceDebt>(`/me/bill/${encodeURIComponent(billId)}/debt`).catch(() => null),
      ]);
      setInvoice(invoiceData);
      setDebt(debtData);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadError", "Failed to load invoice"));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="invoice-detail-page">
        <div className="invoice-detail-loading">
          <div className="invoice-detail-spinner"></div>
          <p>{t("detail.loading", "Loading invoice...")}</p>
        </div>
      </div>
    );
  }

  if (error || !invoice) {
    return (
      <div className="invoice-detail-page">
        <div className="invoice-detail-error">
          <p>{error || t("detail.notFound", "Invoice not found")}</p>
          <button onClick={onBack} className="invoice-detail-btn invoice-detail-btn-secondary">
            {t("detail.back", "Back")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="invoice-detail-page">
      {/* Header */}
      <div className="invoice-detail-header">
        <button onClick={onBack} className="invoice-detail-back-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t("detail.back", "Back")}
        </button>
        <h2>{t("detail.title", "Invoice")} {invoice.billId}</h2>
      </div>

      {/* Main content */}
      <div className="invoice-detail-content">
        {/* Info card */}
        <div className="invoice-detail-card">
          <h3>{t("detail.information", "Invoice information")}</h3>
          <div className="invoice-detail-grid">
            <div className="invoice-detail-row">
              <span className="invoice-detail-label">{t("detail.id", "ID")}</span>
              <span className="invoice-detail-value">{invoice.billId}</span>
            </div>
            <div className="invoice-detail-row">
              <span className="invoice-detail-label">{t("detail.date", "Date")}</span>
              <span className="invoice-detail-value">{formatDate(invoice.date)}</span>
            </div>
            <div className="invoice-detail-row">
              <span className="invoice-detail-label">{t("detail.orderId", "Order ID")}</span>
              <span className="invoice-detail-value">{invoice.orderId}</span>
            </div>
          </div>
        </div>

        {/* Amounts card */}
        <div className="invoice-detail-card">
          <h3>{t("detail.amounts", "Amounts")}</h3>
          <div className="invoice-detail-grid">
            <div className="invoice-detail-row">
              <span className="invoice-detail-label">{t("detail.amountHT", "Amount excl. tax")}</span>
              <span className="invoice-detail-value">{invoice.priceWithoutTax.text}</span>
            </div>
            <div className="invoice-detail-row">
              <span className="invoice-detail-label">{t("detail.tax", "Tax")}</span>
              <span className="invoice-detail-value">{invoice.tax.text}</span>
            </div>
            <div className="invoice-detail-row invoice-detail-row-total">
              <span className="invoice-detail-label">{t("detail.amountTTC", "Amount incl. tax")}</span>
              <span className="invoice-detail-value invoice-detail-value-total">{invoice.priceWithTax.text}</span>
            </div>
          </div>
        </div>

        {/* Debt status */}
        {debt && debt.todoAmount.value > 0 && (
          <div className="invoice-detail-card invoice-detail-card-warning">
            <h3>{t("detail.paymentStatus", "Payment status")}</h3>
            <div className="invoice-detail-grid">
              <div className="invoice-detail-row">
                <span className="invoice-detail-label">{t("detail.remaining", "Remaining")}</span>
                <span className="invoice-detail-value invoice-detail-value-warning">{debt.todoAmount.text}</span>
              </div>
              <div className="invoice-detail-row">
                <span className="invoice-detail-label">{t("detail.pending", "Pending")}</span>
                <span className="invoice-detail-value">{debt.pendingAmount.text}</span>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="invoice-detail-actions">
          {invoice.pdfUrl && (
            <a
              href={invoice.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="invoice-detail-btn invoice-detail-btn-primary"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
              {t("detail.downloadPDF", "Download PDF")}
            </a>
          )}
          {invoice.htmlUrl && (
            <a
              href={invoice.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="invoice-detail-btn invoice-detail-btn-secondary"
            >
              {t("detail.viewHTML", "View HTML")}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
