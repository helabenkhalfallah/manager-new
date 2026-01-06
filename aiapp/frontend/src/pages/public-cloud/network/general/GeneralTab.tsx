import { useTranslation } from "react-i18next";

interface GeneralTabProps {
  projectId: string;
}

export function GeneralTab({ projectId }: GeneralTabProps) {
  const { t } = useTranslation("public-cloud/network/general");
  return (
    <div className="general-tab">
      <h2>{t("title", "Vue d'ensemble réseau")}</h2>
      <p>{t("description", "Aperçu des services réseau du projet")} {projectId}</p>
    </div>
  );
}
export default GeneralTab;
