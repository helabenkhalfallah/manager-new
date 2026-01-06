// ============================================================
// NETWORK / ANTI-DDOS-GAME / TACHES - Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface GameTask {
  id: string;
  function: string;
  status: "todo" | "doing" | "done" | "error";
  startDate?: string;
  doneDate?: string;
  lastUpdate?: string;
}

export async function getGameTasks(ipId: string): Promise<GameTask[]> {
  const taskIds = await ovhGet<number[]>(`/ip/${encodeURIComponent(ipId)}/game/task`).catch(() => []);

  if (!taskIds.length) return [];

  const tasks = await Promise.allSettled(
    taskIds.map((id) =>
      ovhGet<GameTask>(`/ip/${encodeURIComponent(ipId)}/game/task/${id}`)
    )
  );

  return tasks
    .filter((r): r is PromiseFulfilledResult<GameTask> => r.status === "fulfilled")
    .map((r) => r.value);
}
