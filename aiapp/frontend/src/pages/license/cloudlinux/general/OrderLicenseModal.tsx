// LICENCE / CLOUDLINUX / GENERAL - OrderLicenseModal
// ============================================================
// Modal to order a new CloudLinux license
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhGet, ovhPost } from "@/services/api";
import "./OrderLicenseModal.css";

interface OrderLicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

interface LicenseOption {
  planCode: string;
  productName: string;
  prices: Array<{
    duration: string;
    price: {
      text: string;
      value: number;
    };
  }>;
}

export function OrderLicenseModal({ isOpen, onClose, onSuccess }: OrderLicenseModalProps) {
  const { t } = useTranslation("licence/cloudlinux");
  const { t: tCommon } = useTranslation("common");

  const [step, setStep] = useState<"config" | "confirm" | "success">("config");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [ip, setIp] = useState("");
  const [version, setVersion] = useState("CLOUDLINUX-SOLO");
  const [duration, setDuration] = useState("P1M");

  // Catalog data
  const [options, setOptions] = useState<LicenseOption[]>([]);
  const [selectedOption, setSelectedOption] = useState<LicenseOption | null>(null);
  const [cartId, setCartId] = useState<string | null>(null);

  const versions = [
    { value: "CLOUDLINUX-SOLO", label: "CloudLinux Solo" },
    { value: "CLOUDLINUX-ADMIN", label: "CloudLinux Admin" },
    { value: "CLOUDLINUX-PRO", label: "CloudLinux Pro" },
  ];

  const durations = [
    { value: "P1M", label: t("order.durations.monthly") },
    { value: "P1Y", label: t("order.durations.yearly") },
  ];

  const loadOptions = async () => {
    setLoading(true);
    setError(null);
    try {
      // Get available license options from catalog
      const catalog = await ovhGet<LicenseOption[]>("/order/catalog/public/licenses");
      const cloudlinuxOptions = catalog.filter(opt =>
        opt.planCode.toLowerCase().includes("cloudlinux")
      );
      setOptions(cloudlinuxOptions);

      // Find selected option
      const selected = cloudlinuxOptions.find(opt =>
        opt.planCode.toUpperCase().includes(version)
      );
      setSelectedOption(selected || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    if (!ip.trim()) {
      setError(t("order.errors.ipRequired"));
      return;
    }

    // Validate IP format
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(ip.trim())) {
      setError(t("order.errors.invalidIp"));
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // Create cart
      const cart = await ovhPost<{ cartId: string }>("/order/cart", {
        ovhSubsidiary: "FR",
      });
      setCartId(cart.cartId);

      // Assign cart
      await ovhPost(`/order/cart/${cart.cartId}/assign`, {});

      // Add license to cart
      await ovhPost(`/order/cart/${cart.cartId}/license/cloudlinux`, {
        duration,
        planCode: version,
        pricingMode: "default",
        quantity: 1,
      });

      // Configure IP
      await ovhPost(`/order/cart/${cart.cartId}/item/0/configuration`, {
        label: "ip",
        value: ip.trim(),
      });

      setStep("confirm");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async () => {
    if (!cartId) return;

    setLoading(true);
    setError(null);
    try {
      // Checkout cart
      await ovhPost(`/order/cart/${cartId}/checkout`, {
        autoPayWithPreferredPaymentMethod: false,
        waiveRetractationPeriod: false,
      });

      setStep("success");
      onSuccess?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep("config");
    setIp("");
    setVersion("CLOUDLINUX-SOLO");
    setDuration("P1M");
    setError(null);
    setCartId(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="order-license-modal-overlay" onClick={handleClose}>
      <div className="order-license-modal" onClick={(e) => e.stopPropagation()}>
        <div className="order-license-modal-header">
          <h2>{t("order.title")}</h2>
          <button className="order-license-modal-close" onClick={handleClose}>
            &times;
          </button>
        </div>

        <div className="order-license-modal-body">
          {error && (
            <div className="order-license-error">
              {error}
              <button onClick={() => setError(null)}>&times;</button>
            </div>
          )}

          {step === "config" && (
            <div className="order-license-config">
              <p className="order-license-description">{t("order.description")}</p>

              <div className="order-license-form-group">
                <label htmlFor="order-ip">{t("order.fields.ip")}</label>
                <input
                  id="order-ip"
                  type="text"
                  value={ip}
                  onChange={(e) => setIp(e.target.value)}
                  placeholder="192.168.1.1"
                  className="order-license-input"
                />
                <span className="order-license-hint">{t("order.hints.ip")}</span>
              </div>

              <div className="order-license-form-group">
                <label htmlFor="order-version">{t("order.fields.version")}</label>
                <select
                  id="order-version"
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  className="order-license-select"
                >
                  {versions.map((v) => (
                    <option key={v.value} value={v.value}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="order-license-form-group">
                <label htmlFor="order-duration">{t("order.fields.duration")}</label>
                <select
                  id="order-duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="order-license-select"
                >
                  {durations.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="order-license-info-box">
                <h4>{t("order.info.title")}</h4>
                <ul>
                  <li>{t("order.info.item1")}</li>
                  <li>{t("order.info.item2")}</li>
                  <li>{t("order.info.item3")}</li>
                </ul>
              </div>
            </div>
          )}

          {step === "confirm" && (
            <div className="order-license-confirm">
              <h3>{t("order.confirm.title")}</h3>
              <div className="order-license-summary">
                <div className="order-license-summary-item">
                  <span className="order-license-summary-label">{t("order.fields.ip")}</span>
                  <span className="order-license-summary-value mono">{ip}</span>
                </div>
                <div className="order-license-summary-item">
                  <span className="order-license-summary-label">{t("order.fields.version")}</span>
                  <span className="order-license-summary-value">
                    {versions.find((v) => v.value === version)?.label}
                  </span>
                </div>
                <div className="order-license-summary-item">
                  <span className="order-license-summary-label">{t("order.fields.duration")}</span>
                  <span className="order-license-summary-value">
                    {durations.find((d) => d.value === duration)?.label}
                  </span>
                </div>
              </div>
              <p className="order-license-terms">{t("order.confirm.terms")}</p>
            </div>
          )}

          {step === "success" && (
            <div className="order-license-success">
              <div className="order-license-success-icon">&#10003;</div>
              <h3>{t("order.success.title")}</h3>
              <p>{t("order.success.description")}</p>
            </div>
          )}
        </div>

        <div className="order-license-modal-footer">
          {step === "config" && (
            <>
              <button
                className="order-license-btn order-license-btn-outline"
                onClick={handleClose}
                disabled={loading}
              >
                {tCommon("actions.cancel")}
              </button>
              <button
                className="order-license-btn order-license-btn-primary"
                onClick={handleNext}
                disabled={loading || !ip.trim()}
              >
                {loading ? tCommon("loading") : tCommon("actions.next")}
              </button>
            </>
          )}

          {step === "confirm" && (
            <>
              <button
                className="order-license-btn order-license-btn-outline"
                onClick={() => setStep("config")}
                disabled={loading}
              >
                {tCommon("actions.back")}
              </button>
              <button
                className="order-license-btn order-license-btn-primary"
                onClick={handleConfirm}
                disabled={loading}
              >
                {loading ? tCommon("loading") : t("order.actions.confirm")}
              </button>
            </>
          )}

          {step === "success" && (
            <button
              className="order-license-btn order-license-btn-primary"
              onClick={handleClose}
            >
              {tCommon("actions.close")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default OrderLicenseModal;
