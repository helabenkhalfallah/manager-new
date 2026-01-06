// ============================================================
// MIGRATION TAB SERVICE
// ============================================================

import { ovhGet, ovhPost } from "../../../../services/api";

export const migrationService = {
  async getMigrationOptions(serviceName: string) {
    return ovhGet(`/hosting/web/${serviceName}`);
  },

  async startMigration(serviceName: string, destination: string) {
    return ovhPost(`/hosting/web/${serviceName}/request`, { action: "migration", destination });
  },
};
