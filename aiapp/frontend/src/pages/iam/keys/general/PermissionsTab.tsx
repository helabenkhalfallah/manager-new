// IAM / KEYS / KMS - PermissionsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getKeyPermissions, KeyPermission } from "./PermissionsTab.service";
import "./PermissionsTab.css";

interface Props {
  keyId?: string;
}

export function PermissionsTab({ keyId }: Props) {
  const { t } = useTranslation("iam/keys");
  const [permissions, setPermissions] = useState<KeyPermission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (keyId) {
      loadPermissions();
    } else {
      setLoading(false);
    }
  }, [keyId]);

  const loadPermissions = async () => {
    setLoading(true);
    const data = await getKeyPermissions(keyId || "");
    setPermissions(data);
    setLoading(false);
  };

  if (!keyId) {
    return (
      <div className="kms-permissions-tab">
        <div className="empty-state">
          <p>{t("kms.selectKeyFirst", "Sélectionnez une clé pour voir ses permissions")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="kms-permissions-tab">
      <div className="permissions-header">
        <h3>{t("kms.permissions", "Permissions d'accès")}</h3>
        <button className="btn-add">{t("kms.addPermission", "Ajouter une permission")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : permissions.length === 0 ? (
        <div className="empty-state">
          <p>{t("kms.noPermissions", "Aucune permission configurée")}</p>
          <p className="hint">{t("kms.permissionsHint", "Ajoutez des permissions pour autoriser l'accès à cette clé")}</p>
        </div>
      ) : (
        <div className="permissions-list">
          {permissions.map((perm) => (
            <div key={perm.id} className="permission-card">
              <div className="permission-identity">
                <span className="identity-icon">👤</span>
                <div className="identity-details">
                  <span className="identity-urn">{perm.identityUrn}</span>
                  <span className="identity-date">{t("kms.grantedAt", "Accordée le")} {new Date(perm.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="permission-operations">
                {perm.allowedOperations.map((op) => (
                  <span key={op} className="operation-badge">{op}</span>
                ))}
              </div>
              <div className="permission-actions">
                <button className="btn-edit">{t("common.edit", "Modifier")}</button>
                <button className="btn-delete">{t("common.delete", "Supprimer")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PermissionsTab;
