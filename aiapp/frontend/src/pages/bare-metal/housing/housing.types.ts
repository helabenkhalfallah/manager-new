// ############################################################
// #  HOUSING/TYPES - TYPES PARTAGÉS NAV2 (SEUL PARTAGE)     #
// #  Ces types sont PARTAGÉS entre les tabs Housing         #
// #  C'est le SEUL fichier JS partagé autorisé par NAV2     #
// ############################################################

// ============================================================
// TYPES HOUSING - API /dedicated/housing
// ============================================================

/**
 * Housing service - Informations principales
 */
export interface Housing {
  serviceName: string;
  datacenter: string;
  rack: string;
}

/**
 * Housing service - Détails complets
 */
export interface HousingDetails {
  serviceName: string;
  datacenter: string;
  rack: string;
  cooling?: string;
  options?: string[];
}

/**
 * Housing - Informations de service (facturation)
 */
export interface HousingServiceInfos {
  contactBilling?: string;
  contactAdmin?: string;
  contactTech?: string;
  creation?: string;
  expiration?: string;
  renewalType?: string;
  status?: string;
}

/**
 * Housing - Tâche (task)
 */
export interface HousingTask {
  taskId: number;
  function: string;
  status: "todo" | "doing" | "done" | "cancelled" | "error";
  comment?: string;
  startDate?: string;
  doneDate?: string;
}

/**
 * Housing avec détails chargés (état UI)
 */
export interface HousingWithDetails {
  name: string;
  details?: HousingDetails;
  serviceInfos?: HousingServiceInfos;
  loading: boolean;
}
