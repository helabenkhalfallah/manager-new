// IAM / SETTINGS / SERVICE-ACCOUNTS - ActivityTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getServiceAccountActivity, SAActivity } from "./ActivityTab.service";
import "./ActivityTab.css";

interface Props {
  accountId?: string;
}

export function ActivityTab({ accountId }: Props) {
  const { t } = useTranslation("iam/settings");
  const [activities, setActivities] = useState<SAActivity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (accountId) {
      loadActivity();
    } else {
      setLoading(false);
    }
  }, [accountId]);

  const loadActivity = async () => {
    setLoading(true);
    const data = await getServiceAccountActivity(accountId || "");
    setActivities(data);
    setLoading(false);
  };

  const getStatusClass = (status: string) => {
    return status === "success" ? "status-success" : "status-error";
  };

  if (!accountId) {
    return (
      <div className="sa-activity-tab">
        <div className="empty-state">
          <p>{t("serviceAccounts.selectAccount", "Sélectionnez un compte de service")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sa-activity-tab">
      <div className="tab-header">
        <h3>{t("serviceAccounts.activity", "Activité récente")}</h3>
        <button className="btn-refresh" onClick={loadActivity}>{t("common.refresh", "Actualiser")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : activities.length === 0 ? (
        <div className="empty-state">
          <p>{t("serviceAccounts.noActivity", "Aucune activité récente")}</p>
        </div>
      ) : (
        <div className="activity-list">
          {activities.map((activity, index) => (
            <div key={index} className={`activity-item ${getStatusClass(activity.status)}`}>
              <div className="activity-time">{new Date(activity.timestamp).toLocaleString()}</div>
              <div className="activity-content">
                <span className="activity-action">{activity.action}</span>
                <span className="activity-resource">{activity.resource}</span>
              </div>
              <div className={`activity-status ${getStatusClass(activity.status)}`}>{activity.status}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ActivityTab;
