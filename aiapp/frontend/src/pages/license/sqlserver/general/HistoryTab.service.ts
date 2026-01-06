// LICENCE / SQLSERVER / GENERAL - HistoriqueTab Service
// ============================================================
// Service API isole pour l'historique des licences SQL Server
// ============================================================

import { ovhGet } from "@/services/api";
import type { Task } from "../../sqlserver.types";

/**
 * Evenement d'historique de la licence
 */
export interface HistoryEvent {
  id: number;
  action: string;
  status: "done" | "doing" | "todo" | "error" | "cancelled";
  date: string;
  details?: string;
}

/**
 * Recupere l'historique des taches/evenements d'une licence SQL Server
 * Les taches sont triees par date decroissante
 */
export async function getHistoryEvents(licenseId: string): Promise<HistoryEvent[]> {
  // Recuperer les IDs des taches
  const taskIds = await ovhGet<number[]>(`/license/sqlserver/${licenseId}/tasks`);

  // Recuperer les details de chaque tache
  const tasks = await Promise.all(
    taskIds.map((id) =>
      ovhGet<Task>(`/license/sqlserver/${licenseId}/tasks/${id}`)
    )
  );

  // Transformer les taches en evenements d'historique
  const events: HistoryEvent[] = tasks.map((task) => ({
    id: task.id,
    action: task.action,
    status: task.status,
    date: task.doneDate || task.startDate || new Date().toISOString(),
    details: getTaskDetails(task),
  }));

  // Trier par date decroissante
  return events.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

/**
 * Genere les details d'une tache
 */
function getTaskDetails(task: Task): string | undefined {
  if (task.status === "error") {
    return "Une erreur est survenue";
  }
  if (task.status === "cancelled") {
    return "Operation annulee";
  }
  if (task.doneDate && task.startDate) {
    const start = new Date(task.startDate).getTime();
    const end = new Date(task.doneDate).getTime();
    const durationMs = end - start;
    const durationSec = Math.round(durationMs / 1000);
    if (durationSec < 60) {
      return `Duree: ${durationSec}s`;
    }
    const durationMin = Math.round(durationSec / 60);
    return `Duree: ${durationMin}min`;
  }
  return undefined;
}

/**
 * Recupere le nombre total d'evenements
 */
export async function getHistoryCount(licenseId: string): Promise<number> {
  const taskIds = await ovhGet<number[]>(`/license/sqlserver/${licenseId}/tasks`);
  return taskIds.length;
}
