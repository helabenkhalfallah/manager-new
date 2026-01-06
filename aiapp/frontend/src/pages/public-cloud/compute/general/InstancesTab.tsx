// ============================================================
// PUBLIC-CLOUD / COMPUTE / INSTANCES - Instances Tab
// ============================================================

import { useTranslation } from "react-i18next";
import "./InstancesTab.css";

interface InstancesTabProps {
  projectId: string;
}

export function InstancesTab({ projectId }: InstancesTabProps) {
  const { t } = useTranslation("public-cloud/compute/instances");
  return (
    <div className="instances-tab">
      <h2>{t("title", "Instances")}</h2>
      <p>{t("description", "Instances du projet")} {projectId}</p>
    </div>
  );
}
export default InstancesTab;
