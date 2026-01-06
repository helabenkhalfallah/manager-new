import { useTranslation } from "react-i18next";

interface GeneralTabProps {
  serviceId: string;
}

export function GeneralTab({ serviceId }: GeneralTabProps) {
  const { t } = useTranslation("bare-metal/storage/ceph/general");
  return (
    <div className="ceph-general-tab">
      <h2>{t("title", "Informations générales")}</h2>
      <p>{t("description", "Cluster Ceph")} {serviceId}</p>
    </div>
  );
}
export default GeneralTab;
