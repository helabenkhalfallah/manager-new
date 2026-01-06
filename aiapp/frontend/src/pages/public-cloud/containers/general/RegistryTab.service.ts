// ============================================================
// PUBLIC-CLOUD / CONTAINERS / REGISTRY - Service ISOLÉ
// ============================================================

import { ovhGet, ovhPost, ovhDelete } from "../../../../services/api";
import type { Registry, Image, RegistryUser } from "../../containers.types";

// ======================== Registries ========================

export async function getRegistries(projectId: string): Promise<Registry[]> {
  return ovhGet<Registry[]>(`/cloud/project/${projectId}/containerRegistry`);
}

export async function getRegistry(projectId: string, registryId: string): Promise<Registry> {
  return ovhGet<Registry>(`/cloud/project/${projectId}/containerRegistry/${registryId}`);
}

export async function createRegistry(projectId: string, data: Partial<Registry>): Promise<Registry> {
  return ovhPost<Registry>(`/cloud/project/${projectId}/containerRegistry`, data);
}

export async function deleteRegistry(projectId: string, registryId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/containerRegistry/${registryId}`);
}

// ======================== Images ========================

export async function getImages(projectId: string, registryId: string): Promise<Image[]> {
  return ovhGet<Image[]>(`/cloud/project/${projectId}/containerRegistry/${registryId}/image`);
}

// ======================== Users ========================

export async function getUsers(projectId: string, registryId: string): Promise<RegistryUser[]> {
  return ovhGet<RegistryUser[]>(`/cloud/project/${projectId}/containerRegistry/${registryId}/users`);
}
