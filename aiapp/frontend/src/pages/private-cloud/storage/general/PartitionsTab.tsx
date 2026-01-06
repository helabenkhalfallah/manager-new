// ============================================================
// PRIVATE-CLOUD / STORAGE / PARTITIONS - Tab Partitions
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getPartitions, Partition } from "./PartitionsTab.service";
import "./PartitionsTab.css";

interface PartitionsTabProps {
  serviceId: string;
}

export function PartitionsTab({ serviceId }: PartitionsTabProps) {
  const { t } = useTranslation("private-cloud/storage/partitions");
  const [partitions, setPartitions] = useState<Partition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (serviceId) {
      getPartitions(serviceId)
        .then(setPartitions)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [serviceId]);

  if (loading) {
    return <div className="partitions-loading">{t("loading", "Chargement...")}</div>;
  }

  return (
    <div className="partitions-tab">
      <div className="partitions-header">
        <h2>{t("title", "Partitions")}</h2>
        <button className="btn-primary">{t("actions.create", "Créer une partition")}</button>
      </div>

      {partitions.length === 0 ? (
        <div className="partitions-empty">{t("empty", "Aucune partition")}</div>
      ) : (
        <table className="partitions-table">
          <thead>
            <tr>
              <th>{t("columns.name", "Nom")}</th>
              <th>{t("columns.size", "Taille")}</th>
              <th>{t("columns.protocol", "Protocole")}</th>
              <th>{t("columns.description", "Description")}</th>
              <th>{t("columns.actions", "Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {partitions.map((partition) => (
              <tr key={partition.partitionName}>
                <td>{partition.partitionName}</td>
                <td>{partition.size} Go</td>
                <td>{partition.protocol}</td>
                <td>{partition.partitionDescription || "-"}</td>
                <td>
                  <button className="btn-icon">{t("actions.edit", "Modifier")}</button>
                  <button className="btn-icon btn-danger">{t("actions.delete", "Supprimer")}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PartitionsTab;
