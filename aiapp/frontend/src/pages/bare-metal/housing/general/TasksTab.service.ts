// ############################################################
// #  HOUSING/TASKS - SERVICE STRICTEMENT ISOLÉ              #
// #  API : /dedicated/housing/{serviceName}/task            #
// #  AUCUN IMPORT CROISÉ AUTORISÉ                           #
// ############################################################

import { ovhApi } from "../../../../services/api";
import type { HousingTask } from "../housing.types";

// ============================================================
// SERVICE TASKS - ISOLÉ (NAV4)
// ============================================================

export const tasksService = {
  /**
   * Liste les IDs des tâches d'un housing
   */
  listTasks: (serviceName: string): Promise<number[]> =>
    ovhApi.get<number[]>(`/dedicated/housing/${serviceName}/task`),

  /**
   * Récupère les détails d'une tâche
   */
  getTask: (serviceName: string, taskId: number): Promise<HousingTask> =>
    ovhApi.get<HousingTask>(`/dedicated/housing/${serviceName}/task/${taskId}`),
};
