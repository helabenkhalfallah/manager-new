// ============================================================
// PUBLIC-CLOUD / CONTAINERS / KUBERNETES - Composant ISOLÉ
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getClusters } from "./KubernetesTab.service";
import type { Cluster } from "../../containers.types";
import "./KubernetesTab.css";

interface KubernetesTabProps {
  projectId: string;
}

export function KubernetesTab({ projectId }: KubernetesTabProps) {
  const { t } = useTranslation("public-cloud/containers/kubernetes");
  const { t: tCommon } = useTranslation("common");

  const [clusters, setClusters] = useState<Cluster[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, [projectId]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getClusters(projectId);
      setClusters(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const classes: Record<string, string> = {
      READY: "k8s-badge-success",
      INSTALLING: "k8s-badge-warning",
      ERROR: "k8s-badge-error",
    };
    return <span className={`k8s-status-badge ${classes[status] || ""}`}>{status}</span>;
  };

  if (loading) {
    return <div className="k8s-loading">{tCommon("loading")}</div>;
  }

  if (error) {
    return (
      <div className="k8s-error">
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadData}>{tCommon("actions.retry")}</button>
      </div>
    );
  }

  return (
    <div className="k8s-tab">
      <div className="k8s-toolbar">
        <h2>{t("title", "Kubernetes Managed")}</h2>
        <div className="k8s-actions">
          <button className="btn btn-outline" onClick={loadData}>
            {tCommon("actions.refresh")}
          </button>
          <button className="btn btn-primary">
            {t("actions.create", "Créer un cluster")}
          </button>
        </div>
      </div>

      {clusters.length === 0 ? (
        <div className="k8s-empty">
          <p>{t("empty.message", "Aucun cluster Kubernetes")}</p>
        </div>
      ) : (
        <table className="k8s-table">
          <thead>
            <tr>
              <th>{t("table.name", "Nom")}</th>
              <th>{t("table.region", "Région")}</th>
              <th>{t("table.version", "Version")}</th>
              <th>{t("table.nodes", "Nodes")}</th>
              <th>{t("table.status", "Statut")}</th>
              <th>{t("table.actions", "Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {clusters.map((cluster) => (
              <tr key={cluster.id}>
                <td>{cluster.name}</td>
                <td>{cluster.region}</td>
                <td>{cluster.version}</td>
                <td>{cluster.nodesCount}</td>
                <td>{getStatusBadge(cluster.status)}</td>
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
export default KubernetesTab;
