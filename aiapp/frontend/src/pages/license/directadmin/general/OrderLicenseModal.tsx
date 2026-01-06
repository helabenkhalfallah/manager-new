// LICENCE / DIRECTADMIN / GENERAL - OrderLicenseModal
// ============================================================
// MODAL: OrderLicenseModal - Commander une nouvelle licence DirectAdmin
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPost } from "@/services/api";

interface OrderLicenseModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

// ============ ICONS ============

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 6L6 18M6 6l12 12"/>
  </svg>
);

const ServerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
    <line x1="6" y1="6" x2="6.01" y2="6"/>
    <line x1="6" y1="18" x2="6.01" y2="18"/>
  </svg>
);

// ============ STYLES ============

const styles = {
  overlay: {
    position: "fixed" as const,
    inset: 0,
    background: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modal: {
    background: "var(--color-bg-primary, white)",
    borderRadius: "var(--radius-lg, 8px)",
    width: "100%",
    maxWidth: "500px",
    maxHeight: "90vh",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column" as const,
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "var(--space-4, 16px)",
    borderBottom: "1px solid var(--color-border, #e5e7eb)",
  },
  headerTitle: {
    margin: 0,
    fontSize: "var(--font-size-lg, 18px)",
    fontWeight: "var(--font-weight-semibold, 600)" as const,
    color: "var(--color-text-primary, #111827)",
  },
  closeBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "var(--space-1, 4px)",
    color: "var(--color-text-secondary, #6b7280)",
    borderRadius: "var(--radius-sm, 4px)",
  },
  content: {
    padding: "var(--space-4, 16px)",
    overflowY: "auto" as const,
  },
  field: {
    marginBottom: "var(--space-4, 16px)",
  },
  label: {
    display: "block",
    marginBottom: "var(--space-2, 8px)",
    fontSize: "var(--font-size-sm, 14px)",
    fontWeight: "var(--font-weight-medium, 500)" as const,
    color: "var(--color-text-primary, #111827)",
  },
  input: {
    width: "100%",
    padding: "var(--space-2, 8px) var(--space-3, 12px)",
    border: "1px solid var(--color-border, #e5e7eb)",
    borderRadius: "var(--radius-md, 6px)",
    fontSize: "var(--font-size-md, 16px)",
    fontFamily: "var(--font-mono, monospace)",
    boxSizing: "border-box" as const,
  },
  select: {
    width: "100%",
    padding: "var(--space-2, 8px) var(--space-3, 12px)",
    border: "1px solid var(--color-border, #e5e7eb)",
    borderRadius: "var(--radius-md, 6px)",
    fontSize: "var(--font-size-md, 16px)",
    background: "var(--color-bg-primary, white)",
    cursor: "pointer",
    boxSizing: "border-box" as const,
  },
  infoBanner: {
    display: "flex",
    alignItems: "flex-start",
    gap: "var(--space-3, 12px)",
    padding: "var(--space-3, 12px)",
    background: "var(--color-info-bg, #eff6ff)",
    border: "1px solid var(--color-info, #3b82f6)",
    borderRadius: "var(--radius-md, 6px)",
    marginBottom: "var(--space-4, 16px)",
    fontSize: "var(--font-size-sm, 14px)",
    color: "var(--color-info, #1d4ed8)",
  },
  price: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "var(--space-3, 12px)",
    background: "var(--color-bg-secondary, #f9fafb)",
    borderRadius: "var(--radius-md, 6px)",
    marginBottom: "var(--space-4, 16px)",
  },
  priceLabel: {
    fontSize: "var(--font-size-sm, 14px)",
    color: "var(--color-text-secondary, #6b7280)",
  },
  priceValue: {
    fontSize: "var(--font-size-lg, 18px)",
    fontWeight: "var(--font-weight-semibold, 600)" as const,
    color: "var(--color-text-primary, #111827)",
  },
  error: {
    padding: "var(--space-3, 12px)",
    background: "var(--color-danger-bg, #fee2e2)",
    border: "1px solid var(--color-danger, #dc2626)",
    borderRadius: "var(--radius-md, 6px)",
    color: "var(--color-danger, #dc2626)",
    fontSize: "var(--font-size-sm, 14px)",
    marginBottom: "var(--space-4, 16px)",
  },
  footer: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "var(--space-3, 12px)",
    padding: "var(--space-4, 16px)",
    borderTop: "1px solid var(--color-border, #e5e7eb)",
  },
  btnSecondary: {
    padding: "var(--space-2, 8px) var(--space-4, 16px)",
    background: "transparent",
    border: "1px solid var(--color-border, #e5e7eb)",
    borderRadius: "var(--radius-md, 6px)",
    fontSize: "var(--font-size-sm, 14px)",
    fontWeight: "var(--font-weight-medium, 500)" as const,
    color: "var(--color-text-primary, #111827)",
    cursor: "pointer",
  },
  btnPrimary: {
    padding: "var(--space-2, 8px) var(--space-4, 16px)",
    background: "var(--color-primary-500, #0050d3)",
    border: "1px solid var(--color-primary-500, #0050d3)",
    borderRadius: "var(--radius-md, 6px)",
    fontSize: "var(--font-size-sm, 14px)",
    fontWeight: "var(--font-weight-medium, 500)" as const,
    color: "white",
    cursor: "pointer",
  },
};

// ============ TYPES ============

interface DirectAdminVersion {
  version: string;
  label: string;
}

// ============ COMPOSANT ============

export function OrderLicenseModal({ onClose, onSuccess }: OrderLicenseModalProps) {
  const { t } = useTranslation("licence/directadmin");
  const { t: tCommon } = useTranslation("common");

  const [ip, setIp] = useState("");
  const [version, setVersion] = useState("standard");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Available versions
  const versions: DirectAdminVersion[] = [
    { version: "standard", label: t("order.versions.standard") },
    { version: "lite", label: t("order.versions.lite") },
    { version: "pro", label: t("order.versions.pro") },
  ];

  // Price per version (example)
  const prices: Record<string, number> = {
    lite: 9.99,
    standard: 14.99,
    pro: 29.99,
  };

  const handleSubmit = async () => {
    if (!ip.trim()) {
      setError(t("order.errors.ipRequired"));
      return;
    }

    // Basic IP validation
    const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipPattern.test(ip.trim())) {
      setError(t("order.errors.invalidIp"));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Check if IP is eligible for license
      await ovhGet<unknown>(`/license/directadmin/orderableVersions`, {
        params: { ip: ip.trim() },
      });

      // Create order - redirect to OVH order page
      const orderUrl = `https://www.ovh.com/manager/dedicated/#/configuration/license/order/directadmin?ip=${encodeURIComponent(ip.trim())}&version=${encodeURIComponent(version)}`;
      window.open(orderUrl, "_blank");

      onSuccess();
      onClose();
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={styles.header}>
          <h3 style={styles.headerTitle}>{t("order.title")}</h3>
          <button style={styles.closeBtn} onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        {/* Content */}
        <div style={styles.content}>
          <div style={styles.infoBanner}>
            <ServerIcon />
            <span>{t("order.info")}</span>
          </div>

          {/* IP Field */}
          <div style={styles.field}>
            <label style={styles.label}>{t("order.fields.ip")}</label>
            <input
              type="text"
              style={styles.input}
              value={ip}
              onChange={(e) => setIp(e.target.value)}
              placeholder="192.168.1.1"
              disabled={loading}
            />
          </div>

          {/* Version Field */}
          <div style={styles.field}>
            <label style={styles.label}>{t("order.fields.version")}</label>
            <select
              style={styles.select}
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              disabled={loading}
            >
              {versions.map((v) => (
                <option key={v.version} value={v.version}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div style={styles.price}>
            <span style={styles.priceLabel}>{t("order.priceLabel")}</span>
            <span style={styles.priceValue}>
              {prices[version]?.toFixed(2) ?? "0.00"} EUR HT / {t("order.month")}
            </span>
          </div>

          {error && <div style={styles.error}>{error}</div>}
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <button style={styles.btnSecondary} onClick={onClose} disabled={loading}>
            {tCommon("actions.cancel")}
          </button>
          <button style={styles.btnPrimary} onClick={handleSubmit} disabled={loading}>
            {loading ? "..." : t("order.submit")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderLicenseModal;
