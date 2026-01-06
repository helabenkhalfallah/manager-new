// ============================================================
// GENERAL TAB (Dashboard) - Composant ISOLÉ (DÉFACTORISÉ)
// NAV3: General / NAV4: General
// Target: target_.general.billing.dashboard.svg
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import * as dashboardService from "./GeneralTab.service";
import { formatDate, formatCurrency } from "./GeneralTab.helpers";
import { ServerIcon, InvoiceIcon, CardIcon, OrderIcon, RefreshIcon } from "./GeneralTab.icons";
import { UpdateVatModal } from "./UpdateVatModal";
import { PaymentAddModal } from "./modals/PaymentAddModal";
import type { TabProps } from "../../billing.types";
import "./GeneralTab.css";

// Mock data for dashboard
const MOCK_STATS = {
  totalServices: 12,
  pendingPayments: 2,
  nextBilling: 45.99,
  expiringSoon: 3,
};

const MOCK_SERVICES = [
  { id: "1", name: "ns12345.ip-12-34-56.eu", renewal: "15/02/2026", status: "auto" },
  { id: "2", name: "mydomain.com", renewal: "20/01/2026", status: "expiring" },
  { id: "3", name: "hosting-12345", renewal: "01/03/2026", status: "manual" },
  { id: "4", name: "email-pro-12345", renewal: "15/04/2026", status: "auto" },
];

const MOCK_PAYMENT = {
  type: "visa",
  last4: "4242",
  expiry: "12/2027",
  isDefault: true,
};

const MOCK_VAT = {
  vatNumber: "FR 12 345678901",
  isValidated: true,
};

export function GeneralTab({ credentials }: TabProps) {
  const { t } = useTranslation("general/billing/general");
  const { t: tCommon } = useTranslation('common');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState(MOCK_STATS);
  const [services, setServices] = useState(MOCK_SERVICES);
  const [payment, setPayment] = useState(MOCK_PAYMENT);
  const [vat, setVat] = useState(MOCK_VAT);
  const [showVatModal, setShowVatModal] = useState(false);
  const [showPaymentAddModal, setShowPaymentAddModal] = useState(false);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      // Load real data via service
      const [summary, vatData] = await Promise.all([
        dashboardService.getServicesSummary(),
        dashboardService.getVatInfo(),
      ]);
      setStats({
        totalServices: summary.total,
        pendingPayments: MOCK_STATS.pendingPayments,
        nextBilling: MOCK_STATS.nextBilling,
        expiringSoon: MOCK_STATS.expiringSoon,
      });
      if (vatData) {
        setVat(vatData);
      }
    } catch (err) {
      // Use mock data on error
      setStats(MOCK_STATS);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="billing-general-tab-panel">
        <div className="billing-general-loading-state">
          <div className="billing-general-spinner"></div>
          <p>{t('dashboard.loading', 'Loading dashboard...')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="billing-general-tab-panel">
      {/* Stats Cards Row */}
      <div className="billing-general-stats-grid">
        <div className="billing-general-stat-card">
          <span className="billing-general-stat-label">{t('dashboard.totalServices', 'Total services')}</span>
          <span className="billing-general-stat-value">{stats.totalServices}</span>
        </div>
        <div className="billing-general-stat-card billing-general-stat-error">
          <span className="billing-general-stat-label">{t('dashboard.pendingPayments', 'Pending payments')}</span>
          <span className="billing-general-stat-value">{stats.pendingPayments}</span>
          <span className="billing-general-stat-alert">!</span>
        </div>
        <div className="billing-general-stat-card">
          <span className="billing-general-stat-label">{t('dashboard.nextBilling', 'Next billing')}</span>
          <span className="billing-general-stat-value">{formatCurrency(stats.nextBilling)} EUR</span>
        </div>
        <div className="billing-general-stat-card billing-general-stat-warning">
          <span className="billing-general-stat-label">{t('dashboard.expiringSoon', 'Expiring soon')}</span>
          <span className="billing-general-stat-value">{stats.expiringSoon}</span>
          <span className="billing-general-stat-alert billing-general-stat-alert-warning">!</span>
        </div>
      </div>

      {/* Row 1: Active Services + Quick Actions */}
      <div className="billing-general-content-row">
        {/* Active Services Card (620px) */}
        <div className="billing-general-card billing-general-card-services">
          <h3>{t('dashboard.activeServices', 'Active services')}</h3>
          <div className="billing-general-search-wrapper">
            <input
              type="text"
              placeholder={t('dashboard.searchPlaceholder', 'Search...')}
              className="billing-general-search-input"
            />
          </div>
          <table className="billing-general-data-table">
            <thead>
              <tr>
                <th>{t('columns.service', 'Service')}</th>
                <th>{t('columns.renewal', 'Renewal')}</th>
                <th>{t('columns.status', 'Status')}</th>
                <th>{t('columns.actions', 'Actions')}</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.id}>
                  <td className="billing-general-service-name">{s.name}</td>
                  <td className={s.status === "expiring" ? "billing-general-date-warning" : ""}>
                    {s.renewal}
                  </td>
                  <td>
                    <span className={`billing-general-status-badge billing-general-badge-${s.status}`}>
                      {s.status === "auto" && t('status.auto', 'Auto')}
                      {s.status === "expiring" && t('status.expiring', 'Expiring')}
                      {s.status === "manual" && t('status.manual', 'Manual')}
                    </span>
                  </td>
                  <td>
                    <button className="billing-general-action-menu">...</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <a href="#" className="billing-general-view-all">{t('dashboard.viewAllServices', 'View all services')} &gt;</a>
        </div>

        {/* Quick Actions Card (380px) */}
        <div className="billing-general-card billing-general-card-actions">
          <h3>{t('dashboard.quickActions', 'Quick actions')}</h3>
          <div className="billing-general-quick-actions">
            <button className="billing-general-quick-action">
              <span>{t('dashboard.viewInvoices', 'View my invoices')}</span>
              <span className="billing-general-quick-arrow">&gt;</span>
            </button>
            <button className="billing-general-quick-action">
              <span>{t('dashboard.managePayments', 'Manage payment methods')}</span>
              <span className="billing-general-quick-arrow">&gt;</span>
            </button>
            <button className="billing-general-quick-action">
              <span>{t('dashboard.myOrders', 'My orders')}</span>
              <span className="billing-general-quick-arrow">&gt;</span>
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: VAT Number + Payment Method */}
      <div className="billing-general-content-row">
        {/* VAT Number Card (620px) */}
        <div className="billing-general-card billing-general-card-vat">
          <h3>{t('dashboard.vatNumber', 'VAT Number')}</h3>
          <div className="billing-general-vat-section">
            <label className="billing-general-vat-label">{t('dashboard.vatNumberLabel', 'VAT number')}</label>
            <div className="billing-general-vat-row">
              <div className="billing-general-vat-input">
                <span>{vat.vatNumber || t('dashboard.noVat', 'Not defined')}</span>
              </div>
              {vat.isValidated && (
                <span className="billing-general-badge-validated">{t('dashboard.validated', 'Validated')}</span>
              )}
            </div>
            <button
              className="billing-general-btn billing-general-btn-outline"
              onClick={() => setShowVatModal(true)}
            >
              {t('dashboard.updateVat', 'Update VAT number')}
            </button>
          </div>
        </div>

        {/* Default Payment Method Card (380px) */}
        <div className="billing-general-card billing-general-card-payment">
          <h3>{t('dashboard.defaultPayment', 'Default payment method')}</h3>
          <div className="billing-general-payment-card">
            <div className="billing-general-payment-logo">VISA</div>
            <div className="billing-general-payment-details">
              <span className="billing-general-payment-number">**** **** **** {payment.last4}</span>
              <span className="billing-general-payment-expiry">{t('dashboard.expires', 'Expires')} {payment.expiry}</span>
            </div>
            {payment.isDefault && (
              <span className="billing-general-badge-default">{t('dashboard.default', 'Default')}</span>
            )}
          </div>
          <div className="billing-general-payment-buttons">
            <button className="billing-general-btn billing-general-btn-outline">
              {t('actions.manage', 'Manage')}
            </button>
            <button
              className="billing-general-btn billing-general-btn-primary"
              onClick={() => setShowPaymentAddModal(true)}
            >
              + {t('dashboard.addCard', 'Add card')}
            </button>
          </div>
        </div>
      </div>

      {/* VAT Update Modal */}
      <UpdateVatModal
        isOpen={showVatModal}
        currentVat={vat.vatNumber}
        onClose={() => setShowVatModal(false)}
        onSuccess={(newVat) => {
          setVat({ vatNumber: newVat, isValidated: true });
        }}
      />

      {/* Payment Add Modal */}
      <PaymentAddModal
        isOpen={showPaymentAddModal}
        onClose={() => setShowPaymentAddModal(false)}
        onSuccess={() => {
          setShowPaymentAddModal(false);
          loadDashboard();
        }}
      />
    </div>
  );
}
