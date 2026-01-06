import { useTranslation } from "react-i18next";

interface AuthInfoModalProps {
  domain: string;
  onClose: () => void;
}

export function AuthInfoModal({ domain, onClose }: AuthInfoModalProps) {
  const { t } = useTranslation("web-cloud/domains/general");
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{t("authInfo.title", "Code de transfert")}</h2>
        <p>{t("authInfo.description", `Code pour le domaine ${domain}`)}</p>
        <button onClick={onClose}>{t("common.close", "Fermer")}</button>
      </div>
    </div>
  );
}
export default AuthInfoModal;
