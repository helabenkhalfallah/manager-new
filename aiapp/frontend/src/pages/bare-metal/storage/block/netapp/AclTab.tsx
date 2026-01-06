import { useTranslation } from "react-i18next";

interface AclTabProps {
  serviceId: string;
}

export function AclTab({ serviceId }: AclTabProps) {
  const { t } = useTranslation("bare-metal/storage/block-netapp/acl");
  return (
    <div className="block-netapp-acl-tab">
      <h2>{t("title", "ACL")}</h2>
      <p>{t("description", "Gestion des accès")} {serviceId}</p>
    </div>
  );
}
export default AclTab;
