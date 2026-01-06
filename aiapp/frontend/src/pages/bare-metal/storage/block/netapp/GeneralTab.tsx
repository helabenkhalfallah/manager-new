import { useTranslation } from "react-i18next";

interface GeneralTabProps {
  serviceId: string;
}

export function GeneralTab({ serviceId }: GeneralTabProps) {
  const { t } = useTranslation("bare-metal/storage/block-netapp/general");
  return (
    <div className="block-netapp-general-tab">
      <h2>{t("title", "Informations générales")}</h2>
      <p>{t("description", "Service NetApp Block")} {serviceId}</p>
    </div>
  );
}
export default GeneralTab;
