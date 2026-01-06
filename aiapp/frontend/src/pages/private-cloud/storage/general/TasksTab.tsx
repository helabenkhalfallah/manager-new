// ============================================================
// PRIVATE-CLOUD / STORAGE / TASKS - Tab Tasks
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getTasks, Task } from "./TasksTab.service";
import "./TasksTab.css";

interface TasksTabProps {
  serviceId: string;
}

export function TasksTab({ serviceId }: TasksTabProps) {
  const { t } = useTranslation("private-cloud/storage/tasks");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (serviceId) {
      getTasks(serviceId)
        .then(setTasks)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [serviceId]);

  if (loading) {
    return <div className="tasks-loading">{t("loading", "Chargement...")}</div>;
  }

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, string> = {
      todo: "pending",
      doing: "running",
      done: "success",
      error: "error",
    };
    return statusMap[status] || "default";
  };

  return (
    <div className="tasks-tab">
      <div className="tasks-header">
        <h2>{t("title", "Tâches")}</h2>
      </div>

      {tasks.length === 0 ? (
        <div className="tasks-empty">{t("empty", "Aucune tâche")}</div>
      ) : (
        <table className="tasks-table">
          <thead>
            <tr>
              <th>{t("columns.id", "ID")}</th>
              <th>{t("columns.operation", "Opération")}</th>
              <th>{t("columns.status", "Statut")}</th>
              <th>{t("columns.date", "Date")}</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.taskId}>
                <td>#{task.taskId}</td>
                <td>{task.operation}</td>
                <td>
                  <span className={`badge badge-${getStatusBadge(task.status)}`}>
                    {t(`status.${task.status}`, task.status)}
                  </span>
                </td>
                <td>{new Date(task.todoDate).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TasksTab;
