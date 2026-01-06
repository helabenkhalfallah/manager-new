// PUBLIC-CLOUD / PROJET / IAM - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface ProjectUser {
  id: string;
  username: string;
  description: string;
  status: "creating" | "ok" | "deleting";
  creationDate: string;
  roles: ProjectRole[];
}

export interface ProjectRole {
  id: string;
  name: string;
  permissions: string[];
}

export async function getProjectUsers(projectId: string): Promise<ProjectUser[]> {
  return ovhGet<ProjectUser[]>(`/cloud/project/${projectId}/user`).catch(() => []);
}

export async function createProjectUser(projectId: string, data: { description: string; roles: string[] }): Promise<ProjectUser> {
  return ovhPost<ProjectUser>(`/cloud/project/${projectId}/user`, data);
}

export async function deleteProjectUser(projectId: string, userId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/user/${userId}`);
}

export async function getProjectRoles(projectId: string): Promise<ProjectRole[]> {
  return ovhGet<ProjectRole[]>(`/cloud/project/${projectId}/role`).catch(() => []);
}
