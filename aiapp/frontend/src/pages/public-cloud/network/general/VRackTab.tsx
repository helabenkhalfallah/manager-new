import { useTranslation } from "react-i18next";

interface VRackTabProps {
  projectId: string;
}

export function VRackTab({ projectId }: VRackTabProps) {
  const { t } = useTranslation("public-cloud/network/vrack");
  return (
    <div className="vrack-tab">
      <h2>{t("title", "vRack")}</h2>
      <p>{t("description", "Configuration vRack du projet")} {projectId}</p>
    </div>
  );
}
export default VRackTab;
