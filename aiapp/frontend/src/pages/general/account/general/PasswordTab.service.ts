// GENERAL / ACCOUNT / PROFILE / IDENTITY / PASSWORD - Service
import { ovhPost } from "@/services/api";

export async function changePassword(currentPassword: string, newPassword: string): Promise<void> {
  await ovhPost("/me/changePassword", { currentPassword, newPassword });
}
