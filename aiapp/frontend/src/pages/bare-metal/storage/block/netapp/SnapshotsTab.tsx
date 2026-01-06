import { useTranslation } from "react-i18next";

interface SnapshotsTabProps {
  serviceId: string;
}

export function SnapshotsTab({ serviceId }: SnapshotsTabProps) {
  const { t } = useTranslation("bare-metal/storage/block-netapp/snapshots");
  return (
    <div className="block-netapp-snapshots-tab">
      <h2>{t("title", "Snapshots")}</h2>
      <p>{t("description", "Gestion des snapshots")} {serviceId}</p>
    </div>
  );
}
export default SnapshotsTab;
