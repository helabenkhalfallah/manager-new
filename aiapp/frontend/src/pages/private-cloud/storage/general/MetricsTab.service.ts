// ============================================================
// PRIVATE-CLOUD / STORAGE / METRICS - Service
// ============================================================

// Note: Metrics API may require specific endpoints
// Placeholder for future implementation

export interface Metrics {
  iops: number;
  latency: number;
  throughput: number;
  connections: number;
}

export async function getMetrics(_serviceId: string): Promise<Metrics> {
  // TODO: Implement metrics fetching
  // API may be: GET /dedicated/nasha/{serviceId}/use
  return {
    iops: 0,
    latency: 0,
    throughput: 0,
    connections: 0,
  };
}
