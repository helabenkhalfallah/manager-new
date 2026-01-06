// ============================================================
// PUBLIC-CLOUD / STORAGE / OBJECT - Object Storage Tab
// ============================================================

import { useTranslation } from "react-i18next";
import "./ObjectTab.css";

interface ObjectTabProps {
  projectId: string;
}

export function ObjectTab({ projectId }: ObjectTabProps) {
  const { t } = useTranslation("public-cloud/storage/object");
  return (
    <div className="object-tab">
      <h2>{t("title", "Object Storage")}</h2>
      <p>{t("description", "Containers Object Storage du projet")} {projectId}</p>
    </div>
  );
}
export default ObjectTab;
