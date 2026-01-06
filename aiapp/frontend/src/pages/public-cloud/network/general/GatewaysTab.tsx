import { useTranslation } from "react-i18next";

interface GatewaysTabProps {
  projectId: string;
}

export function GatewaysTab({ projectId }: GatewaysTabProps) {
  const { t } = useTranslation("public-cloud/network/gateways");
  return (
    <div className="gateways-tab">
      <h2>{t("title", "Gateways")}</h2>
      <p>{t("description", "Gestion des passerelles du projet")} {projectId}</p>
    </div>
  );
}
export default GatewaysTab;
