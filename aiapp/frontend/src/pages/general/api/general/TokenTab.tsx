// ============================================================
// TOKEN TAB - Gestion des tokens API
// NAV1: general / NAV2: api / NAV3: token
// ISOLÉ - Aucune dépendance vers d'autres tabs
// Préfixe CSS: .token-
// ============================================================

import "./TokenTab.css";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import * as tokenService from "./TokenTab.service";
import type { ApiCredential } from "../../api.types";

// ============ COMPOSANT ============

export function TokenTab() {
  const { t } = useTranslation("general/api/token");
  const [credentials, setCredentials] = useState<ApiCredential[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCredentials();
  }, []);

  const loadCredentials = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await tokenService.getCredentials();
      setCredentials(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadFailed", "Erreur de chargement"));
    } finally {
      setLoading(false);
    }
  };

  const handleRevoke = async (credentialId: number) => {
    if (!confirm(t("confirm.revoke", "Voulez-vous révoquer ce token ?"))) return;
    try {
      await tokenService.revokeCredential(credentialId);
      loadCredentials();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.revokeFailed", "Erreur de révocation"));
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="token-loading">
        <div className="token-spinner"></div>
        <p>{t("loading", "Chargement...")}</p>
      </div>
    );
  }

  return (
    <div className="token-content">
      <div className="token-header">
        <div>
          <h2>{t("title", "Tokens API")}</h2>
          <p>{t("description", "Gérez vos tokens d'accès à l'API OVHcloud")}</p>
        </div>
      </div>

      {error && (
        <div className="token-error">
          <span>{error}</span>
          <button onClick={() => setError(null)}>×</button>
        </div>
      )}

      {credentials.length === 0 ? (
        <div className="token-empty">
          <p>{t("empty", "Aucun token API trouvé")}</p>
          <p className="token-empty-hint">{t("emptyHint", "Créez un token pour accéder à l'API OVHcloud")}</p>
        </div>
      ) : (
        <div className="token-list">
          <table className="token-table">
            <thead>
              <tr>
                <th>{t("table.application", "Application")}</th>
                <th>{t("table.created", "Créé le")}</th>
                <th>{t("table.expiration", "Expiration")}</th>
                <th>{t("table.status", "Statut")}</th>
                <th>{t("table.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {credentials.map((cred) => (
                <tr key={cred.credentialId}>
                  <td>
                    <div className="token-app-name">{cred.applicationId}</div>
                  </td>
                  <td>{formatDate(cred.creation)}</td>
                  <td>{cred.expiration ? formatDate(cred.expiration) : t("table.noExpiration", "Sans expiration")}</td>
                  <td>
                    <span className={`token-status token-status-${cred.status.toLowerCase()}`}>
                      {cred.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="token-btn-revoke"
                      onClick={() => handleRevoke(cred.credentialId)}
                      title={t("actions.revoke", "Révoquer")}
                    >
                      {t("actions.revoke", "Révoquer")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="token-info">
        <h4>{t("info.title", "À propos des tokens API")}</h4>
        <p>{t("info.description", "Les tokens API vous permettent d'accéder aux services OVHcloud de manière programmatique.")}</p>
        <a href="https://api.ovh.com/createToken/" target="_blank" rel="noopener noreferrer" className="token-link">
          {t("info.createLink", "Créer un nouveau token sur api.ovh.com")}
        </a>
      </div>
    </div>
  );
}
