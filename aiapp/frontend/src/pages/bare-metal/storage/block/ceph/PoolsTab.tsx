import { useTranslation } from "react-i18next";

interface PoolsTabProps {
  serviceId: string;
}

export function PoolsTab({ serviceId }: PoolsTabProps) {
  const { t } = useTranslation("bare-metal/storage/ceph/pools");
  return (
    <div className="ceph-pools-tab">
      <h2>{t("title", "Pools")}</h2>
      <p>{t("description", "Gestion des pools Ceph")} {serviceId}</p>
    </div>
  );
}
export default PoolsTab;
