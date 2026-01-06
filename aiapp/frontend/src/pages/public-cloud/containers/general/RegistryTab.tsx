// ============================================================
// PUBLIC-CLOUD / CONTAINERS / REGISTRY - Composant ISOLÉ
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getRegistries } from "./RegistryTab.service";
import type { Registry } from "../../containers.types";
import "./RegistryTab.css";

interface RegistryTabProps {
  projectId: string;
}

export function RegistryTab({ projectId }: RegistryTabProps) {
  const { t } = useTranslation("public-cloud/containers/registry");
  const { t: tCommon } = useTranslation("common");

  const [registries, setRegistries] = useState<Registry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, [projectId]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getRegistries(projectId);
      setRegistries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur");
    } finally {
      setLoading(false);
    }
  };

  const formatSize = (bytes: number) => {
    const gb = bytes / (1024 * 1024 * 1024);
    return `${gb.toFixed(2)} GB`;
  };

  const getStatusBadge = (status: string) => {
    const classes: Record<string, string> = {
      READY: "reg-badge-success",
      INSTALLING: "reg-badge-warning",
      ERROR: "reg-badge-error",
    };
    return <span className={`reg-status-badge ${classes[status] || ""}`}>{status}</span>;
  };

  if (loading) {
    return <div className="reg-loading">{tCommon("loading")}</div>;
  }

  if (error) {
    return (
      <div className="reg-error">
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadData}>{tCommon("actions.retry")}</button>
      </div>
    );
  }

  return (
    <div className="reg-tab">
      <div className="reg-toolbar">
        <h2>{t("title", "Private Registry")}</h2>
        <div className="reg-actions">
          <button className="btn btn-outline" onClick={loadData}>
            {tCommon("actions.refresh")}
          </button>
          <button className="btn btn-primary">
            {t("actions.create", "Créer un registry")}
          </button>
        </div>
      </div>

      {registries.length === 0 ? (
        <div className="reg-empty">
          <p>{t("empty.message", "Aucun Private Registry")}</p>
        </div>
      ) : (
        <table className="reg-table">
          <thead>
            <tr>
              <th>{t("table.name", "Nom")}</th>
              <th>{t("table.region", "Région")}</th>
              <th>{t("table.url", "URL")}</th>
              <th>{t("table.size", "Taille")}</th>
              <th>{t("table.status", "Statut")}</th>
              <th>{t("table.actions", "Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {registries.map((reg) => (
              <tr key={reg.id}>
                <td>{reg.name}</td>
                <td>{reg.region}</td>
                <td className="reg-mono">{reg.url}</td>
                <td>{formatSize(reg.size)}</td>
                <td>{getStatusBadge(reg.status)}</td>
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
export default RegistryTab;
