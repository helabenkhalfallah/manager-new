import { useTranslation } from "react-i18next";

interface IpsTabProps {
  serviceId: string;
}

export function IpsTab({ serviceId }: IpsTabProps) {
  const { t } = useTranslation("bare-metal/storage/ceph/ips");
  return (
    <div className="ceph-ips-tab">
      <h2>{t("title", "Adresses IP")}</h2>
      <p>{t("description", "IPs autorisées")} {serviceId}</p>
    </div>
  );
}
export default IpsTab;
