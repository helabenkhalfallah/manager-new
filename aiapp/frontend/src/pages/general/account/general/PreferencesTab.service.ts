// GENERAL / ACCOUNT / PROFILE / COMMUNICATIONS / PREFERENCES - Service
import { ovhGet, ovhPut } from "@/services/api";

export interface CommPreferences {
  commercialEmails: boolean;
  newsletterEmails: boolean;
  technicalEmails: boolean;
  smsNotifications: boolean;
  language: string;
}

export async function getPreferences(): Promise<CommPreferences> {
  return ovhGet<CommPreferences>("/me/notification/preferences").catch(() => ({
    commercialEmails: false,
    newsletterEmails: false,
    technicalEmails: true,
    smsNotifications: false,
    language: "fr_FR",
  }));
}

export async function updatePreferences(prefs: Partial<CommPreferences>): Promise<void> {
  await ovhPut("/me/notification/preferences", prefs);
}
