// PUBLIC-CLOUD / DATABASES / GENERAL - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getDatabasesSummary, DatabaseSummary } from "./GeneralTab.service";
import "./GeneralTab.css";

interface Props {
  projectId: string;
}

export function GeneralTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/databases");
  const [summary, setSummary] = useState<DatabaseSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDatabasesSummary(projectId).then(setSummary).finally(() => setLoading(false));
  }, [projectId]);

  if (loading) return <div className="databases-general-tab"><p>Chargement...</p></div>;

  return (
    <div className="databases-general-tab">
      <h3>{t("general.title", "Vue d'ensemble des bases de données")}</h3>
      {summary.length === 0 ? (
        <p>{t("general.empty", "Aucune base de données")}</p>
      ) : (
        <div className="db-summary-grid">
          {summary.map((s) => (
            <div key={s.engine} className="db-summary-card">
              <div className="db-engine">{s.engine}</div>
              <div className="db-count">{s.count}</div>
              <div className="db-meta">{s.totalNodes} nodes • {s.totalStorage} GB</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GeneralTab;
