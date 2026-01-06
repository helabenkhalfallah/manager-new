// IAM / IDENTITIES / GENERAL - UsersTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getUsers, IamUser } from "./UsersTab.service";
import "./UsersTab.css";

export function UsersTab() {
  const { t } = useTranslation("iam/identities");
  const [users, setUsers] = useState<IamUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    const data = await getUsers();
    setUsers(data);
    setLoading(false);
  };

  const filteredUsers = users.filter(u =>
    u.login.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="users-tab">
      <div className="tab-header">
        <h3>{t("users.title", "Utilisateurs")}</h3>
        <button className="btn-create">{t("users.create", "Créer un utilisateur")}</button>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder={t("common.search", "Rechercher...")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : filteredUsers.length === 0 ? (
        <div className="empty-state">
          <p>{t("users.noUsers", "Aucun utilisateur trouvé")}</p>
        </div>
      ) : (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>{t("users.login", "Identifiant")}</th>
                <th>{t("users.email", "Email")}</th>
                <th>{t("users.status", "Statut")}</th>
                <th>{t("users.groups", "Groupes")}</th>
                <th>{t("common.actions", "Actions")}</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.login}>
                  <td><span className="user-login">{user.login}</span></td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`status-badge ${user.status}`}>
                      {user.status}
                    </span>
                  </td>
                  <td><span className="group-count">{user.groupCount}</span></td>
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
