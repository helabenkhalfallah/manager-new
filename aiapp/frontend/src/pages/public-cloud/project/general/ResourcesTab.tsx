// PUBLIC-CLOUD / PROJET / RESOURCES - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getResourceSummary, getResourceUsage, ResourceSummary, ResourceUsage } from "./ResourcesTab.service";
import "./ResourcesTab.css";

interface Props {
  projectId: string;
}

export function ResourcesTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/project");
  const [summary, setSummary] = useState<ResourceSummary[]>([]);
  const [usage, setUsage] = useState<ResourceUsage | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getResourceSummary(projectId), getResourceUsage(projectId)])
      .then(([s, u]) => { setSummary(s); setUsage(u); })
      .finally(() => setLoading(false));
  }, [projectId]);

  if (loading) return <div className="resources-tab"><p>Chargement...</p></div>;

  return (
    <div className="resources-tab">
      <h3>{t("resources.title", "Ressources")}</h3>
      <div className="resources-grid">
        {summary.map((r) => (
          <div key={r.type} className="resource-card">
            <div className="resource-type">{r.type}</div>
            <div className="resource-count">{r.count}</div>
            <div className="resource-cost">{(r.totalCost ?? 0).toFixed(2)}€</div>
          </div>
        ))}
      </div>
      {usage && (
        <div className="usage-section">
          <h4>{t("resources.usage", "Utilisation")}</h4>
          <div className="usage-grid">
            <div className="usage-item">
              <div className="usage-value">{usage.compute.instances}</div>
              <div className="usage-label">Instances</div>
            </div>
            <div className="usage-item">
              <div className="usage-value">{usage.compute.vcpus}</div>
              <div className="usage-label">vCPUs</div>
            </div>
            <div className="usage-item">
              <div className="usage-value">{usage.storage.totalGB} GB</div>
              <div className="usage-label">Stockage</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResourcesTab;
