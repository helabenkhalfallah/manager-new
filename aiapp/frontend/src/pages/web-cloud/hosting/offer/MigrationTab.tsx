// ============================================================
// MIGRATION TAB - Migrate hosting
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./MigrationTab.css";

interface Props {
  serviceName: string;
}

export function MigrationTab({ serviceName }: Props) {
  const { t } = useTranslation("web-cloud/hosting/web-cloud.hosting.migration");
  const [destination, setDestination] = useState("");

  return (
    <div className="migration-tab">
      <div className="migration-header">
        <h3>{t("title", "Migration")}</h3>
        <p>{t("description", "Migrate your hosting to another offer or datacenter")}</p>
      </div>
      <div className="migration-form">
        <div className="migration-field">
          <label>{t("destination", "Destination")}</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder={t("destinationPlaceholder", "Enter destination")}
          />
        </div>
        <button className="migration-btn" disabled={!destination}>
          {t("migrate", "Start Migration")}
        </button>
      </div>
    </div>
  );
}

export default MigrationTab;
