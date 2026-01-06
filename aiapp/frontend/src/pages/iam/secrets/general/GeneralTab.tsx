// IAM / SECRETS / GENERAL - GeneralTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSecrets, deleteSecret, Secret } from "./GeneralTab.service";
import "./GeneralTab.css";

interface Props {
  serviceId?: string;
}

export function GeneralTab({ serviceId }: Props) {
  const { t } = useTranslation("iam/secrets");
  const [secrets, setSecrets] = useState<Secret[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (serviceId) {
      loadSecrets();
    } else {
      setLoading(false);
    }
  }, [serviceId]);

  const loadSecrets = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getSecrets(serviceId || "");
      setSecrets(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (secretId: string) => {
    if (!confirm(t("secrets.confirmDelete", "Confirmer la suppression ?"))) return;
    try {
      await deleteSecret(serviceId || "", secretId);
      loadSecrets();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Erreur");
    }
  };

  if (!serviceId) {
    return (
      <div className="secrets-general-tab">
        <div className="empty-state">
          <p>{t("secrets.selectService", "Sélectionnez un service pour voir ses secrets")}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="loading-state">{t("common.loading", "Chargement...")}</div>;
  }

  if (error) {
    return (
      <div className="error-state">
        <p>{error}</p>
        <button className="btn-retry" onClick={loadSecrets}>{t("common.retry", "Réessayer")}</button>
      </div>
    );
  }

  return (
    <div className="secrets-general-tab">
      <div className="tab-header">
        <h3>{t("secrets.title", "Secrets")}</h3>
        <button className="btn-create">{t("secrets.create", "Créer un secret")}</button>
      </div>

      {secrets.length === 0 ? (
        <div className="empty-state">
          <p>{t("secrets.noSecrets", "Aucun secret")}</p>
          <button className="btn-create">{t("secrets.create", "Créer un secret")}</button>
        </div>
      ) : (
        <div className="secrets-table-container">
          <table className="secrets-table">
            <thead>
              <tr>
                <th>{t("secrets.name", "Nom")}</th>
                <th>{t("secrets.description", "Description")}</th>
                <th>{t("secrets.versions", "Versions")}</th>
                <th>{t("secrets.updated", "Modifié")}</th>
                <th>{t("common.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {secrets.map((secret) => (
                <tr key={secret.id}>
                  <td><span className="secret-name">{secret.name}</span></td>
                  <td>{secret.description || "-"}</td>
                  <td><span className="version-count">{secret.versionsCount}</span></td>
                  <td>{new Date(secret.updatedAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-sm">{t("common.view", "Voir")}</button>
                      <button className="btn-sm btn-danger" onClick={() => handleDelete(secret.id)}>{t("common.delete", "Supprimer")}</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default GeneralTab;
