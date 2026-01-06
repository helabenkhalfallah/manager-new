// PUBLIC-CLOUD / PROJET / GENERAL - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getProject, Project } from "./GeneralTab.service";
import "./GeneralTab.css";

interface Props {
  projectId: string;
}

export function GeneralTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/project");
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProject(projectId).then(setProject).finally(() => setLoading(false));
  }, [projectId]);

  if (loading) return <div className="general-tab"><p>Chargement...</p></div>;
  if (!project) return <div className="general-tab"><p>Projet non trouvé</p></div>;

  return (
    <div className="general-tab">
      <h3>{t("general.title", "Informations du projet")}</h3>
      <div className="project-info">
        <div className="project-header">
          <span className="project-name">{project.name}</span>
          <span className={"project-status " + project.status}>{project.status}</span>
        </div>
        <p>{project.description}</p>
        <div className="project-detail">
          <span>ID: {project.id}</span>
          <span>Créé le: {project.creationDate}</span>
        </div>
        <div className="project-actions">
          <button className="btn-edit">{t("general.edit", "Modifier")}</button>
          <button className="btn-delete">{t("general.delete", "Supprimer")}</button>
        </div>
      </div>
    </div>
  );
}

export default GeneralTab;
