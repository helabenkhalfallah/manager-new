import { useTranslation } from "react-i18next";
export function GeneralTab() {
  const { t } = useTranslation("web-cloud/wordpress/general");
  return <div className="general-tab"><h2>{t("title", "WordPress - Général")}</h2></div>;
}
export default GeneralTab;
