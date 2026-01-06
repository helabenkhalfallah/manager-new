import { useTranslation } from "react-i18next";

interface GeneralTabProps {
  projectId: string;
}

export function GeneralTab({ projectId }: GeneralTabProps) {
  const { t } = useTranslation("public-cloud/containers/general");
  return (
    <div className="general-tab">
      <h2>{t("title", "Vue d'ensemble Containers")}</h2>
      <p>{t("description", "Aperçu des services containers du projet")} {projectId}</p>
    </div>
  );
}
export default GeneralTab;
