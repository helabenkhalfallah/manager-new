import { useTranslation } from "react-i18next";

interface FloatingIPsTabProps {
  projectId: string;
}

export function FloatingIPsTab({ projectId }: FloatingIPsTabProps) {
  const { t } = useTranslation("public-cloud/network/floating-ips");
  return (
    <div className="floating-ips-tab">
      <h2>{t("title", "Floating IPs")}</h2>
      <p>{t("description", "Gestion des IPs flottantes du projet")} {projectId}</p>
    </div>
  );
}
export default FloatingIPsTab;
