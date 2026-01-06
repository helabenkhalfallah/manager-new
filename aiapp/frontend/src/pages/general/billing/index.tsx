// ============================================================
// BILLING PAGE - Facturation
// NAV1: general / NAV2: billing
// NAV3: [General] [Invoicing] [Renewal]
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getCredentials } from "../../../services/api";
import type { OvhCredentials } from "../../../types/auth.types";
// All tabs in general/
import { GeneralTab } from "./general/GeneralTab";
import { VouchersTab } from "./general/VouchersTab";
import { ContractsTab } from "./general/ContractsTab";
import { InvoicesTab } from "./general/InvoicesTab";
import { OrdersTab } from "./general/OrdersTab";
import { PaymentsTab } from "./general/PaymentsTab";
import { RefundsTab } from "./general/RefundsTab";
import { DebtsTab } from "./general/DebtsTab";
import { ServicesTab } from "./general/ServicesTab";
import { ExpirationsTab } from "./general/ExpirationsTab";
import { ResiliationsTab } from "./general/ResiliationsTab";
import { PaymentMethodsTab } from "./general/PaymentMethodsTab";
import { PrepaidTab } from "./general/PrepaidTab";
import { FidelityTab } from "./general/FidelityTab";
import "./index.css";

// ============ ICONS (inline) ============

function LockIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="48" height="48">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="16" height="16">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  );
}

// ============ HOOK (inline) ============

function useCredentials() {
  const [credentials, setCredentials] = useState<OvhCredentials | null>(null);
  useEffect(() => { setCredentials(getCredentials()); }, []);
  return credentials;
}

// ============ TYPES ============

interface BillingPageProps {
  isActive: boolean;
  initialTab?: string;
  initialNav3?: string;
}

type Nav3Type = "general" | "invoicing" | "renewal";

// NAV4 tabs per NAV3
const nav4ByNav3: Record<Nav3Type, { id: string; label: string }[]> = {
  general: [
    { id: "general", label: "General" },
    { id: "vouchers", label: "Vouchers" },
    { id: "contracts", label: "Contracts" },
  ],
  invoicing: [
    { id: "invoices", label: "Invoices" },
    { id: "orders", label: "Orders" },
    { id: "payments", label: "Payments" },
    { id: "refunds", label: "Refunds" },
    { id: "debts", label: "Debts" },
  ],
  renewal: [
    { id: "services", label: "Services" },
    { id: "expirations", label: "Expirations" },
    { id: "resiliations", label: "Resiliations" },
    { id: "paymentMethods", label: "Payment" },
    { id: "prepaid", label: "Prepaid" },
    { id: "fidelity", label: "Fidelity" },
  ],
};

// Default NAV4 per NAV3
const defaultNav4: Record<Nav3Type, string> = {
  general: "general",
  invoicing: "invoices",
  renewal: "services",
};

// ============ COMPOSANT ============

export function BillingPage({ isActive, initialTab, initialNav3 = "general" }: BillingPageProps) {
  const { t } = useTranslation('general/billing/index');
  const [activeNav3, setActiveNav3] = useState<Nav3Type>(initialNav3 as Nav3Type);
  const [activeTab, setActiveTab] = useState(initialTab || defaultNav4[initialNav3 as Nav3Type]);
  const credentials = useCredentials();

  // When NAV3 changes, reset to default NAV4 of that group
  const handleNav3Change = (nav3: Nav3Type) => {
    setActiveNav3(nav3);
    setActiveTab(defaultNav4[nav3]);
  };

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  if (!isActive) return null;

  if (!credentials) {
    return (
      <div className="billing-page billing-split-layout">
        <div className="billing-left-panel">
          <div className="billing-nav3-selector">
            <button className="billing-nav3-btn active">General</button>
            <button className="billing-nav3-btn">Invoicing</button>
            <button className="billing-nav3-btn">Renewal</button>
          </div>
        </div>
        <div className="billing-right-panel">
          <div className="billing-header">
            <div className="billing-header-content">
              <h1>{t('title', 'Billing')}</h1>
              <p className="billing-subtitle">{t('subtitleNoAuth', 'Authentication required')}</p>
            </div>
          </div>
          <div className="billing-content">
            <div className="billing-empty-state">
              <LockIcon />
              <h3>{t('authRequired.title', 'Authentication required')}</h3>
              <p>{t('authRequired.description', 'Please log in to access billing.')}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentTabs = nav4ByNav3[activeNav3] || nav4ByNav3.general;

  return (
    <div className="billing-page billing-split-layout">
      {/* LEFT PANEL - NAV3 Selector */}
      <div className="billing-left-panel">
        <div className="billing-nav3-selector">
          <button
            className={`billing-nav3-btn ${activeNav3 === "general" ? "active" : ""}`}
            onClick={() => handleNav3Change("general")}
          >
            {t('nav3.general', 'General')}
          </button>
          <button
            className={`billing-nav3-btn ${activeNav3 === "invoicing" ? "active" : ""}`}
            onClick={() => handleNav3Change("invoicing")}
          >
            {t('nav3.invoicing', 'Invoicing')}
          </button>
          <button
            className={`billing-nav3-btn ${activeNav3 === "renewal" ? "active" : ""}`}
            onClick={() => handleNav3Change("renewal")}
          >
            {t('nav3.renewal', 'Renewal')}
          </button>
        </div>
      </div>

      {/* RIGHT PANEL - Header + NAV4 Tabs + Content */}
      <div className="billing-right-panel">
        <div className="billing-header">
          <div className="billing-header-content">
            <h1>{t('title', 'Billing')}</h1>
            <p className="billing-subtitle">{t('subtitle', 'Manage your subscriptions, renewals and invoices')}</p>
          </div>
          <a href="https://help.ovhcloud.com/csm/fr-billing-faq" target="_blank" rel="noopener noreferrer" className="billing-guides-link">
            <BookIcon /> {t('guides', 'Guide')}
          </a>
        </div>

        {/* NAV4 Tabs */}
        <div className="billing-tabs-container">
          <div className="billing-tabs-list">
            {currentTabs.map((tab) => (
              <button
                key={tab.id}
                className={`billing-nav4-btn ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {t(`tabs.${tab.id}`, tab.label)}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="billing-content">
          {/* NAV3: General */}
          {activeNav3 === "general" && activeTab === "general" && <GeneralTab credentials={credentials} />}
          {activeNav3 === "general" && activeTab === "vouchers" && <VouchersTab credentials={credentials} />}
          {activeNav3 === "general" && activeTab === "contracts" && <ContractsTab credentials={credentials} />}

          {/* NAV3: Invoicing */}
          {activeNav3 === "invoicing" && activeTab === "invoices" && <InvoicesTab credentials={credentials} />}
          {activeNav3 === "invoicing" && activeTab === "orders" && <OrdersTab credentials={credentials} />}
          {activeNav3 === "invoicing" && activeTab === "payments" && <PaymentsTab credentials={credentials} />}
          {activeNav3 === "invoicing" && activeTab === "refunds" && <RefundsTab credentials={credentials} />}
          {activeNav3 === "invoicing" && activeTab === "debts" && <DebtsTab credentials={credentials} />}

          {/* NAV3: Renewal */}
          {activeNav3 === "renewal" && activeTab === "services" && <ServicesTab credentials={credentials} />}
          {activeNav3 === "renewal" && activeTab === "expirations" && <ExpirationsTab credentials={credentials} />}
          {activeNav3 === "renewal" && activeTab === "resiliations" && <ResiliationsTab credentials={credentials} />}
          {activeNav3 === "renewal" && activeTab === "paymentMethods" && <PaymentMethodsTab credentials={credentials} />}
          {activeNav3 === "renewal" && activeTab === "prepaid" && <PrepaidTab credentials={credentials} />}
          {activeNav3 === "renewal" && activeTab === "fidelity" && <FidelityTab credentials={credentials} />}
        </div>
      </div>
    </div>
  );
}

export default BillingPage;
