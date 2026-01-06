// ============================================================
// ORDER DETAIL PAGE - Détail commande
// Sub-page de OrdersTab
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet } from "../../../../services/api";
import type { TabProps } from "../../billing.types";
import "./OrderDetailPage.css";

// ============ TYPES ============

interface OrderDetailPageProps extends TabProps {
  orderId: number;
  onBack: () => void;
}

interface OrderDetail {
  orderId: number;
  date: string;
  expirationDate?: string;
  retractionDate?: string;
  pdfUrl: string;
  url: string;
  priceWithTax: { currencyCode: string; text: string; value: number };
  priceWithoutTax: { currencyCode: string; text: string; value: number };
  tax: { currencyCode: string; text: string; value: number };
}

interface OrderPaymentInfo {
  paymentMeanId?: number;
  paymentType?: string;
  registered: boolean;
}

interface OrderFollowUp {
  step: string;
  status: string;
  date?: string;
  history?: Array<{ date: string; description: string; label: string }>;
}

// ============ HELPERS ============

const formatDate = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
  day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit"
});

const formatDateShort = (d: string) => new Date(d).toLocaleDateString("fr-FR", {
  day: "numeric", month: "short", year: "numeric"
});

// ============ COMPOSANT ============

export function OrderDetailPage({ orderId, onBack, credentials }: OrderDetailPageProps) {
  const { t } = useTranslation("general/billing/orders");
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [payment, setPayment] = useState<OrderPaymentInfo | null>(null);
  const [followUp, setFollowUp] = useState<OrderFollowUp | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadOrderDetail();
  }, [orderId]);

  const loadOrderDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const [orderData, paymentData, followUpData] = await Promise.all([
        ovhGet<OrderDetail>(`/me/order/${orderId}`),
        ovhGet<OrderPaymentInfo>(`/me/order/${orderId}/paymentMeans`).catch(() => null),
        ovhGet<OrderFollowUp>(`/me/order/${orderId}/followUp`).catch(() => null),
      ]);
      setOrder(orderData);
      setPayment(paymentData);
      setFollowUp(followUpData);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadError", "Failed to load order"));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="order-detail-page">
        <div className="order-detail-loading">
          <div className="order-detail-spinner"></div>
          <p>{t("detail.loading", "Loading order...")}</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="order-detail-page">
        <div className="order-detail-error">
          <p>{error || t("detail.notFound", "Order not found")}</p>
          <button onClick={onBack} className="order-detail-btn order-detail-btn-secondary">
            {t("detail.back", "Back")}
          </button>
        </div>
      </div>
    );
  }

  const canRetract = order.retractionDate && new Date(order.retractionDate) > new Date();

  return (
    <div className="order-detail-page">
      {/* Header */}
      <div className="order-detail-header">
        <button onClick={onBack} className="order-detail-back-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          {t("detail.back", "Back")}
        </button>
        <h2>{t("detail.title", "Order")} #{order.orderId}</h2>
      </div>

      {/* Main content */}
      <div className="order-detail-content">
        {/* Info card */}
        <div className="order-detail-card">
          <h3>{t("detail.information", "Order information")}</h3>
          <div className="order-detail-grid">
            <div className="order-detail-row">
              <span className="order-detail-label">{t("detail.orderId", "Order ID")}</span>
              <span className="order-detail-value">#{order.orderId}</span>
            </div>
            <div className="order-detail-row">
              <span className="order-detail-label">{t("detail.date", "Date")}</span>
              <span className="order-detail-value">{formatDate(order.date)}</span>
            </div>
            {order.expirationDate && (
              <div className="order-detail-row">
                <span className="order-detail-label">{t("detail.expiration", "Expiration")}</span>
                <span className="order-detail-value">{formatDateShort(order.expirationDate)}</span>
              </div>
            )}
            {order.retractionDate && (
              <div className="order-detail-row">
                <span className="order-detail-label">{t("detail.retraction", "Retraction deadline")}</span>
                <span className="order-detail-value">{formatDateShort(order.retractionDate)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Amounts card */}
        <div className="order-detail-card">
          <h3>{t("detail.amounts", "Amounts")}</h3>
          <div className="order-detail-grid">
            <div className="order-detail-row">
              <span className="order-detail-label">{t("detail.amountHT", "Amount excl. tax")}</span>
              <span className="order-detail-value">{order.priceWithoutTax.text}</span>
            </div>
            <div className="order-detail-row">
              <span className="order-detail-label">{t("detail.tax", "Tax")}</span>
              <span className="order-detail-value">{order.tax.text}</span>
            </div>
            <div className="order-detail-row order-detail-row-total">
              <span className="order-detail-label">{t("detail.amountTTC", "Amount incl. tax")}</span>
              <span className="order-detail-value order-detail-value-total">{order.priceWithTax.text}</span>
            </div>
          </div>
        </div>

        {/* Follow-up */}
        {followUp && (
          <div className="order-detail-card">
            <h3>{t("detail.followUp", "Order status")}</h3>
            <div className="order-detail-status">
              <div className="order-detail-status-badge" data-status={followUp.status}>
                {followUp.step}
              </div>
              {followUp.history && followUp.history.length > 0 && (
                <div className="order-detail-timeline">
                  {followUp.history.map((h, i) => (
                    <div key={i} className="order-detail-timeline-item">
                      <span className="order-detail-timeline-date">{formatDateShort(h.date)}</span>
                      <span className="order-detail-timeline-label">{h.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="order-detail-actions">
          {order.pdfUrl && (
            <a
              href={order.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="order-detail-btn order-detail-btn-primary"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
              {t("detail.downloadPDF", "Download PDF")}
            </a>
          )}
          {order.url && (
            <a
              href={order.url}
              target="_blank"
              rel="noopener noreferrer"
              className="order-detail-btn order-detail-btn-secondary"
            >
              {t("detail.payOrder", "Pay order")}
            </a>
          )}
          {canRetract && (
            <button className="order-detail-btn order-detail-btn-danger">
              {t("detail.retractOrder", "Retract order")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
