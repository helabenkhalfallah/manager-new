import { useTranslation } from "react-i18next";

interface PrivateNetworksTabProps {
  projectId: string;
}

export function PrivateNetworksTab({ projectId }: PrivateNetworksTabProps) {
  const { t } = useTranslation("public-cloud/network/private-networks");
  return (
    <div className="private-networks-tab">
      <h2>{t("title", "Réseaux privés")}</h2>
      <p>{t("description", "Gestion des réseaux privés du projet")} {projectId}</p>
    </div>
  );
}
export default PrivateNetworksTab;
