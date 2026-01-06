// ============================================================
// GENERAL / GENERAL - Service Dashboard
// APIs basees sur target_.general.general.hub.txt
// ============================================================

import { ovhGet, ovh2apiGet } from "../../../services/api";

// ============================================================
// TYPES
// ============================================================

export interface Product {
  type: string;
  name: string;
  icon: string;
  detail: string;
  href: string;
}

export interface Notification {
  id: string;
  level: "warning" | "info" | "success" | "error";
  title: string;
  message: string;
  date: string;
}

export interface UserInfo {
  fullName: string;
  role: string;
  company: string;
  email: string;
  nichandle: string;
}

export interface DashboardData {
  username: string;
  userInfo: UserInfo | null;
  activeProducts: number;
  productsDetail: string;
  currentBill: number;
  nextDueDate: string;
  openTickets: number;
  ticketsWaiting: number;
  pendingOrders: number;
  products: Product[];
  notifications: Notification[];
}

interface ServiceInfo {
  serviceId: number;
  serviceType: string;
  serviceName?: string;
  displayName?: string;
}

// ============================================================
// API SERVICE
// ============================================================

export const dashboardService = {
  async getDashboardData(): Promise<DashboardData> {
    // Parallel API calls
    const [
      meResult,
      servicesResult,
      billsResult,
      ticketsResult,
      ordersResult,
      notificationsResult,
    ] = await Promise.allSettled([
      ovhGet<{ firstname?: string; name?: string; nichandle: string; email?: string; legalform?: string; organisation?: string; companyNationalIdentificationNumber?: string }>("/me"),
      ovh2apiGet<{ data: ServiceInfo[] }>("/services"),
      ovhGet<Array<{ billId: string; date: string; priceWithTax: { value: number } }>>("/me/bill?date.from=" + getLastMonthDate()),
      ovhGet<Array<{ ticketId: number; state: string }>>("/support/tickets?status=open"),
      ovhGet<Array<{ orderId: number; date: string }>>("/me/order?date.from=" + getLastMonthDate()),
      this.getNotifications(),
    ]);

    // Parse user
    const me = meResult.status === "fulfilled" ? meResult.value : null;
    const username = me?.firstname || me?.nichandle || "Admin";

    // Build user info card
    const userInfo: UserInfo | null = me ? {
      fullName: [me.firstname, me.name].filter(Boolean).join(" ") || me.nichandle,
      role: me.legalform === "corporation" ? "Administrateur" : "Particulier",
      company: me.companyNationalIdentificationNumber || me.organisation || "",
      email: me.email || "",
      nichandle: me.nichandle,
    } : null;

    // Parse services from API 2.0
    const servicesResponse = servicesResult.status === "fulfilled" ? servicesResult.value : null;
    const services: ServiceInfo[] = Array.isArray(servicesResponse?.data) ? servicesResponse.data : [];
    const activeProducts = services.length;
    const productsDetail = this.getProductsDetailFromServices(services);

    // Parse billing
    const bills = billsResult.status === "fulfilled" ? billsResult.value : [];
    const currentBill = bills.length > 0 ? bills[0].priceWithTax?.value || 0 : 0;
    const nextDueDate = getNextDueDate();

    // Parse tickets
    const tickets = ticketsResult.status === "fulfilled" ? ticketsResult.value : [];
    const openTickets = tickets.length;
    const ticketsWaiting = tickets.filter(t => t.state === "waitingAnswer" || t.state === "open").length;

    // Parse orders
    const orders = ordersResult.status === "fulfilled" ? ordersResult.value : [];
    const pendingOrders = orders.length;

    // Parse notifications
    const notifications = notificationsResult.status === "fulfilled" ? notificationsResult.value : [];

    // Build products list
    const products = this.buildProductsListFromServices(services);

    return {
      username,
      userInfo,
      activeProducts,
      productsDetail,
      currentBill,
      nextDueDate,
      openTickets,
      ticketsWaiting,
      pendingOrders,
      products,
      notifications,
    };
  },

  getProductsDetailFromServices(services: ServiceInfo[]): string {
    const counts: Record<string, number> = {};
    for (const svc of services) {
      const type = normalizeServiceType(svc.serviceType);
      counts[type] = (counts[type] || 0) + 1;
    }

    const parts: string[] = [];
    if (counts["domain"]) parts.push(`${counts["domain"]} Domains`);
    if (counts["hosting"]) parts.push(`${counts["hosting"]} Hosting`);
    if (counts["vps"]) parts.push(`${counts["vps"]} VPS`);
    if (counts["cloud"]) parts.push(`${counts["cloud"]} Public Cloud`);
    if (counts["dedicated"]) parts.push(`${counts["dedicated"]} Dedicated`);
    if (counts["email"]) parts.push(`${counts["email"]} Emails`);

    return parts.join(" \u2022 ") || `${services.length} services`;
  },

  buildProductsListFromServices(services: ServiceInfo[]): Product[] {
    const counts: Record<string, number> = {};
    for (const svc of services) {
      const type = normalizeServiceType(svc.serviceType);
      counts[type] = (counts[type] || 0) + 1;
    }

    const products: Product[] = [];

    if (counts["domain"]) {
      products.push({
        type: "domains",
        name: "Domains",
        icon: "\uD83C\uDF10",
        detail: `${counts["domain"]} domains actifs`,
        href: "#/web-cloud/domains",
      });
    }

    if (counts["hosting"]) {
      products.push({
        type: "hosting",
        name: "H\u00E9bergement Web",
        icon: "\uD83D\uDDA5\uFE0F",
        detail: `${counts["hosting"]} h\u00E9bergements`,
        href: "#/web-cloud/hosting",
      });
    }

    if (counts["cloud"] || counts["vps"]) {
      const cloudCount = counts["cloud"] || 0;
      const vpsCount = counts["vps"] || 0;
      products.push({
        type: "public-cloud",
        name: "Public Cloud",
        icon: "\u2601\uFE0F",
        detail: `${cloudCount + vpsCount} services`,
        href: "#/public-cloud/general",
      });
    }

    if (counts["dedicated"]) {
      products.push({
        type: "dedicated",
        name: "Serveurs D\u00E9di\u00E9s",
        icon: "\uD83D\uDDA5\uFE0F",
        detail: `${counts["dedicated"]} serveurs`,
        href: "#/bare-metal/dedicated",
      });
    }

    if (counts["email"]) {
      products.push({
        type: "email",
        name: "Emails",
        icon: "\uD83D\uDCE7",
        detail: `${counts["email"]} services`,
        href: "#/web-cloud/emails",
      });
    }

    return products;
  },

  async getNotifications(): Promise<Notification[]> {
    const notifications: Notification[] = [];
    const now = new Date();
    const fourteenDaysAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    // Parallel fetch all notification sources
    const [
      debtsResult,
      paymentMethodsResult,
      agreementsResult,
      ticketsResult,
      tasksResult,
      ordersResult,
      billsResult,
    ] = await Promise.allSettled([
      ovhGet<string[]>("/me/debtAccount/debt"),
      this.getPaymentMethodsForNotif(),
      ovhGet<Array<{ id: number; agreed: string; contractId: number }>>("/me/agreements"),
      ovhGet<number[]>("/support/tickets?status=open"),
      ovhGet<number[]>("/me/task/domain"),
      ovhGet<number[]>(`/me/order?date.from=${fourteenDaysAgo}`),
      ovhGet<string[]>(`/me/bill?date.from=${fourteenDaysAgo}`),
    ]);

    // 1. Debts (error)
    if (debtsResult.status === "fulfilled" && Array.isArray(debtsResult.value) && debtsResult.value.length > 0) {
      notifications.push({
        id: "debt-alert",
        level: "error",
        title: "Impay\u00E9",
        message: `Vous avez ${debtsResult.value.length} dette(s) en attente de paiement`,
        date: now.toISOString(),
      });
    }

    // 2. Credit card expiring soon (warning)
    if (paymentMethodsResult.status === "fulfilled" && Array.isArray(paymentMethodsResult.value)) {
      for (const pm of paymentMethodsResult.value) {
        if (pm.expirationDate && pm.paymentType === "CREDIT_CARD") {
          const expDate = new Date(pm.expirationDate);
          if (expDate <= thirtyDaysFromNow && expDate >= now) {
            notifications.push({
              id: `cb-expire-${pm.paymentMethodId}`,
              level: "warning",
              title: "Carte bancaire",
              message: `Votre CB ${pm.label || ""} expire le ${expDate.toLocaleDateString("fr-FR")}`,
              date: now.toISOString(),
            });
          }
        }
      }
    }

    // 3. Agreements to validate (warning)
    if (agreementsResult.status === "fulfilled" && Array.isArray(agreementsResult.value)) {
      const pending = agreementsResult.value.filter(a => a.agreed !== "ok" && a.agreed !== "accepted");
      if (pending.length > 0) {
        notifications.push({
          id: "agreements-pending",
          level: "warning",
          title: "Contrats",
          message: `${pending.length} contrat(s) \u00E0 valider`,
          date: now.toISOString(),
        });
      }
    }

    // 4. Open tickets (warning)
    if (ticketsResult.status === "fulfilled" && Array.isArray(ticketsResult.value) && ticketsResult.value.length > 0) {
      notifications.push({
        id: "tickets-open",
        level: "warning",
        title: "Support",
        message: `${ticketsResult.value.length} ticket(s) ouvert(s)`,
        date: now.toISOString(),
      });
    }

    // 5. Domain tasks (info)
    if (tasksResult.status === "fulfilled" && Array.isArray(tasksResult.value) && tasksResult.value.length > 0) {
      notifications.push({
        id: "tasks-domain",
        level: "info",
        title: "T\u00E2ches",
        message: `${tasksResult.value.length} t\u00E2che(s) domain en cours`,
        date: now.toISOString(),
      });
    }

    // 6. Recent orders (info)
    if (ordersResult.status === "fulfilled" && Array.isArray(ordersResult.value) && ordersResult.value.length > 0) {
      notifications.push({
        id: "orders-recent",
        level: "info",
        title: "Commandes",
        message: `${ordersResult.value.length} commande(s) ces 14 derniers jours`,
        date: now.toISOString(),
      });
    }

    // 7. Recent bills (info)
    if (billsResult.status === "fulfilled" && Array.isArray(billsResult.value) && billsResult.value.length > 0) {
      notifications.push({
        id: "bills-recent",
        level: "info",
        title: "Factures",
        message: `${billsResult.value.length} facture(s) ces 14 derniers jours`,
        date: now.toISOString(),
      });
    }

    // Sort: error first, then warning, then info
    const levelOrder: Record<string, number> = { error: 0, warning: 1, info: 2, success: 3 };
    notifications.sort((a, b) => (levelOrder[a.level] ?? 9) - (levelOrder[b.level] ?? 9));

    return notifications.slice(0, 5);
  },

  async getPaymentMethodsForNotif(): Promise<Array<{ paymentMethodId: number; paymentType: string; expirationDate?: string; label?: string }>> {
    try {
      const ids = await ovhGet<number[]>("/me/payment/method");
      if (!Array.isArray(ids) || ids.length === 0) return [];
      const methods = await Promise.all(
        ids.map(id => ovhGet<{ paymentMethodId: number; paymentType: string; expirationDate?: string; label?: string }>(`/me/payment/method/${id}`).catch(() => null))
      );
      return methods.filter((m): m is NonNullable<typeof m> => m !== null);
    } catch {
      return [];
    }
  },
};

// ============================================================
// HELPERS
// ============================================================

function getLastMonthDate(): string {
  const d = new Date();
  d.setMonth(d.getMonth() - 1);
  return d.toISOString().split("T")[0];
}

function getNextDueDate(): string {
  const d = new Date();
  d.setMonth(d.getMonth() + 1);
  d.setDate(1);
  return d.toLocaleDateString("fr-FR");
}

function mapNotificationLevel(level?: string): "warning" | "info" | "success" | "error" {
  switch (level?.toLowerCase()) {
    case "warning":
    case "warn":
      return "warning";
    case "error":
    case "critical":
      return "error";
    case "success":
    case "ok":
      return "success";
    default:
      return "info";
  }
}

function getNotificationTitle(level?: string): string {
  switch (level?.toLowerCase()) {
    case "warning":
    case "warn":
      return "Renewal \u00E0 venir";
    case "error":
    case "critical":
      return "Erreur";
    case "success":
    case "ok":
      return "Order livr\u00E9e";
    default:
      return "Information";
  }
}

function normalizeServiceType(serviceType?: string): string {
  if (!serviceType) return "other";
  const type = serviceType.toUpperCase();

  if (type.includes("DOMAIN")) return "domain";
  if (type.includes("HOSTING") || type.includes("WEB")) return "hosting";
  if (type.includes("VPS")) return "vps";
  if (type.includes("CLOUD") || type.includes("PCI")) return "cloud";
  if (type.includes("DEDICATED") || type.includes("SERVER")) return "dedicated";
  if (type.includes("EMAIL") || type.includes("EXCHANGE") || type.includes("ZIMBRA")) return "email";
  if (type.includes("IP")) return "ip";
  if (type.includes("VRACK")) return "vrack";
  if (type.includes("CDN")) return "cdn";
  if (type.includes("SSL")) return "ssl";
  if (type.includes("DNS")) return "dns";

  return "other";
}
