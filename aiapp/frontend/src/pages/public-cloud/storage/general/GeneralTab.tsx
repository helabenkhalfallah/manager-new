// ============================================================
// PUBLIC-CLOUD / STORAGE / GENERAL - Storage Overview Tab
// ============================================================

import { useTranslation } from "react-i18next";

interface GeneralTabProps {
  projectId: string;
}

export function GeneralTab({ projectId }: GeneralTabProps) {
  const { t } = useTranslation("public-cloud/storage/general");
  return (
    <div className="storage-general-tab">
      <h2>{t("title", "Vue d'ensemble")}</h2>
      <p>{t("description", "Aperçu du stockage du projet")} {projectId}</p>
      <div className="storage-overview-grid">
        <div className="storage-card">
          <h3>{t("block.title", "Block Storage")}</h3>
          <p>{t("block.description", "Volumes haute performance")}</p>
        </div>
        <div className="storage-card">
          <h3>{t("object.title", "Object Storage")}</h3>
          <p>{t("object.description", "Stockage d'objets S3")}</p>
        </div>
        <div className="storage-card">
          <h3>{t("archive.title", "Cold Archive")}</h3>
          <p>{t("archive.description", "Archivage longue durée")}</p>
        </div>
      </div>
    </div>
  );
}
export default GeneralTab;
