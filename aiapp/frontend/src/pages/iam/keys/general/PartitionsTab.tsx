// IAM / KEYS / HSM - PartitionsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getHsmPartitions, HsmPartition } from "./PartitionsTab.service";
import "./PartitionsTab.css";

interface Props {
  hsmId?: string;
}

export function PartitionsTab({ hsmId }: Props) {
  const { t } = useTranslation("iam/keys");
  const [partitions, setPartitions] = useState<HsmPartition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (hsmId) {
      loadPartitions();
    } else {
      setLoading(false);
    }
  }, [hsmId]);

  const loadPartitions = async () => {
    setLoading(true);
    const data = await getHsmPartitions(hsmId || "");
    setPartitions(data);
    setLoading(false);
  };

  const getUsagePercent = (used: number, total: number) => {
    return total > 0 ? Math.round((used / total) * 100) : 0;
  };

  if (!hsmId) {
    return (
      <div className="hsm-partitions-tab">
        <div className="empty-state">
          <p>{t("hsm.selectHsmFirst", "Sélectionnez un HSM pour voir ses partitions")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="hsm-partitions-tab">
      <div className="partitions-header">
        <h3>{t("hsm.partitions", "Partitions")}</h3>
        <button className="btn-create">{t("hsm.createPartition", "Créer une partition")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : partitions.length === 0 ? (
        <div className="empty-state">
          <p>{t("hsm.noPartitions", "Aucune partition configurée")}</p>
        </div>
      ) : (
        <div className="partitions-grid">
          {partitions.map((partition) => (
            <div key={partition.name} className={`partition-card ${partition.state}`}>
              <div className="partition-header">
                <span className="partition-name">{partition.label || partition.name}</span>
                <span className={`state-badge ${partition.state}`}>{partition.state}</span>
              </div>
              <div className="partition-info">
                <span className="partition-serial">{t("hsm.serial", "S/N")}: {partition.serialNumber}</span>
              </div>
              <div className="partition-usage">
                <div className="usage-header">
                  <span>{t("hsm.slotsUsage", "Utilisation des slots")}</span>
                  <span>{partition.usedSlots} / {partition.totalSlots}</span>
                </div>
                <div className="usage-bar">
                  <div className="usage-fill" style={{ width: `${getUsagePercent(partition.usedSlots, partition.totalSlots)}%` }}></div>
                </div>
              </div>
              <div className="partition-actions">
                <button className="btn-sm">{t("common.manage", "Gérer")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PartitionsTab;
