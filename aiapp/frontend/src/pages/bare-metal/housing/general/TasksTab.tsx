// ############################################################
// #  HOUSING/TASKS - COMPOSANT TAB STRICTEMENT ISOLÉ        #
// #  CSS LOCAL : ./TasksTab.css                              #
// #  I18N LOCAL : bare-metal/housing/tasks                   #
// #  SERVICE LOCAL : ./TasksTab.service.ts                   #
// #  CLASSES CSS : .housing-tasks-*                          #
// ############################################################

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { tasksService } from "./TasksTab.service";
import type { HousingTask } from "../housing.types";
import "./TasksTab.css";

// ============================================================
// PROPS
// ============================================================
interface TasksTabProps {
  serviceName: string;
  onRefresh: () => void;
}

// ============================================================
// HELPERS LOCAUX
// ============================================================
const formatDate = (date?: string): string => {
  if (!date) return "-";
  return new Date(date).toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusClass = (status: string): string => {
  switch (status) {
    case "done":
      return "housing-tasks-badge-success";
    case "doing":
      return "housing-tasks-badge-info";
    case "error":
    case "cancelled":
      return "housing-tasks-badge-error";
    default:
      return "housing-tasks-badge-neutral";
  }
};

// ============================================================
// COMPOSANT PRINCIPAL
// ============================================================
export default function TasksTab({ serviceName, onRefresh }: TasksTabProps) {
  const { t } = useTranslation("bare-metal/housing/tasks");
  const [tasks, setTasks] = useState<HousingTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const taskIds = await tasksService.listTasks(serviceName);
      const taskDetails = await Promise.all(
        taskIds.map((id) => tasksService.getTask(serviceName, id))
      );
      setTasks(taskDetails.sort((a, b) => b.taskId - a.taskId));
    } catch (err: any) {
      setError(err.message || t("error"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [serviceName]);

  if (loading) {
    return (
      <div className="housing-tasks-loading">
        <div className="housing-tasks-spinner"></div>
        <p>{t("loading")}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="housing-tasks-error">
        <p>{error}</p>
        <button onClick={loadTasks} className="housing-tasks-btn-retry">
          {t("action.refresh")}
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="housing-tasks-empty">
        <div className="housing-tasks-empty-icon">📋</div>
        <p>{t("empty.title")}</p>
      </div>
    );
  }

  return (
    <div className="housing-tasks">
      {/* Toolbar */}
      <div className="housing-tasks-toolbar">
        <h2 className="housing-tasks-title">{t("title")}</h2>
        <button onClick={loadTasks} className="housing-tasks-btn-refresh">
          ↻ {t("action.refresh")}
        </button>
      </div>

      {/* Table */}
      <div className="housing-tasks-table-wrapper">
        <table className="housing-tasks-table">
          <thead>
            <tr>
              <th>{t("field.id")}</th>
              <th>{t("columns.function")}</th>
              <th>{t("columns.status")}</th>
              <th>{t("columns.started")}</th>
              <th>{t("columns.completed")}</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.taskId}>
                <td className="housing-tasks-cell-id">{task.taskId}</td>
                <td className="housing-tasks-cell-function">
                  <div className="housing-tasks-function">
                    {task.function}
                    {task.comment && (
                      <span className="housing-tasks-comment">{task.comment}</span>
                    )}
                  </div>
                </td>
                <td>
                  <span className={`housing-tasks-badge ${getStatusClass(task.status)}`}>
                    {t(`state.${task.status}`)}
                  </span>
                </td>
                <td className="housing-tasks-cell-date">{formatDate(task.startDate)}</td>
                <td className="housing-tasks-cell-date">{formatDate(task.doneDate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
