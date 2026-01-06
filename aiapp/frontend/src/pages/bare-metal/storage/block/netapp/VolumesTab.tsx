import { useTranslation } from "react-i18next";

interface VolumesTabProps {
  serviceId: string;
}

export function VolumesTab({ serviceId }: VolumesTabProps) {
  const { t } = useTranslation("bare-metal/storage/block-netapp/volumes");
  return (
    <div className="block-netapp-volumes-tab">
      <h2>{t("title", "Volumes")}</h2>
      <p>{t("description", "Gestion des volumes")} {serviceId}</p>
    </div>
  );
}
export default VolumesTab;
