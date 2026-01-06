import { useTranslation } from "react-i18next";
export function ConsoleTab() {
  const { t } = useTranslation("general/api/console");
  return <div className="console-tab"><h2>{t("title", "Console API")}</h2></div>;
}
export default ConsoleTab;
