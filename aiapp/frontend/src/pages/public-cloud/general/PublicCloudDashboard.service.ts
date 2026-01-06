// ============================================================
// PUBLIC-CLOUD / GENERAL - Service Dashboard
// ============================================================

import { ovhGet } from "@/services/api";

export interface PublicCloudSummary {
  projectsCount: number;
  instancesCount: number;
  volumesCount: number;
  containersCount: number;
  kubernetesCount: number;
  databasesCount: number;
  aiJobsCount: number;
  registriesCount: number;
}

export async function getPublicCloudSummary(): Promise<PublicCloudSummary> {
  // D'abord récupérer les projets
  const projectsResult = await ovhGet<string[]>("/cloud/project").catch(() => []);
  const projects = Array.isArray(projectsResult) ? projectsResult : [];

  if (projects.length === 0) {
    return {
      projectsCount: 0,
      instancesCount: 0,
      volumesCount: 0,
      containersCount: 0,
      kubernetesCount: 0,
      databasesCount: 0,
      aiJobsCount: 0,
      registriesCount: 0,
    };
  }

  // Agréger les ressources de tous les projets
  const summaryPromises = projects.map(async (projectId) => {
    const [instances, volumes, containers, kubernetes, databases, aiJobs, registries] =
      await Promise.allSettled([
        ovhGet<unknown[]>(`/cloud/project/${projectId}/instance`),
        ovhGet<unknown[]>(`/cloud/project/${projectId}/volume`),
        ovhGet<unknown[]>(`/cloud/project/${projectId}/storage`),
        ovhGet<unknown[]>(`/cloud/project/${projectId}/kube`),
        ovhGet<unknown[]>(`/cloud/project/${projectId}/database/service`),
        ovhGet<unknown[]>(`/cloud/project/${projectId}/ai/job`),
        ovhGet<unknown[]>(`/cloud/project/${projectId}/containerRegistry`),
      ]);

    return {
      instances: instances.status === "fulfilled" ? instances.value.length : 0,
      volumes: volumes.status === "fulfilled" ? volumes.value.length : 0,
      containers: containers.status === "fulfilled" ? containers.value.length : 0,
      kubernetes: kubernetes.status === "fulfilled" ? kubernetes.value.length : 0,
      databases: databases.status === "fulfilled" ? databases.value.length : 0,
      aiJobs: aiJobs.status === "fulfilled" ? aiJobs.value.length : 0,
      registries: registries.status === "fulfilled" ? registries.value.length : 0,
    };
  });

  const projectSummaries = await Promise.all(summaryPromises);

  // Agréger tous les compteurs
  return {
    projectsCount: projects.length,
    instancesCount: projectSummaries.reduce((sum, p) => sum + p.instances, 0),
    volumesCount: projectSummaries.reduce((sum, p) => sum + p.volumes, 0),
    containersCount: projectSummaries.reduce((sum, p) => sum + p.containers, 0),
    kubernetesCount: projectSummaries.reduce((sum, p) => sum + p.kubernetes, 0),
    databasesCount: projectSummaries.reduce((sum, p) => sum + p.databases, 0),
    aiJobsCount: projectSummaries.reduce((sum, p) => sum + p.aiJobs, 0),
    registriesCount: projectSummaries.reduce((sum, p) => sum + p.registries, 0),
  };
}
