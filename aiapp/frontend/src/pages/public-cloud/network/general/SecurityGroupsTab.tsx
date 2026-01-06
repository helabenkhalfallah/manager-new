import { useTranslation } from "react-i18next";

interface SecurityGroupsTabProps {
  projectId: string;
}

export function SecurityGroupsTab({ projectId }: SecurityGroupsTabProps) {
  const { t } = useTranslation("public-cloud/network/security-groups");
  return (
    <div className="security-groups-tab">
      <h2>{t("title", "Groupes de sécurité")}</h2>
      <p>{t("description", "Gestion des groupes de sécurité du projet")} {projectId}</p>
    </div>
  );
}
export default SecurityGroupsTab;
