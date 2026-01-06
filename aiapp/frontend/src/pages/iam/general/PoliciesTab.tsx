// ============================================================
// POLICIES TAB - IAM Policies overview
// ============================================================

import { useTranslation } from "react-i18next";

export function PoliciesTab() {
  const { t } = useTranslation("iam/general/policies");
  return (
    <div className="policies-tab">
      <h2>{t("title", "Policies")}</h2>
      <p>{t("description", "Manage access policies and permissions")}</p>
    </div>
  );
}

export default PoliciesTab;
