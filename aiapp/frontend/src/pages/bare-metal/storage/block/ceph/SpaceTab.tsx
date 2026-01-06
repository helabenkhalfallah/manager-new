import { useTranslation } from "react-i18next";

interface SpaceTabProps {
  serviceId: string;
}

export function SpaceTab({ serviceId }: SpaceTabProps) {
  const { t } = useTranslation("bare-metal/storage/ceph/space");
  return (
    <div className="ceph-space-tab">
      <h2>{t("title", "Espace disque")}</h2>
      <p>{t("description", "Utilisation de l'espace")} {serviceId}</p>
    </div>
  );
}
export default SpaceTab;
