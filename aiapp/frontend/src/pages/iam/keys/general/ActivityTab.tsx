// IAM / KEYS / HSM - ActivityTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getHsmActivity, HsmActivity } from "./ActivityTab.service";
import "./ActivityTab.css";

interface Props {
  hsmId?: string;
}

export function ActivityTab({ hsmId }: Props) {
  const { t } = useTranslation("iam/keys");
  const [activities, setActivities] = useState<HsmActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    if (hsmId) {
      loadActivity();
    } else {
      setLoading(false);
    }
  }, [hsmId]);

  const loadActivity = async () => {
    setLoading(true);
    const data = await getHsmActivity(hsmId || "");
    setActivities(data);
    setLoading(false);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "login": return "🔑";
      case "key_operation": return "🔐";
      case "partition": return "📁";
      case "config": return "⚙️";
      default: return "📋";
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "success": return "status-success";
      case "failed": return "status-error";
      case "warning": return "status-warning";
      default: return "";
    }
  };

  const filteredActivities = filter === "all"
    ? activities
    : activities.filter(a => a.type === filter);

  if (!hsmId) {
    return (
      <div className="hsm-activity-tab">
        <div className="empty-state">
          <p>{t("hsm.selectHsmFirst", "Sélectionnez un HSM pour voir son activité")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="hsm-activity-tab">
      <div className="activity-header">
        <h3>{t("hsm.activity", "Activité")}</h3>
        <div className="activity-filters">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">{t("common.all", "Tous")}</option>
            <option value="login">{t("hsm.loginEvents", "Connexions")}</option>
            <option value="key_operation">{t("hsm.keyOperations", "Opérations clés")}</option>
            <option value="partition">{t("hsm.partitionEvents", "Partitions")}</option>
            <option value="config">{t("hsm.configEvents", "Configuration")}</option>
          </select>
          <button className="btn-refresh" onClick={loadActivity}>
            {t("common.refresh", "Actualiser")}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : filteredActivities.length === 0 ? (
        <div className="empty-state">
          <p>{t("hsm.noActivity", "Aucune activité récente")}</p>
        </div>
      ) : (
        <div className="activity-list">
          {filteredActivities.map((activity) => (
            <div key={activity.id} className={`activity-item ${getStatusClass(activity.status)}`}>
              <div className="activity-icon">{getActivityIcon(activity.type)}</div>
              <div className="activity-content">
                <div className="activity-main">
                  <span className="activity-action">{activity.action}</span>
                  <span className={`activity-status ${getStatusClass(activity.status)}`}>
                    {activity.status}
                  </span>
                </div>
                <div className="activity-details">
                  <span className="activity-user">{activity.user}</span>
                  <span className="activity-separator">•</span>
                  <span className="activity-time">
                    {new Date(activity.timestamp).toLocaleString()}
                  </span>
                  {activity.partition && (
                    <>
                      <span className="activity-separator">•</span>
                      <span className="activity-partition">{activity.partition}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ActivityTab;
