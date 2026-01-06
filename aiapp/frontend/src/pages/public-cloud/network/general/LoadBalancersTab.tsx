// ============================================================
// PUBLIC-CLOUD / NETWORK / LOAD-BALANCERS - Composant ISOLÉ
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getLoadBalancers } from "./LoadBalancersTab.service";
import type { LoadBalancer } from "../../network.types";
import "./LoadBalancersTab.css";

interface LoadBalancersTabProps {
  projectId: string;
}

export function LoadBalancersTab({ projectId }: LoadBalancersTabProps) {
  const { t } = useTranslation("public-cloud/network/load-balancers");
  const { t: tCommon } = useTranslation("common");

  const [loadBalancers, setLoadBalancers] = useState<LoadBalancer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, [projectId]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getLoadBalancers(projectId);
      setLoadBalancers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const classes: Record<string, string> = {
      ACTIVE: "lb-badge-success",
      PENDING_CREATE: "lb-badge-warning",
      ERROR: "lb-badge-error",
    };
    return <span className={`lb-status-badge ${classes[status] || ""}`}>{status}</span>;
  };

  if (loading) {
    return <div className="lb-loading">{tCommon("loading")}</div>;
  }

  if (error) {
    return (
      <div className="lb-error">
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadData}>{tCommon("actions.retry")}</button>
      </div>
    );
  }

  return (
    <div className="lb-tab">
      <div className="lb-toolbar">
        <h2>{t("title", "Load Balancers")}</h2>
        <div className="lb-actions">
          <button className="btn btn-outline" onClick={loadData}>
            {tCommon("actions.refresh")}
          </button>
          <button className="btn btn-primary">
            {t("actions.create", "Créer un Load Balancer")}
          </button>
        </div>
      </div>

      {loadBalancers.length === 0 ? (
        <div className="lb-empty">
          <p>{t("empty.message", "Aucun Load Balancer")}</p>
        </div>
      ) : (
        <table className="lb-table">
          <thead>
            <tr>
              <th>{t("table.name", "Nom")}</th>
              <th>{t("table.region", "Région")}</th>
              <th>{t("table.vip", "VIP")}</th>
              <th>{t("table.flavor", "Flavor")}</th>
              <th>{t("table.status", "Statut")}</th>
              <th>{t("table.actions", "Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {loadBalancers.map((lb) => (
              <tr key={lb.id}>
                <td>{lb.name}</td>
                <td>{lb.region}</td>
                <td className="lb-mono">{lb.vipAddress}</td>
                <td>{lb.flavor}</td>
                <td>{getStatusBadge(lb.status)}</td>
                <td>
                  <button className="btn btn-sm btn-outline">{tCommon("actions.manage")}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
export default LoadBalancersTab;
