import { useTranslation } from "react-i18next";

interface GeneralTabProps {
  projectId: string;
}

export function GeneralTab({ projectId }: GeneralTabProps) {
  const { t } = useTranslation("public-cloud/quantum/general");
  return (
    <div className="general-tab">
      <h2>{t("title", "Vue d'ensemble Quantum")}</h2>
      <p>{t("description", "Aperçu des services quantum du projet")} {projectId}</p>
    </div>
  );
}
export default GeneralTab;
