// ============================================================
// PRIVATE-CLOUD / STORAGE - Modal creation partition
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";

interface CreatePartitionModalProps {
  serviceId: string;
  onClose: () => void;
  onCreated: () => void;
}

export function CreatePartitionModal({ serviceId, onClose, onCreated }: CreatePartitionModalProps) {
  const { t } = useTranslation("private-cloud/storage");
  const [name, setName] = useState("");
  const [size, setSize] = useState(100);
  const [protocol, setProtocol] = useState<"NFS" | "CIFS" | "NFS_CIFS">("NFS");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: API call POST /dedicated/nasha/{serviceId}/partition
    console.log("Create partition:", { serviceId, name, size, protocol });
    setLoading(false);
    onCreated();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{t("modals.createPartition.title", "Créer une partition")}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t("modals.createPartition.name", "Nom")}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>{t("modals.createPartition.size", "Taille (Go)")}</label>
            <input
              type="number"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              min={1}
              required
            />
          </div>
          <div className="form-group">
            <label>{t("modals.createPartition.protocol", "Protocole")}</label>
            <select value={protocol} onChange={(e) => setProtocol(e.target.value as typeof protocol)}>
              <option value="NFS">NFS</option>
              <option value="CIFS">CIFS</option>
              <option value="NFS_CIFS">NFS + CIFS</option>
            </select>
          </div>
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

export default CreatePartitionModal;
