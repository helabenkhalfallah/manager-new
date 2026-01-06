// PUBLIC-CLOUD / PROJET / QUOTA - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getQuotas, Quota } from "./QuotaTab.service";
import "./QuotaTab.css";

interface Props {
  projectId: string;
}

function getBarClass(used: number, max: number): string {
  const pct = max > 0 ? (used / max) * 100 : 0;
  if (pct >= 90) return "danger";
  if (pct >= 70) return "warning";
  return "";
}

export function QuotaTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/project");
  const [quotas, setQuotas] = useState<Quota[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getQuotas(projectId).then(setQuotas).finally(() => setLoading(false));
  }, [projectId]);

  if (loading) return <div className="quota-tab"><p>Chargement...</p></div>;

  return (
    <div className="quota-tab">
      <div className="quota-header">
        <h3>{t("quota.title", "Quotas")}</h3>
        <button className="btn-request-quota">{t("quota.request", "Demander augmentation")}</button>
      </div>
      <div className="quota-regions">
        {quotas.map((q) => (
          <div key={q.region} className="quota-region">
            <div className="quota-region-name">{q.region}</div>
            <div className="quota-grid">
              <div className="quota-item">
                <span className="quota-label">Instances</span>
                <div className="quota-bar">
                  <div className={"quota-bar-fill " + getBarClass(q.instance.usedInstances, q.instance.maxInstances)} style={{ width: `${(q.instance.usedInstances / q.instance.maxInstances) * 100}%` }} />
                </div>
                <span className="quota-values">{q.instance.usedInstances} / {q.instance.maxInstances}</span>
              </div>
              <div className="quota-item">
                <span className="quota-label">vCPUs</span>
                <div className="quota-bar">
                  <div className={"quota-bar-fill " + getBarClass(q.instance.usedCores, q.instance.maxCores)} style={{ width: `${(q.instance.usedCores / q.instance.maxCores) * 100}%` }} />
                </div>
                <span className="quota-values">{q.instance.usedCores} / {q.instance.maxCores}</span>
              </div>
              <div className="quota-item">
                <span className="quota-label">Volumes (GB)</span>
                <div className="quota-bar">
                  <div className={"quota-bar-fill " + getBarClass(q.volume.usedGigabytes, q.volume.maxGigabytes)} style={{ width: `${(q.volume.usedGigabytes / q.volume.maxGigabytes) * 100}%` }} />
                </div>
                <span className="quota-values">{q.volume.usedGigabytes} / {q.volume.maxGigabytes}</span>
              </div>
              <div className="quota-item">
                <span className="quota-label">Floating IPs</span>
                <div className="quota-bar">
                  <div className={"quota-bar-fill " + getBarClass(q.network.usedFloatingIPs, q.network.maxFloatingIPs)} style={{ width: `${(q.network.usedFloatingIPs / q.network.maxFloatingIPs) * 100}%` }} />
                </div>
                <span className="quota-values">{q.network.usedFloatingIPs} / {q.network.maxFloatingIPs}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default QuotaTab;
