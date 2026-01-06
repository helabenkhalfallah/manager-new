// ============================================================
// OFFER TAB SERVICE
// ============================================================

import { ovhGet } from "../../../../services/api";

export const offerService = {
  async getOffer(serviceName: string) {
    return ovhGet(`/hosting/web/${serviceName}`);
  },
};
