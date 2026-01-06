import { useTranslation } from "react-i18next";

interface PoliciesTabProps {
  serviceId: string;
}

export function PoliciesTab({ serviceId }: PoliciesTabProps) {
  const { t } = useTranslation("bare-metal/storage/block-netapp/policies");
  return (
    <div className="block-netapp-policies-tab">
      <h2>{t("title", "Policies")}</h2>
      <p>{t("description", "Politiques de snapshot")} {serviceId}</p>
    </div>
  );
}
export default PoliciesTab;
