// ============================================================
// PRIVATE-CLOUD / STORAGE / SNAPSHOTS - Tab Snapshots
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSnapshots, Snapshot } from "./SnapshotsTab.service";
import "./SnapshotsTab.css";

interface SnapshotsTabProps {
  serviceId: string;
}

export function SnapshotsTab({ serviceId }: SnapshotsTabProps) {
  const { t } = useTranslation("private-cloud/storage/snapshots");
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (serviceId) {
      getSnapshots(serviceId)
        .then(setSnapshots)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [serviceId]);

  if (loading) {
    return <div className="snapshots-loading">{t("loading", "Chargement...")}</div>;
  }

  return (
    <div className="snapshots-tab">
      <div className="snapshots-header">
        <h2>{t("title", "Snapshots")}</h2>
      </div>

      {snapshots.length === 0 ? (
        <div className="snapshots-empty">{t("empty", "Aucun snapshot")}</div>
      ) : (
        <table className="snapshots-table">
          <thead>
            <tr>
              <th>{t("columns.partition", "Partition")}</th>
              <th>{t("columns.date", "Date")}</th>
              <th>{t("columns.type", "Type")}</th>
              <th>{t("columns.actions", "Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {snapshots.map((snapshot) => (
              <tr key={snapshot.snapshotId}>
                <td>{snapshot.partitionName}</td>
                <td>{new Date(snapshot.creationDate).toLocaleString()}</td>
                <td>
                  <span className={`badge badge-${snapshot.type}`}>
                    {snapshot.type === "manual" ? t("types.manual", "Manuel") : t("types.automatic", "Auto")}
                  </span>
                </td>
                <td>
                  <button className="btn-icon">{t("actions.restore", "Restaurer")}</button>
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

export default SnapshotsTab;
