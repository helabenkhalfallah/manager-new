// IAM / SETTINGS / SERVICE-ACCOUNTS - CredentialsTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getServiceAccountCredentials, SACredential } from "./CredentialsTab.service";
import "./CredentialsTab.css";

interface Props {
  accountId?: string;
}

export function CredentialsTab({ accountId }: Props) {
  const { t } = useTranslation("iam/settings");
  const [credentials, setCredentials] = useState<SACredential[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (accountId) {
      loadCredentials();
    } else {
      setLoading(false);
    }
  }, [accountId]);

  const loadCredentials = async () => {
    setLoading(true);
    const data = await getServiceAccountCredentials(accountId || "");
    setCredentials(data);
    setLoading(false);
  };

  if (!accountId) {
    return (
      <div className="sa-credentials-tab">
        <div className="empty-state">
          <p>{t("serviceAccounts.selectAccount", "Sélectionnez un compte de service")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sa-credentials-tab">
      <div className="tab-header">
        <h3>{t("serviceAccounts.credentials", "Credentials")}</h3>
        <button className="btn-create">{t("serviceAccounts.createCredential", "Créer un credential")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : credentials.length === 0 ? (
        <div className="empty-state">
          <p>{t("serviceAccounts.noCredentials", "Aucun credential")}</p>
        </div>
      ) : (
        <div className="credentials-list">
          {credentials.map((cred) => (
            <div key={cred.id} className="credential-card">
              <div className="credential-info">
                <span className="credential-name">{cred.name || cred.id}</span>
                <span className="credential-type">{cred.type}</span>
              </div>
              <div className="credential-meta">
                <span>{t("serviceAccounts.created", "Créé")}: {new Date(cred.createdAt).toLocaleDateString()}</span>
                {cred.expiresAt && <span>{t("serviceAccounts.expires", "Expire")}: {new Date(cred.expiresAt).toLocaleDateString()}</span>}
              </div>
              <div className="credential-actions">
                <button className="btn-sm btn-danger">{t("common.revoke", "Révoquer")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CredentialsTab;
