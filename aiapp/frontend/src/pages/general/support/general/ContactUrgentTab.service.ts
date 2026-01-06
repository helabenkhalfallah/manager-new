// ============================================================
// CONTACT URGENT TAB SERVICE - Emergency Support
// NAV1: general / NAV2: support / NAV3: general / NAV4: urgent
// ISOLÉ - Aucune dépendance vers d'autres tabs
// ============================================================

// ============ CONSTANTS ============

export const URGENT_URLS = {
  createTicket: "https://help.ovhcloud.com/csm?id=csm_get_help",
  status: "https://status.ovhcloud.com/",
};

// ============ TYPES ============

export interface EmergencyContact {
  region: string;
  regionKey: string;
  phone: string;
  hours: string;
  hoursKey: string;
}

// ============ DATA ============

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    region: "France",
    regionKey: "urgent.regions.france",
    phone: "+33 9 72 10 10 07",
    hours: "24h/24 - 7j/7",
    hoursKey: "urgent.hours.24h",
  },
  {
    region: "Europe",
    regionKey: "urgent.regions.europe",
    phone: "+33 9 72 10 10 07",
    hours: "24h/24 - 7j/7",
    hoursKey: "urgent.hours.24h",
  },
  {
    region: "Canada",
    regionKey: "urgent.regions.canada",
    phone: "+1 855 684 5463",
    hours: "24h/24 - 7j/7",
    hoursKey: "urgent.hours.24h",
  },
];

// ============ FUNCTIONS ============

export function formatPhoneForTel(phone: string): string {
  return phone.replace(/\s/g, "");
}

export function getEmergencyContacts(): EmergencyContact[] {
  return EMERGENCY_CONTACTS;
}
