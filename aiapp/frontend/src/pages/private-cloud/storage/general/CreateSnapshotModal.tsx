// ============================================================
// PRIVATE-CLOUD / STORAGE - Modal creation snapshot
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";

interface CreateSnapshotModalProps {
  serviceId: string;
  partitionName: string;
  onClose: () => void;
  onCreated: () => void;
}

export function CreateSnapshotModal({ serviceId, partitionName, onClose, onCreated }: CreateSnapshotModalProps) {
  const { t } = useTranslation("private-cloud/storage");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: API call POST /dedicated/nasha/{serviceId}/partition/{partitionName}/customSnapshot
    console.log("Create snapshot:", { serviceId, partitionName });
    setLoading(false);
    onCreated();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{t("modals.createSnapshot.title", "Créer un snapshot")}</h2>
        <p>{t("modals.createSnapshot.description", "Créer un snapshot manuel pour la partition")} <strong>{partitionName}</strong></p>
        <form onSubmit={handleSubmit}>
          <div className="modal-actions">
            <button type="button" onClick={onClose} disabled={loading}>
              {t("common.cancel", "Annuler")}
            </button>
            <button type="submit" disabled={loading}>
              {loading ? t("common.creating", "Création...") : t("common.create", "Créer")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateSnapshotModal;
