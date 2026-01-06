// ============================================================
// IDENTITIES TAB - IAM Identities overview
// ============================================================

import { useTranslation } from "react-i18next";

export function IdentitiesTab() {
  const { t } = useTranslation("iam/general/identities");
  return (
    <div className="identities-tab">
      <h2>{t("title", "Identities")}</h2>
      <p>{t("description", "Manage users and service accounts")}</p>
    </div>
  );
}

export default IdentitiesTab;
