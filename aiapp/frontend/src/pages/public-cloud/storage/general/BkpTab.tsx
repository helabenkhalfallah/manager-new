import { useTranslation } from "react-i18next";

interface BkpTabProps {
  projectId: string;
}

export function BkpTab({ projectId }: BkpTabProps) {
  const { t } = useTranslation("public-cloud/storage/backups");
  return (
    <div className="bkp-tab">
      <h2>{t("title", "Backups")}</h2>
      <p>{t("description", "Sauvegardes du projet")} {projectId}</p>
    </div>
  );
}
export default BkpTab;
