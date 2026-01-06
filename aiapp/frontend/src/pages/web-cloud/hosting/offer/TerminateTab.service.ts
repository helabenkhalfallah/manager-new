// ============================================================
// TERMINATE TAB SERVICE
// ============================================================

import { ovhPost } from "../../../../services/api";

export const terminateService = {
  async terminateHosting(serviceName: string) {
    return ovhPost(`/hosting/web/${serviceName}/terminate`, {});
  },
};
