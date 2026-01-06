// GENERAL / ACCOUNT / PROFILE / DOCUMENTS / PROOFS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getProofs, uploadProof, Proof } from "./ProofsTab.service";
import "./ProofsTab.css";

export function ProofsTab() {
  const { t } = useTranslation("general/account");
  const [proofs, setProofs] = useState<Proof[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProofs().then(setProofs).finally(() => setLoading(false));
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await uploadProof(file, "other");
      getProofs().then(setProofs);
    }
  };

  if (loading) return <div className="proofs-tab"><p>Chargement...</p></div>;

  return (
    <div className="proofs-tab">
      <h3>{t("proofs.title", "Justificatifs")}</h3>
      {proofs.length === 0 ? (
        <p>{t("proofs.empty", "Aucun justificatif")}</p>
      ) : (
        <div className="proofs-list">
          {proofs.map((proof) => (
            <div key={proof.id} className="proof-item">
              <div>
                <span className="proof-type">{proof.type}</span>
                <span className="proof-date">{proof.uploadDate}</span>
              </div>
              <span className={"status-badge " + proof.status}>{proof.status}</span>
            </div>
          ))}
        </div>
      )}
      <div className="upload-section">
        <p>{t("proofs.upload", "Ajouter un justificatif")}</p>
        <input type="file" accept="image/*,.pdf" onChange={handleUpload} />
      </div>
    </div>
  );
}

export default ProofsTab;
