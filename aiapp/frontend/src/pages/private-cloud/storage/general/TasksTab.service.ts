// ============================================================
// PRIVATE-CLOUD / STORAGE / TASKS - Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface Task {
  taskId: number;
  operation: string;
  status: "todo" | "doing" | "done" | "error";
  todoDate: string;
  doneDate?: string;
}

export async function getTasks(serviceId: string): Promise<Task[]> {
  const taskIds = await ovhGet<number[]>(`/dedicated/nasha/${serviceId}/task`);

  const tasks = await Promise.all(
    taskIds.map((taskId) =>
      ovhGet<Task>(`/dedicated/nasha/${serviceId}/task/${taskId}`)
    )
  );

  return tasks.sort((a, b) => b.taskId - a.taskId);
}
