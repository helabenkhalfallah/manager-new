import { useTranslation } from "react-i18next";

interface UsersTabProps {
  serviceId: string;
}

export function UsersTab({ serviceId }: UsersTabProps) {
  const { t } = useTranslation("bare-metal/storage/ceph/users");
  return (
    <div className="ceph-users-tab">
      <h2>{t("title", "Utilisateurs")}</h2>
      <p>{t("description", "Gestion des utilisateurs Ceph")} {serviceId}</p>
    </div>
  );
}
export default UsersTab;
