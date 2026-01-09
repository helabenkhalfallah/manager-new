// ############################################################
// #  HOUSING/GENERAL - SERVICE STRICTEMENT ISOLÉ            #
// #  API : /dedicated/housing/{serviceName}                 #
// #  AUCUN IMPORT CROISÉ AUTORISÉ                           #
// ############################################################

import { ovhApi } from "../../../../services/api";
import type { HousingDetails, HousingServiceInfos } from "../housing.types";

// ============================================================
// SERVICE GÉNÉRAL - ISOLÉ (NAV4)
// ============================================================

export const generalService = {
  /**
   * Récupère les détails d'un housing
   */
  getHousing: (serviceName: string): Promise<HousingDetails> =>
    ovhApi.get<HousingDetails>(`/dedicated/housing/${serviceName}`),

  /**
   * Récupère les informations de service (facturation)
   */
  getServiceInfos: (serviceName: string): Promise<HousingServiceInfos> =>
    ovhApi.get<HousingServiceInfos>(`/dedicated/housing/${serviceName}/serviceInfos`),
};
