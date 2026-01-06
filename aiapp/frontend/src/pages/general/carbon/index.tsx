// ============================================================
// GENERAL / CARBON - Layout
// ============================================================

import { useTranslation } from "react-i18next";
import CarbonDashboard from "./general/CarbonDashboard";
import "./styles.css";

export function CarbonPage() {
  const { t } = useTranslation("general/carbon");

  return (
    <div className="carbon-page">
      <CarbonDashboard />
    </div>
  );
}

export default CarbonPage;
