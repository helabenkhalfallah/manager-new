// ============================================================
// API TYPES - Types partagés pour NAV2=api
// ============================================================

// ============ CREDENTIALS ============

export interface OvhCredentials {
  appKey: string;
  appSecret: string;
  consumerKey?: string;
}

// ============ USER ============

export interface OvhUser {
  nichandle: string;
  email: string;
  firstname: string;
  name: string;
  customerCode?: string;
  organisation?: string;
  isTrusted?: boolean;
  supportLevel?: {
    level: string;
  };
  auth?: {
    method: string;
  };
}

// ============ API HISTORY ============

export interface ApiHistoryItem {
  method: string;
  path: string;
  status: number;
}

// ============ API CREDENTIAL ============

export interface ApiCredential {
  credentialId: number;
  applicationId: number;
  creation: string;
  expiration: string | null;
  status: "validated" | "expired" | "pendingValidation";
  lastUse: string | null;
  rules: { method: string; path: string }[];
}

// ============ DOC LINKS ============

export interface DocLink {
  title: string;
  description: string;
  url: string;
  icon: React.ReactNode;
  category: "docs" | "tools" | "sdks" | "auth";
}
