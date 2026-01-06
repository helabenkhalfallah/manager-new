// IAM / KEYS - Types partagés

// KMS (OKMS) types
export interface OkmsService {
  id: string;
  iam: { displayName: string; id: string; urn: string };
  kmipEndpoint: string;
  region: string;
  restEndpoint: string;
  swaggerEndpoint: string;
}

export interface ServiceKey {
  id: string;
  name: string;
  state: "active" | "deactivated" | "compromised" | "destroyed";
  type: "oct" | "RSA" | "EC";
  size: number;
  operations: string[];
  createdAt: string;
  deactivatedAt?: string;
}

export interface ServiceKeyVersion {
  id: string;
  keyId: string;
  state: "active" | "deactivated" | "compromised" | "destroyed";
  createdAt: string;
}

export interface KeyPermission {
  id: string;
  identityUrn: string;
  allowedOperations: string[];
  createdAt: string;
}

// HSM types
export interface Hsm {
  name: string;
  ip: string;
  state: "ok" | "error" | "maintenance";
  model: string;
  datacenter: string;
  serialNumber: string;
}

export interface HsmPartition {
  name: string;
  label: string;
  serialNumber: string;
  state: "active" | "inactive";
  usedSlots: number;
  totalSlots: number;
}

export interface HsmUser {
  username: string;
  role: "admin" | "crypto_officer" | "crypto_user";
  partitions: string[];
  createdAt: string;
}

export interface HsmActivity {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  partition?: string;
  status: "success" | "failure";
}
