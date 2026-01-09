// ============================================================
// APP.TSX - New Manager OVHcloud
// Layout: Header (NAV1 Univers) + NAV2 Sections + Content
// NAV3 (sous-sections) = géré à l'intérieur de chaque page
// ============================================================

import { useEffect, useState, Suspense, lazy } from "react";
import { useTranslation } from "react-i18next";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Login from "./pages/Login";
import GeneralPage from "./pages/general/general";
import ApiPage from "./pages/general/api";
import AccountPage from "./pages/general/account";
import BillingPage from "./pages/general/billing";
import SupportPage from "./pages/general/support";
import CarbonPage from "./pages/general/carbon";
import IamPage from "./pages/iam";
import { PlaceholderPage } from "./pages/_placeholder";
import { universes } from "./components/Sidebar";
import { AccountSidebar } from "./components/AccountSidebar";
import { UniversTabs, SectionTabs, UserMenu, LoadingFallback } from "./components/HeaderNav";
import { useAppNavigation } from "./hooks/useAppNavigation";
import { log } from "./services/logger";
import * as authService from "./services/auth";
import type { OvhCredentials, OvhUser } from "./types/auth.types";
import "./design-system/tokens.css";
import "./i18n";

// ============================================================
// LAZY IMPORTS - Pages Produits
// ============================================================

// Public Cloud - Structure cible NAV2
const PublicCloudDashboard = lazy(() => import("./pages/public-cloud"));
const CloudProjectPage = lazy(() => import("./pages/public-cloud/project"));
const PciComputePage = lazy(() => import("./pages/public-cloud/compute"));
const PciStoragePage = lazy(() => import("./pages/public-cloud/storage"));
const PciNetworkPage = lazy(() => import("./pages/public-cloud/network"));
const PciDatabasesPage = lazy(() => import("./pages/public-cloud/databases"));
const PciContainersPage = lazy(() => import("./pages/public-cloud/containers"));
const PciAiMlPage = lazy(() => import("./pages/public-cloud/ai-ml"));
const PciQuantumPage = lazy(() => import("./pages/public-cloud/quantum"));

// Private Cloud
const PrivateCloudDashboard = lazy(() => import("./pages/private-cloud"));
const VmwarePage = lazy(() => import("./pages/private-cloud/vmware"));
const NutanixPage = lazy(() => import("./pages/private-cloud/nutanix"));

// Bare Metal
const BareMetalDashboard = lazy(() => import("./pages/bare-metal"));
const VpsPage = lazy(() => import("./pages/bare-metal/vps"));
const DedicatedPage = lazy(() => import("./pages/bare-metal/dedicated"));
const HousingPage = lazy(() => import("./pages/bare-metal/housing"));
const NashaPage = lazy(() => import("./pages/bare-metal/storage/file/nasha"));
const NetappPage = lazy(() => import("./pages/bare-metal/storage/file/netapp"));

// Web Cloud - 6 sections regroupées
const WebCloudDashboard = lazy(() => import("./pages/web-cloud"));
const DomainsDnsPage = lazy(() => import("./pages/web-cloud/domains"));
const HostingPage = lazy(() => import("./pages/web-cloud/hosting"));
const WordPressPage = lazy(() => import("./pages/web-cloud/wordpress"));
const EmailsPage = lazy(() => import("./pages/web-cloud/emails"));
const VoipPage = lazy(() => import("./pages/web-cloud/voip"));
const AccessPage = lazy(() => import("./pages/web-cloud/access"));

// Network
const NetworkDashboard = lazy(() => import("./pages/network"));
const IpPage = lazy(() => import("./pages/network/subnet"));
const VrackPage = lazy(() => import("./pages/network/vrack"));
const LoadBalancerPage = lazy(() => import("./pages/network/load-balancer"));
const CdnPage = lazy(() => import("./pages/network/cdn"));
const CloudConnectPage = lazy(() => import("./pages/network/ovhcloud-connect"));
// NetworkSecurityPage: security was split into anti-ddos-vac and anti-ddos-game (needs index.tsx)

// Licence
const LicenceDashboard = lazy(() => import("./pages/license"));

// IAM - Nouveaux modules
const SecretManagerPage = lazy(() => import("./pages/iam/secrets"));
const OkmsPage = lazy(() => import("./pages/iam/keys"));
const ObservabilityPage = lazy(() => import("./pages/iam/observability"));

const STORAGE_KEY = "ovh_credentials";

// ============================================================
// MAIN APP CONTENT
// ============================================================
function AppContent() {
  const { t } = useTranslation('common');
  const { t: _tNav } = useTranslation('navigation');
  const { isLoading, logout } = useAuth();

  // ---------- AUTH STATE ----------
  const [user, setUser] = useState<OvhUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [accountSidebarOpen, setAccountSidebarOpen] = useState(false);

  // ---------- NAVIGATION ----------
  const nav = useAppNavigation();

  // ---------- LOGGER NAV1/NAV2 (reset NAV3/NAV4 on section change) ----------
  useEffect(() => {
    log.setNav({ nav1: nav.activeUniverseId, nav2: nav.activeSectionId, nav3: null, nav4: null });
  }, [nav.activeUniverseId, nav.activeSectionId]);

  // ---------- LOGGER USER ID ----------
  useEffect(() => {
    if (user?.nichandle) log.setUserId(user.nichandle);
  }, [user]);

  // ---------- AUTH CHECK ----------
  useEffect(() => {
    const checkSession = async () => {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (!stored) { setChecking(false); return; }
      try {
        const credentials: OvhCredentials = JSON.parse(stored);
        if (credentials.consumerKey) {
          const me = await authService.getMe(credentials);
          setUser(me);
          sessionStorage.setItem("ovh_user", JSON.stringify(me));
          setIsAuthenticated(true);
        }
      } catch { sessionStorage.removeItem(STORAGE_KEY); }
      setChecking(false);
    };
    checkSession();
  }, []);

  // ---------- HANDLERS ----------
  const handleLogout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem("ovh_user");
    setUser(null);
    setIsAuthenticated(false);
    setAccountSidebarOpen(false);
    logout();
  };

  // ---------- LOADING ----------
  if (checking || isLoading) {
    return (
      <div className="app-loading">
        <div className="loading-text">{t('loading')}</div>
      </div>
    );
  }

  // ---------- NOT AUTHENTICATED ----------
  if (!isAuthenticated) {
    return <Login />;
  }

  // ---------- CONTENT ROUTING ----------
  const renderContent = () => {
    // GENERAL Universe (ex-HOME)
    if (nav.activeUniverseId === "general") {
      switch (nav.activeSectionId) {
        case "general-general": return <GeneralPage />;
        case "general-account": return <AccountPage user={user} isActive={true} onNavigate={nav.handleNavigate} initialTab={nav.activeTabId} />;
        case "general-billing": return <BillingPage isActive={true} initialTab={nav.activeTabId} />;
        case "general-support": return <SupportPage initialTab={nav.activeTabId} />;
        case "general-carbon": return <CarbonPage />;
        case "general-api": return <ApiPage initialTab={nav.activeTabId} />;
        default: return <GeneralPage />;
      }
    }

    // IAM Universe
    if (nav.activeUniverseId === "iam") {
      switch (nav.activeSectionId) {
        case "iam-home": return <IamPage initialTab={nav.activeTabId} />;
        case "iam-secret": return <SecretManagerPage />;
        case "iam-okms": return <OkmsPage />;
        case "iam-observability": return <ObservabilityPage />;
        default: return <IamPage initialTab={nav.activeTabId} />;
      }
    }

    // LICENCE Universe
    if (nav.activeUniverseId === "licence") {
      return <LicenceDashboard />;
    }

    // PUBLIC CLOUD Universe - Structure cible NAV2
    if (nav.activeUniverseId === "public-cloud") {
      switch (nav.activeSectionId) {
        case "pci-home": return <PublicCloudDashboard />;
        case "pci-project": return <CloudProjectPage />;
        case "pci-compute": return <PciComputePage />;
        case "pci-storage": return <PciStoragePage />;
        case "pci-network": return <PciNetworkPage />;
        case "pci-databases": return <PciDatabasesPage />;
        case "pci-containers": return <PciContainersPage />;
        case "pci-ai-ml": return <PciAiMlPage />;
        case "pci-quantum": return <PciQuantumPage />;
        default: return <PublicCloudDashboard />;
      }
    }

    // PRIVATE CLOUD Universe
    if (nav.activeUniverseId === "private-cloud") {
      switch (nav.activeSectionId) {
        case "hpc-home": return <PrivateCloudDashboard />;
        case "hpc-vmware": return <VmwarePage />;
        case "hpc-nutanix": return <NutanixPage />;
        default: return <PrivateCloudDashboard />;
      }
    }

        // BARE METAL Universe
        if (nav.activeUniverseId === "bare-metal") {
            switch (nav.activeSectionId) {
                case "bm-home": return <BareMetalDashboard />;
                case "bm-dedicated": return <DedicatedPage />;
                case "bm-vps": return <VpsPage />;
                case "bm-housing": return <HousingPage />;
                case "bm-nasha": return <NashaPage />;
                case "bm-netapp": return <NetappPage />;
                default: return <BareMetalDashboard />;
            }
        }

    // WEB CLOUD Universe - 6 sections regroupées
    if (nav.activeUniverseId === "web-cloud") {
      switch (nav.activeSectionId) {
        case "web-home": return <WebCloudDashboard onNavigate={nav.handleNavigate} />;
        case "web-domains-dns": return <DomainsDnsPage />;
        case "web-hosting": return <HostingPage />;
        case "web-wordpress": return <WordPressPage />;
        case "web-emails": return <EmailsPage />;
        case "web-voip": return <VoipPage />;
        case "web-access": return <AccessPage />;
        default: return <WebCloudDashboard onNavigate={nav.handleNavigate} />;
      }
    }

    // NETWORK Universe
    if (nav.activeUniverseId === "network") {
      switch (nav.activeSectionId) {
        case "net-home": return <NetworkDashboard />;
        case "net-ip": return <IpPage />;
        case "net-vrack": return <VrackPage />;
        case "net-lb": return <LoadBalancerPage />;
        case "net-cdn": return <CdnPage />;
        case "net-cloud-connect": return <CloudConnectPage />;
        // case "net-security": security was split into anti-ddos-vac/game
        case "net-security": return <PlaceholderPage universeI18nKey="network" sectionI18nKey="security" />;
        default: return <NetworkDashboard />;
      }
    }

    // Other universes - Placeholder
    const activeSection = nav.activeUniverse?.sections.find((s) => s.id === nav.activeSectionId);
    return (
      <PlaceholderPage
        universeI18nKey={nav.activeUniverse?.i18nKey}
        sectionI18nKey={activeSection?.i18nKey}
      />
    );
  };

  // ---------- RENDER ----------
  return (
    <div className="app-layout no-sidebar">
      <div className="main-area">
        <header className="main-header">
          <UniversTabs
            universes={universes}
            activeUniverseId={nav.activeUniverseId}
            onUniverseChange={nav.setActiveUniverseId}
          />
          <UserMenu user={user} onClick={() => setAccountSidebarOpen(!accountSidebarOpen)} />
        </header>
        {nav.activeUniverse && nav.activeUniverse.sections.length > 0 && (
          <SectionTabs
            sections={nav.activeUniverse.sections}
            activeSectionId={nav.activeSectionId}
            onSectionChange={(sectionId) => {
              nav.setActiveSectionId(sectionId);
              nav.setActiveTabId(undefined);
            }}
          />
        )}
        <main className="content-area">
          <Suspense fallback={<LoadingFallback />}>
            {renderContent()}
          </Suspense>
        </main>
      </div>
      <AccountSidebar
        user={user}
        isOpen={accountSidebarOpen}
        onClose={() => setAccountSidebarOpen(false)}
        onLogout={handleLogout}
        onNavigate={nav.handleNavigate}
      />
    </div>
  );
}

// ============================================================
// APP ROOT
// ============================================================
export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingFallback />}>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </Suspense>
    </BrowserRouter>
  );
}
