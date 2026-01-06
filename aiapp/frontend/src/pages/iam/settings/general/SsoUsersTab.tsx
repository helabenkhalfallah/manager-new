// IAM / SETTINGS / SSO - UsersTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSsoUsers, SsoUser } from "./UsersTab.service";
import "./UsersTab.css";

interface Props {
  providerId?: string;
}

export function UsersTab({ providerId }: Props) {
  const { t } = useTranslation("iam/settings");
  const [users, setUsers] = useState<SsoUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (providerId) {
      loadUsers();
    } else {
      setLoading(false);
    }
  }, [providerId]);

  const loadUsers = async () => {
    setLoading(true);
    const data = await getSsoUsers(providerId || "");
    setUsers(data);
    setLoading(false);
  };

  if (!providerId) {
    return (
      <div className="sso-users-tab">
        <div className="empty-state">
          <p>{t("sso.selectProvider", "Sélectionnez un fournisseur SSO")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sso-users-tab">
      <div className="tab-header">
        <h3>{t("sso.users", "Utilisateurs SSO")}</h3>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : users.length === 0 ? (
        <div className="empty-state">
          <p>{t("sso.noUsers", "Aucun utilisateur connecté via ce fournisseur")}</p>
        </div>
      ) : (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>{t("sso.externalId", "ID externe")}</th>
                <th>{t("sso.localUser", "Utilisateur local")}</th>
                <th>{t("sso.lastLogin", "Dernière connexion")}</th>
                <th>{t("common.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.externalId}>
                  <td><span className="external-id">{user.externalId}</span></td>
                  <td>{user.localUser || "-"}</td>
                  <td>{user.lastLogin ? new Date(user.lastLogin).toLocaleString() : "-"}</td>
                  <td>
                    <button className="btn-sm">{t("common.unlink", "Délier")}</button>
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

export default UsersTab;
