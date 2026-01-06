// ============================================================
// API PAGE - Console API OVHcloud
// NAV1: general / NAV2: api
// Tab unique: console
// ============================================================

import { useTranslation } from "react-i18next";
import { ConsoleTab } from "./general/ConsoleTab";

// ============ COMPOSANT ============

/** Page API avec console interactive. */
export default function ApiPage() {
  const { t } = useTranslation("general/api/index");

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-content">
          <h1>{t("title", "API OVHcloud")}</h1>
          <p className="page-subtitle">{t("subtitle", "Console de test API")}</p>
        </div>
        <a
          href="https://api.ovh.com/console"
          target="_blank"
          rel="noopener noreferrer"
          className="page-header-link"
        >
          {t("consoleLink", "Console officielle")}
        </a>
      </div>

      <div className="tab-content">
        <ConsoleTab />
      </div>
    </div>
  );
}
