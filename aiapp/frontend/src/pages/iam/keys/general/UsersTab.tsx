// IAM / KEYS / HSM - UsersTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getHsmUsers, HsmUser } from "./UsersTab.service";
import "./UsersTab.css";

interface Props {
  hsmId?: string;
}

export function UsersTab({ hsmId }: Props) {
  const { t } = useTranslation("iam/keys");
  const [users, setUsers] = useState<HsmUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (hsmId) {
      loadUsers();
    } else {
      setLoading(false);
    }
  }, [hsmId]);

  const loadUsers = async () => {
    setLoading(true);
    const data = await getHsmUsers(hsmId || "");
    setUsers(data);
    setLoading(false);
  };

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case "admin": return "role-admin";
      case "operator": return "role-operator";
      default: return "role-user";
    }
  };

  if (!hsmId) {
    return (
      <div className="hsm-users-tab">
        <div className="empty-state">
          <p>{t("hsm.selectHsmFirst", "Sélectionnez un HSM pour voir ses utilisateurs")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="hsm-users-tab">
      <div className="users-header">
        <h3>{t("hsm.users", "Utilisateurs")}</h3>
        <button className="btn-create">{t("hsm.addUser", "Ajouter un utilisateur")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : users.length === 0 ? (
        <div className="empty-state">
          <p>{t("hsm.noUsers", "Aucun utilisateur configuré")}</p>
        </div>
      ) : (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>{t("hsm.userName", "Nom")}</th>
                <th>{t("hsm.userRole", "Rôle")}</th>
                <th>{t("hsm.userPartitions", "Partitions")}</th>
                <th>{t("hsm.lastLogin", "Dernière connexion")}</th>
                <th>{t("common.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-info">
                      <span className="user-name">{user.name}</span>
                      <span className="user-email">{user.email}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`role-badge ${getRoleBadgeClass(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span className="partition-count">{user.partitionCount}</span>
                  </td>
                  <td>
                    <span className="last-login">
                      {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : "-"}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-sm">{t("common.edit", "Modifier")}</button>
                      <button className="btn-sm btn-danger">{t("common.delete", "Supprimer")}</button>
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

export default UsersTab;
