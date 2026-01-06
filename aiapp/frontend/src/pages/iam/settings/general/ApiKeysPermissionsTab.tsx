// IAM / SETTINGS / API-KEYS - PermissionsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getApiKeyPermissions, ApiKeyPermission } from "./PermissionsTab.service";
import "./PermissionsTab.css";

interface Props {
  credentialId?: number;
}

export function PermissionsTab({ credentialId }: Props) {
  const { t } = useTranslation("iam/settings");
  const [permissions, setPermissions] = useState<ApiKeyPermission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (credentialId) {
      loadPermissions();
    } else {
      setLoading(false);
    }
  }, [credentialId]);

  const loadPermissions = async () => {
    setLoading(true);
    const data = await getApiKeyPermissions(credentialId || 0);
    setPermissions(data);
    setLoading(false);
  };

  if (!credentialId) {
    return (
      <div className="apikeys-permissions-tab">
        <div className="empty-state">
          <p>{t("apiKeys.selectKey", "Sélectionnez une clé API")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="apikeys-permissions-tab">
      <div className="tab-header">
        <h3>{t("apiKeys.permissions", "Permissions")}</h3>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : permissions.length === 0 ? (
        <div className="empty-state">
          <p>{t("apiKeys.noPermissions", "Aucune permission configurée")}</p>
        </div>
      ) : (
        <div className="permissions-list">
          {permissions.map((perm, index) => (
            <div key={index} className="permission-item">
              <div className="permission-method">{perm.method}</div>
              <div className="permission-path">{perm.path}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PermissionsTab;
