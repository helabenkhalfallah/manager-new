// PUBLIC-CLOUD / PROJET / KMS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getKmsKeys, deleteKmsKey, KmsKey } from "./KMSTab.service";
import "./KMSTab.css";

interface Props {
  projectId: string;
}

export function KMSTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/project");
  const [keys, setKeys] = useState<KmsKey[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getKmsKeys(projectId).then(setKeys);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleDelete = async (keyId: string) => {
    if (confirm(t("kms.confirmDelete", "Supprimer cette clé ?"))) {
      await deleteKmsKey(projectId, keyId);
      refresh();
    }
  };

  if (loading) return <div className="kms-tab"><p>Chargement...</p></div>;

  return (
    <div className="kms-tab">
      <div className="kms-header">
        <h3>{t("kms.title", "Clés de chiffrement")}</h3>
        <button className="btn-create-key">{t("kms.createKey", "Créer une clé")}</button>
      </div>
      {keys.length === 0 ? (
        <p>{t("kms.empty", "Aucune clé")}</p>
      ) : (
        <div className="keys-list">
          {keys.map((key) => (
            <div key={key.id} className="key-item">
              <div className="key-header">
                <span className="key-name">{key.name}</span>
                <span className={"key-state " + key.state}>{key.state}</span>
              </div>
              <span className="key-type">{key.type}</span>
              <div className="key-meta">Créé le: {key.creationDate}</div>
              <div className="key-actions">
                <button className="btn-key-action">{t("kms.details", "Détails")}</button>
                <button className="btn-key-action" onClick={() => handleDelete(key.id)}>
                  {t("kms.delete", "Supprimer")}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default KMSTab;
