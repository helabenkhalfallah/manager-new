// ============================================================
// PRIVATE-CLOUD / STORAGE / ACCESSES - Tab Accesses
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getAccesses, Access } from "./AccessesTab.service";
import "./AccessesTab.css";

interface AccessesTabProps {
  serviceId: string;
}

export function AccessesTab({ serviceId }: AccessesTabProps) {
  const { t } = useTranslation("private-cloud/storage/accesses");
  const [accesses, setAccesses] = useState<Access[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (serviceId) {
      getAccesses(serviceId)
        .then(setAccesses)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [serviceId]);

  if (loading) {
    return <div className="accesses-loading">{t("loading", "Chargement...")}</div>;
  }

  return (
    <div className="accesses-tab">
      <div className="accesses-header">
        <h2>{t("title", "Accès")}</h2>
        <button className="btn-primary">{t("actions.add", "Ajouter un accès")}</button>
      </div>

      {accesses.length === 0 ? (
        <div className="accesses-empty">{t("empty", "Aucun accès configuré")}</div>
      ) : (
        <table className="accesses-table">
          <thead>
            <tr>
              <th>{t("columns.partition", "Partition")}</th>
              <th>{t("columns.ip", "IP")}</th>
              <th>{t("columns.type", "Type")}</th>
              <th>{t("columns.actions", "Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {accesses.map((access) => (
              <tr key={`${access.partitionName}-${access.ip}`}>
                <td>{access.partitionName}</td>
                <td><code>{access.ip}</code></td>
                <td>
                  <span className={`badge badge-${access.type}`}>
                    {access.type === "readonly" ? t("types.readonly", "Lecture") : t("types.readwrite", "Lecture/Écriture")}
                  </span>
                </td>
                <td>
                  <button className="btn-icon btn-danger">{t("actions.revoke", "Révoquer")}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AccessesTab;
