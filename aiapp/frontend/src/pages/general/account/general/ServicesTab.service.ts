// GENERAL / ACCOUNT / PROFILE / CONTACTS / SERVICES - Service
import { ovhGet } from "@/services/api";

export interface ServiceContact {
  serviceName: string;
  serviceType: string;
  adminContact: string;
  techContact: string;
  billingContact: string;
}

export async function getServiceContacts(): Promise<ServiceContact[]> {
  return ovhGet<ServiceContact[]>("/me/contact/service").catch(() => []);
}
