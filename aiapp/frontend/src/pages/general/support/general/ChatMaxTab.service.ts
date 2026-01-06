// ============================================================
// CHATMAX TAB SERVICE - Chat Support
// NAV1: general / NAV2: support / NAV3: general / NAV4: chat
// ISOLÉ - Aucune dépendance vers d'autres tabs
// ============================================================

// ============ CONSTANTS ============

export const CHAT_URLS = {
  chat: "https://help.ovhcloud.com/csm?id=csm_chat",
  helpCenter: "https://help.ovhcloud.com/csm",
};

// ============ TYPES ============

export interface ChatAvailability {
  available: boolean;
  hours: string;
  timezone: string;
}

// ============ FUNCTIONS ============

export function getChatAvailability(): ChatAvailability {
  // Business hours: Monday-Friday, 9h-18h Paris time
  const now = new Date();
  const parisTime = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Paris" }));
  const dayOfWeek = parisTime.getDay();
  const hour = parisTime.getHours();

  const isWeekday = dayOfWeek >= 1 && dayOfWeek <= 5;
  const isBusinessHours = hour >= 9 && hour < 18;

  return {
    available: isWeekday && isBusinessHours,
    hours: "9h-18h",
    timezone: "Europe/Paris",
  };
}

export function openChatWindow(): void {
  window.open(CHAT_URLS.chat, "_blank", "width=400,height=600");
}
