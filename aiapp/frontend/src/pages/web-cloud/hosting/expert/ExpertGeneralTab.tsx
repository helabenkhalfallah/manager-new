import { useTranslation } from "react-i18next";
export function ExpertGeneralTab() {
  const { t } = useTranslation("web-cloud/hosting/expert/general");
  return <div className="expert-general-tab"><h2>{t("title", "Expert - Général")}</h2></div>;
}
export default ExpertGeneralTab;
