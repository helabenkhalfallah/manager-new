import { useTranslation } from "react-i18next";

interface HealthTabProps {
  serviceId: string;
}

export function HealthTab({ serviceId }: HealthTabProps) {
  const { t } = useTranslation("bare-metal/storage/ceph/health");
  return (
    <div className="ceph-health-tab">
      <h2>{t("title", "Santé du cluster")}</h2>
      <p>{t("description", "État de santé Ceph")} {serviceId}</p>
    </div>
  );
}
export default HealthTab;
