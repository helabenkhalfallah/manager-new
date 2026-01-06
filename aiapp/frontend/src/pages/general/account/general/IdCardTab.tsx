// GENERAL / ACCOUNT / PROFILE / DOCUMENTS / IDCARD - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getIdCard, uploadIdCard, IdCard } from "./IdCardTab.service";
import "./IdCardTab.css";

export function IdCardTab() {
  const { t } = useTranslation("general/account");
  const [idCard, setIdCard] = useState<IdCard | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getIdCard().then(setIdCard).finally(() => setLoading(false));
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await uploadIdCard(file);
      getIdCard().then(setIdCard);
    }
  };

  if (loading) return <div className="idcard-tab"><p>Chargement...</p></div>;

  return (
    <div className="idcard-tab">
      <h3>{t("idcard.title", "Piece d'identite")}</h3>
      <p>
        {t("idcard.status", "Statut")}: 
        <span className={"status-badge " + (idCard?.status || "none")}>{idCard?.status || "none"}</span>
      </p>
      {idCard?.expirationDate && <p>{t("idcard.expires", "Expire le")}: {idCard.expirationDate}</p>}
      <div className="upload-zone">
        <p>{t("idcard.upload", "Deposer votre piece d'identite")}</p>
        <input type="file" accept="image/*,.pdf" onChange={handleUpload} />
      </div>
    </div>
  );
}

export default IdCardTab;
