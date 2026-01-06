// ============================================================
// GROUPS TAB - IAM Groups overview
// ============================================================

import { useTranslation } from "react-i18next";

export function GroupsTab() {
  const { t } = useTranslation("iam/general/groups");
  return (
    <div className="groups-tab">
      <h2>{t("title", "Groups")}</h2>
      <p>{t("description", "Manage user groups")}</p>
    </div>
  );
}

export default GroupsTab;
