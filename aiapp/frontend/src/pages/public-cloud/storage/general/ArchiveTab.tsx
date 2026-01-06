import { useTranslation } from "react-i18next";

interface ArchiveTabProps {
  projectId: string;
}

export function ArchiveTab({ projectId }: ArchiveTabProps) {
  const { t } = useTranslation("public-cloud/storage/archive");
  return (
    <div className="archive-tab">
      <h2>{t("title", "Cold Archive")}</h2>
      <p>{t("description", "Archives longue durée du projet")} {projectId}</p>
    </div>
  );
}
export default ArchiveTab;
