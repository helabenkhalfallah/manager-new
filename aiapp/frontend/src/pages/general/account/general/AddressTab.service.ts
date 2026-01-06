// GENERAL / ACCOUNT / PROFILE / IDENTITY / ADDRESS - Service
import { ovhGet, ovhPut } from "@/services/api";

export interface Address {
  address: string;
  city: string;
  zip: string;
  country: string;
  phone: string;
}

export async function getAddress(): Promise<Address> {
  const me = await ovhGet<Address>("/me").catch(() => ({}));
  return {
    address: me.address || "",
    city: me.city || "",
    zip: me.zip || "",
    country: me.country || "FR",
    phone: me.phone || "",
  };
}

export async function updateAddress(data: Partial<Address>): Promise<void> {
  await ovhPut("/me", data);
}
