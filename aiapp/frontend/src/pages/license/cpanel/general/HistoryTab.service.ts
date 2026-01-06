// LICENCE / CPANEL / GENERAL - HistoriqueTab Service
// ============================================================
// API calls for license history/changelog
// ============================================================

import { ovhGet } from "@/services/api";
import type { Task } from "../../cpanel.types";

interface HistoryEntry {
  id: number;
  action: string;
  status: Task["status"];
  startDate?: string;
  doneDate?: string;
  details?: string;
}

/**
 * Get license history (tasks completed and in progress)
 */
export async function getLicenseHistory(licenseId: string): Promise<HistoryEntry[]> {
  // Get task IDs
  const taskIds = await ovhGet<number[]>(`/license/cpanel/${licenseId}/tasks`);

  // Fetch all task details in parallel
  const tasks = await Promise.all(
    taskIds.map(async (id) => {
      try {
        return await ovhGet<Task>(`/license/cpanel/${licenseId}/tasks/${id}`);
      } catch {
        return null;
      }
    })
  );

  // Filter nulls and sort by date (most recent first)
  return tasks
    .filter((task): task is Task => task !== null)
    .map(task => ({
      id: task.id,
      action: task.action,
      status: task.status,
      startDate: task.startDate,
      doneDate: task.doneDate,
    }))
    .sort((a, b) => {
      const dateA = a.startDate ? new Date(a.startDate).getTime() : 0;
      const dateB = b.startDate ? new Date(b.startDate).getTime() : 0;
      return dateB - dateA;
    });
}

/**
 * Format date for history display
 */
export function formatHistoryDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleString("fr-FR", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Get human-readable action label
 */
export function getActionLabel(action: string, t: (key: string, fallback?: string) => string): string {
  const actionLabels: Record<string, string> = {
    install: t("historique.actions.install", "Installation"),
    uninstall: t("historique.actions.uninstall", "Desinstallation"),
    update: t("historique.actions.update", "Mise a jour"),
    changeIp: t("historique.actions.changeIp", "Changement IP"),
    renew: t("historique.actions.renew", "Renouvellement"),
    suspend: t("historique.actions.suspend", "Suspension"),
    reactivate: t("historique.actions.reactivate", "Reactivation"),
    terminate: t("historique.actions.terminate", "Resiliation"),
  };

  return actionLabels[action] || action;
}

/**
 * Get action icon (for timeline display)
 */
export function getActionIcon(action: string): string {
  const icons: Record<string, string> = {
    install: "download",
    uninstall: "trash",
    update: "refresh",
    changeIp: "network",
    renew: "calendar",
    suspend: "pause",
    reactivate: "play",
    terminate: "x-circle",
  };

  return icons[action] || "circle";
}
