// ============================================================
// NETWORK / ANTI-DDOS-GAME / TACHES - Tab
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getGameTasks, GameTask } from "./TasksTab.service";
import "./TasksTab.css";

interface TasksTabProps {
  ipId: string;
}

export function TasksTab({ ipId }: TasksTabProps) {
  const { t } = useTranslation("network/anti-ddos-game/tasks");
  const [tasks, setTasks] = useState<GameTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!ipId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    getGameTasks(ipId)
      .then(setTasks)
      .finally(() => setLoading(false));
  }, [ipId]);

  if (!ipId) {
    return (
      <div className="tasks-tab">
        <p className="info-text">{t("selectIp", "Sélectionnez une IP pour voir ses tâches.")}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="tasks-tab">
        <p className="info-text">{t("loading", "Chargement...")}</p>
      </div>
    );
  }

  return (
    <div className="tasks-tab">
      <h3>{t("title", "Tâches en cours")}</h3>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <p>{t("noTasks", "Aucune tâche en cours.")}</p>
        </div>
      ) : (
        <table className="tasks-table">
          <thead>
            <tr>
              <th>{t("table.function", "Fonction")}</th>
              <th>{t("table.status", "Statut")}</th>
              <th>{t("table.startDate", "Date de début")}</th>
              <th>{t("table.lastUpdate", "Dernière mise à jour")}</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.function}</td>
                <td>
                  <span className={`status-badge ${task.status}`}>
                    {t(`status.${task.status}`, task.status)}
                  </span>
                </td>
                <td>{task.startDate ? new Date(task.startDate).toLocaleString() : "-"}</td>
                <td>{task.lastUpdate ? new Date(task.lastUpdate).toLocaleString() : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TasksTab;
