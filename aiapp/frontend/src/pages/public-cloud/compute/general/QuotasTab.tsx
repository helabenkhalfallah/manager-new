import { useTranslation } from "react-i18next";

interface QuotasTabProps {
  projectId: string;
}

export function QuotasTab({ projectId }: QuotasTabProps) {
  const { t } = useTranslation("public-cloud/compute/quotas");
  return (
    <div className="quotas-tab">
      <h2>{t("title", "Quotas")}</h2>
      <p>{t("description", "Quotas compute du projet")} {projectId}</p>
    </div>
  );
}
export default QuotasTab;
