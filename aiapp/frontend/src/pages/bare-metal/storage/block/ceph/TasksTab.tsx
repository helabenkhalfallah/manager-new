import { useTranslation } from "react-i18next";

interface TasksTabProps {
  serviceId: string;
}

export function TasksTab({ serviceId }: TasksTabProps) {
  const { t } = useTranslation("bare-metal/storage/ceph/tasks");
  return (
    <div className="ceph-tasks-tab">
      <h2>{t("title", "Tâches")}</h2>
      <p>{t("description", "Historique des tâches")} {serviceId}</p>
    </div>
  );
}
export default TasksTab;
