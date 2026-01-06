import { useTranslation } from "react-i18next";

interface SSHKeysTabProps {
  projectId: string;
}

export function SSHKeysTab({ projectId }: SSHKeysTabProps) {
  const { t } = useTranslation("public-cloud/compute/sshkeys");
  return (
    <div className="sshkeys-tab">
      <h2>{t("title", "Clés SSH")}</h2>
      <p>{t("description", "Gestion des clés SSH du projet")} {projectId}</p>
    </div>
  );
}
export default SSHKeysTab;
