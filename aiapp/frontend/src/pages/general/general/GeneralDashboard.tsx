// ============================================================
// GENERAL / GENERAL - Dashboard HUB Principal
// Aligne sur target SVG: target_.general.general.hub.svg
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { dashboardService } from "./GeneralDashboard.service";
import type { DashboardData, Product, Notification } from "./GeneralDashboard.service";
import "./GeneralDashboard.css";

export function GeneralDashboard() {
  const { t } = useTranslation("general/general");
  const { t: tCommon } = useTranslation("common");

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await dashboardService.getDashboardData();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="dashboard-loading">{tCommon("loading")}</div>;
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadData}>{tCommon("actions.retry")}</button>
      </div>
    );
  }

  const username = data?.username || "Admin";
  const userInfo = data?.userInfo;

  return (
    <div className="general-dashboard">
      {/* Header Row: Welcome + User Info Card */}
      <div className="dashboard-header-row">
        {/* Header Bienvenue */}
        <header className="dashboard-welcome">
          <h1>{t("welcome", { name: username, defaultValue: `Bonjour, ${username}` })}</h1>
          <p>{t("welcome_subtitle", "Bienvenue sur votre espace client OVHcloud")}</p>
        </header>

        {/* User Info Card */}
        {userInfo && (
          <div className="dashboard-user-card">
            <div className="user-card-name">{userInfo.fullName}</div>
            <div className="user-card-role">{userInfo.role}</div>
            <div className="user-card-company">{userInfo.company}</div>
            <div className="user-card-email">{userInfo.email}</div>
            <div className="user-card-nichandle">{userInfo.nichandle}</div>
          </div>
        )}
      </div>

      {/* KPI Cards Row - 3 KPIs + User Card space */}
      <div className="dashboard-kpi-row">
        <KpiCard
          label={t("kpi.products", "Produits actifs")}
          value={data?.activeProducts ?? 0}
          detail={data?.productsDetail || ""}
        />
        <KpiCard
          label={t("kpi.invoice", "Invoice en cours")}
          value={data?.currentBill ? `${data.currentBill.toFixed(2).replace(".", ",")} \u20AC` : "-"}
          detail={data?.nextDueDate ? t("kpi.next_due", { date: data.nextDueDate, defaultValue: `Prochaine \u00E9ch\u00E9ance: ${data.nextDueDate}` }) : ""}
        />
        <KpiCard
          label={t("kpi.tickets", "Tickets support")}
          value={data?.openTickets ?? 0}
          detail={data?.ticketsWaiting ? t("kpi.waiting", { count: data.ticketsWaiting, defaultValue: `${data.ticketsWaiting} en attente de r\u00E9ponse` }) : ""}
        />
      </div>

      {/* Widgets Row */}
      <div className="dashboard-widgets-row">
        {/* Widget Produits */}
        <div className="dashboard-widget dashboard-widget-products">
          <h2 className="widget-title">{t("products.title", "Mes produits")}</h2>
          <div className="widget-content">
            {data?.products && data.products.length > 0 ? (
              data.products.map((product, index) => (
                <ProductRow key={product.type} product={product} isLast={index === data.products.length - 1} />
              ))
            ) : (
              <p className="widget-empty">{t("products.empty", "Aucun produit")}</p>
            )}
          </div>
        </div>

        {/* Widget Notifications */}
        <div className="dashboard-widget dashboard-widget-notifications">
          <h2 className="widget-title">{t("notifications.title", "Notifications")}</h2>
          <div className="widget-content">
            {data?.notifications && data.notifications.length > 0 ? (
              data.notifications.map((notif) => (
                <NotificationRow key={notif.id} notification={notif} />
              ))
            ) : (
              <p className="widget-empty">{t("notifications.empty", "Aucune notification")}</p>
            )}
          </div>
          <a href="#/general/support?tab=communications" className="widget-footer-link">
            {t("notifications.view_all", "Voir toutes les notifications")} &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SUB-COMPONENTS
// ============================================================

interface KpiCardProps {
  label: string;
  value: string | number;
  detail?: string;
  link?: { text: string; href: string };
  isLast?: boolean;
}

function KpiCard({ label, value, detail, link, isLast }: KpiCardProps) {
  return (
    <div className={`dashboard-kpi-card ${isLast ? "dashboard-kpi-card-last" : ""}`}>
      <span className="kpi-label">{label}</span>
      <span className="kpi-value">{value}</span>
      {detail && <span className="kpi-detail">{detail}</span>}
      {link && (
        <a href={link.href} className="kpi-link">{link.text} &rarr;</a>
      )}
    </div>
  );
}

interface ProductRowProps {
  product: Product;
  isLast: boolean;
}

function ProductRow({ product, isLast }: ProductRowProps) {
  const iconBg = getProductIconBg(product.type);

  return (
    <>
      <div className="product-row">
        <div className="product-icon" style={{ backgroundColor: iconBg }}>
          {product.icon}
        </div>
        <div className="product-info">
          <span className="product-name">{product.name}</span>
          <span className="product-detail">{product.detail}</span>
        </div>
        <a href={product.href} className="product-link">G&eacute;rer &rarr;</a>
      </div>
      {!isLast && <div className="product-divider" />}
    </>
  );
}

function getProductIconBg(type: string): string {
  switch (type) {
    case "domains": return "#DBEAFE";
    case "hosting": return "#DEF7EC";
    case "public-cloud": return "#FEF3C7";
    case "vps": return "#E0E7FF";
    case "email": return "#FCE7F3";
    default: return "#F3F4F6";
  }
}

interface NotificationRowProps {
  notification: Notification;
}

function NotificationRow({ notification }: NotificationRowProps) {
  const styles = getNotificationStyles(notification.level);

  return (
    <div className="notification-row" style={{ backgroundColor: styles.bg }}>
      <span className="notification-title" style={{ color: styles.color }}>
        {styles.icon} {notification.title}
      </span>
      <span className="notification-message" style={{ color: styles.color }}>
        {notification.message}
      </span>
    </div>
  );
}

function getNotificationStyles(level: string): { bg: string; color: string; icon: string } {
  switch (level) {
    case "warning":
      return { bg: "#FEF3C7", color: "#D97706", icon: "\u26A0" };
    case "info":
      return { bg: "#DBEAFE", color: "#1E40AF", icon: "\u2139" };
    case "success":
      return { bg: "#DEF7EC", color: "#059669", icon: "\u2713" };
    case "error":
      return { bg: "#FEE2E2", color: "#DC2626", icon: "\u2717" };
    default:
      return { bg: "#F3F4F6", color: "#6B7280", icon: "\u2022" };
  }
}

export default GeneralDashboard;
