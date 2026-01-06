// ============================================================
// PUBLIC-CLOUD / STORAGE / BLOCK - Block Storage Tab
// ============================================================

import { useTranslation } from "react-i18next";
import "./BlockTab.css";

interface BlockTabProps {
  projectId: string;
}

export function BlockTab({ projectId }: BlockTabProps) {
  const { t } = useTranslation("public-cloud/storage/block");
  return (
    <div className="block-tab">
      <h2>{t("title", "Block Storage")}</h2>
      <p>{t("description", "Volumes de stockage block du projet")} {projectId}</p>
    </div>
  );
}
export default BlockTab;
