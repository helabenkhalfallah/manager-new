// ============================================================
// PRIVATE-CLOUD / GENERAL - Dashboard HUB
// Agrège tous les services Private Cloud (VMware, Nutanix, etc.)
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getPrivateCloudSummary } from "./GeneralDashboard.service";
import type { ServiceCount } from "../general.types";
import "./GeneralDashboard.css";

export function GeneralDashboard() {
  const { t } = useTranslation("private-cloud/general");
  const { t: tCommon } = useTranslation("common");

  const [services, setServices] = useState<ServiceCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getPrivateCloudSummary();
      setServices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="hpc-dashboard-loading">{tCommon("loading")}</div>;
  }

  if (error) {
    return (
      <div className="hpc-dashboard-error">
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadData}>{tCommon("actions.retry")}</button>
      </div>
    );
  }

  return (
    <div className="hpc-dashboard">
      <header className="hpc-dashboard-header">
        <h1>{t("title", "Hosted Private Cloud")}</h1>
        <p>{t("subtitle", "Vue d'ensemble de vos infrastructures privées")}</p>
      </header>

      <div className="hpc-dashboard-grid">
        <div className="hpc-service-card">
          <div className="hpc-service-icon">🖥️</div>
          <div className="hpc-service-info">
            <h3>{t("services.vmware", "VMware on OVHcloud")}</h3>
            <p className="hpc-service-count">
              {services.find(s => s.type === "vmware")?.count || 0} {t("services.count", "services")}
            </p>
          </div>
        </div>

        <div className="hpc-service-card">
          <div className="hpc-service-icon">🔷</div>
          <div className="hpc-service-info">
            <h3>{t("services.nutanix", "Nutanix")}</h3>
            <p className="hpc-service-count">
              {services.find(s => s.type === "nutanix")?.count || 0} {t("services.count", "services")}
            </p>
          </div>
        </div>

        <div className="hpc-service-card">
          <div className="hpc-service-icon">🏢</div>
          <div className="hpc-service-info">
            <h3>{t("services.managedBaremetal", "Managed Bare Metal")}</h3>
            <p className="hpc-service-count">
              {services.find(s => s.type === "managed-baremetal")?.count || 0} {t("services.count", "services")}
            </p>
          </div>
        </div>

        <div className="hpc-service-card">
          <div className="hpc-service-icon">💾</div>
          <div className="hpc-service-info">
            <h3>{t("services.storage", "NAS-HA")}</h3>
            <p className="hpc-service-count">
              {services.find(s => s.type === "storage")?.count || 0} {t("services.count", "services")}
            </p>
          </div>
        </div>

        <div className="hpc-service-card">
          <div className="hpc-service-icon">🔐</div>
          <div className="hpc-service-info">
            <h3>{t("services.veeam", "Veeam Enterprise")}</h3>
            <p className="hpc-service-count">
              {services.find(s => s.type === "veeam")?.count || 0} {t("services.count", "services")}
            </p>
          </div>
        </div>

        <div className="hpc-service-card">
          <div className="hpc-service-icon">📊</div>
          <div className="hpc-service-info">
            <h3>{t("services.sap", "SAP HANA")}</h3>
            <p className="hpc-service-count">
              {services.find(s => s.type === "sap")?.count || 0} {t("services.count", "services")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default GeneralDashboard;
