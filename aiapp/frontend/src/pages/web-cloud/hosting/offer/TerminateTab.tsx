// ============================================================
// TERMINATE TAB - Terminate hosting
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./TerminateTab.css";

interface Props {
  serviceName: string;
}

export function TerminateTab({ serviceName }: Props) {
  const { t } = useTranslation("web-cloud/hosting/web-cloud.hosting.terminate");
  const [confirmed, setConfirmed] = useState(false);

  const handleTerminate = async () => {
    if (!confirmed) return;
    // TODO: Implement termination
    alert(t("terminationRequested", "Termination requested for ") + serviceName);
  };

  return (
    <div className="terminate-tab">
      <div className="terminate-warning">
        <div className="terminate-warning-icon">!</div>
        <div className="terminate-warning-content">
          <h3>{t("warning.title", "Warning")}</h3>
          <p>{t("warning.description", "This action is irreversible. Your hosting and all associated data will be permanently deleted.")}</p>
        </div>
      </div>
      <div className="terminate-form">
        <label className="terminate-checkbox">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
          />
          <span>{t("confirm", "I understand and confirm the termination")}</span>
        </label>
        <button
          className="terminate-btn"
          disabled={!confirmed}
          onClick={handleTerminate}
        >
          {t("terminate", "Terminate Hosting")}
        </button>
      </div>
    </div>
  );
}

export default TerminateTab;
