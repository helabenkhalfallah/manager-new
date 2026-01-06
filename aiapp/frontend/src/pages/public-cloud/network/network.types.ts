// ============================================================
// PUBLIC-CLOUD / NETWORK - Types partagés (SEUL fichier mutualisé)
// ============================================================

// ---- Private Networks ----
export interface PrivateNetwork {
  id: string;
  name: string;
  region: string;
  status: string;
  vlanId?: number;
  subnets: Subnet[];
}

export interface Subnet {
  id: string;
  cidr: string;
  gatewayIp?: string;
  dhcpEnabled: boolean;
}

// ---- Load Balancers ----
export interface LoadBalancer {
  id: string;
  name: string;
  region: string;
  status: string;
  vipAddress: string;
  flavor: string;
}

export interface Listener {
  id: string;
  name: string;
  protocol: string;
  port: number;
  status: string;
}

export interface Pool {
  id: string;
  name: string;
  protocol: string;
  algorithm: string;
  membersCount: number;
  status: string;
}

// ---- Floating IPs ----
export interface FloatingIP {
  id: string;
  ip: string;
  region: string;
  status: string;
  associatedInstance?: string;
}

// ---- Security Groups ----
export interface SecurityGroup {
  id: string;
  name: string;
  description: string;
  region: string;
  rulesCount: number;
}

export interface SecurityGroupRule {
  id: string;
  direction: "ingress" | "egress";
  protocol: string;
  portRangeMin?: number;
  portRangeMax?: number;
  remoteIpPrefix?: string;
}

// ---- Gateways ----
export interface Gateway {
  id: string;
  name: string;
  region: string;
  status: string;
  externalNetwork: string;
}

// ---- vRack ----
export interface VRack {
  id: string;
  name: string;
  description: string;
  status: string;
}
