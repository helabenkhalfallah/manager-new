// PUBLIC-CLOUD / PROJET / IAM - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getProjectUsers, deleteProjectUser, ProjectUser } from "./IAMTab.service";
import "./IAMTab.css";

interface Props {
  projectId: string;
}

export function IAMTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/project");
  const [users, setUsers] = useState<ProjectUser[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => getProjectUsers(projectId).then(setUsers);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, [projectId]);

  const handleDelete = async (userId: string) => {
    if (confirm(t("iam.confirmDelete", "Supprimer cet utilisateur ?"))) {
      await deleteProjectUser(projectId, userId);
      refresh();
    }
  };

  if (loading) return <div className="iam-tab"><p>Chargement...</p></div>;

  return (
    <div className="iam-tab">
      <div className="iam-header">
        <h3>{t("iam.title", "Utilisateurs du projet")}</h3>
        <button className="btn-add-user">{t("iam.addUser", "Ajouter utilisateur")}</button>
      </div>
      {users.length === 0 ? (
        <p>{t("iam.empty", "Aucun utilisateur")}</p>
      ) : (
        <div className="users-list">
          {users.map((user) => (
            <div key={user.id} className="user-item">
              <div className="user-info">
                <div className="user-name">{user.username}</div>
                <div className="user-desc">{user.description}</div>
                <div className="user-roles">
                  {user.roles.map((role) => (
                    <span key={role.id} className="role-badge">{role.name}</span>
                  ))}
                </div>
              </div>
              <span className={"user-status " + user.status}>{user.status}</span>
              <button className="btn-delete-user" onClick={() => handleDelete(user.id)}>
                {t("iam.delete", "Supprimer")}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default IAMTab;
