// IAM / OBSERVABILITY / LOGS - ExploreTab
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { searchLogs, LogEntry } from "./LogsExploreTab.service";
import "./LogsExploreTab.css";

interface Props {
  serviceId?: string;
}

export function ExploreTab({ serviceId }: Props) {
  const { t } = useTranslation("iam/observability");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [timeRange, setTimeRange] = useState("1h");

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const data = await searchLogs(serviceId || "", query, timeRange);
    setResults(data);
    setLoading(false);
  };

  return (
    <div className="logs-explore-tab">
      <div className="explore-controls">
        <div className="search-bar">
          <input
            type="text"
            placeholder={t("logs.searchPlaceholder", "Rechercher dans les logs...")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)}>
            <option value="15m">{t("logs.last15m", "15 minutes")}</option>
            <option value="1h">{t("logs.last1h", "1 heure")}</option>
            <option value="6h">{t("logs.last6h", "6 heures")}</option>
            <option value="24h">{t("logs.last24h", "24 heures")}</option>
            <option value="7d">{t("logs.last7d", "7 jours")}</option>
          </select>
          <button className="btn-search" onClick={handleSearch} disabled={loading}>
            {loading ? t("common.searching", "Recherche...") : t("common.search", "Rechercher")}
          </button>
        </div>
      </div>

      <div className="explore-results">
        {results.length === 0 && !loading ? (
          <div className="empty-state">
            <p>{t("logs.noResults", "Aucun résultat. Lancez une recherche.")}</p>
          </div>
        ) : (
          <div className="log-entries">
            {results.map((entry, idx) => (
              <div key={idx} className={`log-entry ${entry.level}`}>
                <span className="entry-time">{new Date(entry.timestamp).toLocaleString()}</span>
                <span className={`entry-level ${entry.level}`}>{entry.level}</span>
                <span className="entry-source">{entry.source}</span>
                <span className="entry-message">{entry.message}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ExploreTab;
