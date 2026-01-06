// ============================================================
// CHANGE TAB SERVICE
// ============================================================

import { ovhGet } from "../../../../services/api";

export const changeService = {
  async getAvailableOffers(serviceName: string) {
    return ovhGet(`/hosting/web/${serviceName}/ovhConfig/capabilities`);
  },
};
