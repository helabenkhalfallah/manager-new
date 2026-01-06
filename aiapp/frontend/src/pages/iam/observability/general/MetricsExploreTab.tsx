// IAM / OBSERVABILITY / METRICS - ExploreTab
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { queryMetrics, MetricDataPoint } from "./MetricsExploreTab.service";
import "./MetricsExploreTab.css";

interface Props {
  serviceId?: string;
}

export function ExploreTab({ serviceId }: Props) {
  const { t } = useTranslation("iam/observability");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<MetricDataPoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [timeRange, setTimeRange] = useState("1h");

  const handleQuery = async () => {
    if (!query.trim() || !serviceId) return;
    setLoading(true);
    const data = await queryMetrics(serviceId, query, timeRange);
    setResults(data);
    setLoading(false);
  };

  return (
    <div className="metrics-explore-tab">
      <div className="explore-controls">
        <div className="query-bar">
          <input
            type="text"
            placeholder={t("metrics.queryPlaceholder", "Entrez une requête PromQL...")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleQuery()}
          />
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
            <option value="15m">{t("metrics.last15m", "15 minutes")}</option>
            <option value="1h">{t("metrics.last1h", "1 heure")}</option>
            <option value="6h">{t("metrics.last6h", "6 heures")}</option>
            <option value="24h">{t("metrics.last24h", "24 heures")}</option>
            <option value="7d">{t("metrics.last7d", "7 jours")}</option>
          </select>
          <button className="btn-query" onClick={handleQuery} disabled={loading}>
            {loading ? t("common.querying", "Requête...") : t("common.execute", "Exécuter")}
          </button>
        </div>
      </div>

      <div className="explore-results">
        {results.length === 0 && !loading ? (
          <div className="empty-state">
            <p>{t("metrics.noResults", "Aucun résultat. Exécutez une requête PromQL.")}</p>
            <div className="query-examples">
              <h4>{t("metrics.examples", "Exemples")}</h4>
              <code onClick={() => setQuery("up")}>up</code>
              <code onClick={() => setQuery("rate(http_requests_total[5m])")}>rate(http_requests_total[5m])</code>
              <code onClick={() => setQuery("node_memory_Active_bytes")}>node_memory_Active_bytes</code>
            </div>
          </div>
        ) : (
          <div className="results-table">
            <table>
              <thead>
                <tr>
                  <th>{t("metrics.timestamp", "Timestamp")}</th>
                  <th>{t("metrics.metric", "Métrique")}</th>
                  <th>{t("metrics.value", "Valeur")}</th>
                  <th>{t("metrics.labels", "Labels")}</th>
                </tr>
              </thead>
              <tbody>
                {results.map((point, idx) => (
                  <tr key={idx}>
                    <td className="timestamp">{new Date(point.timestamp).toLocaleString()}</td>
                    <td className="metric">{point.metric}</td>
                    <td className="value">{point.value.toFixed(2)}</td>
                    <td className="labels">{Object.entries(point.labels || {}).map(([k, v]) => `${k}=${v}`).join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExploreTab;
