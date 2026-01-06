import { useTranslation } from "react-i18next";

interface SnapTabProps {
  projectId: string;
}

export function SnapTab({ projectId }: SnapTabProps) {
  const { t } = useTranslation("public-cloud/storage/snapshots");
  return (
    <div className="snap-tab">
      <h2>{t("title", "Snapshots")}</h2>
      <p>{t("description", "Snapshots du projet")} {projectId}</p>
    </div>
  );
}
export default SnapTab;
