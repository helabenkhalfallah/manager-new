// GENERAL / ACCOUNT / SECURITY / AUTH / BACKUP CODES - Service
import { ovhGet, ovhPost } from "@/services/api";

export interface BackupCodes {
  codes: string[];
  remaining: number;
  generatedAt: string;
}

export async function getBackupCodes(): Promise<BackupCodes> {
  return ovhGet<BackupCodes>("/me/accessRestriction/backupCode").catch(() => ({ codes: [], remaining: 0, generatedAt: "" }));
}

export async function regenerateBackupCodes(): Promise<BackupCodes> {
  return ovhPost<BackupCodes>("/me/accessRestriction/backupCode/regenerate", {});
}
