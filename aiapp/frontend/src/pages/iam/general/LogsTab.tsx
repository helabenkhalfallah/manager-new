// ============================================================
// LOGS TAB - IAM Logs overview
// ============================================================

import { useTranslation } from "react-i18next";

export function LogsTab() {
  const { t } = useTranslation("iam/general/logs");
  return (
    <div className="logs-tab">
      <h2>{t("title", "Logs")}</h2>
      <p>{t("description", "View activity logs")}</p>
    </div>
  );
}

export default LogsTab;
