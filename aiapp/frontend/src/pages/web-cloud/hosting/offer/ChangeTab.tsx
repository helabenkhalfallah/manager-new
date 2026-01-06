// ============================================================
// CHANGE TAB - Change hosting offer
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { changeService } from "./ChangeTab.service";
import "./ChangeTab.css";

interface Props {
  serviceName: string;
}

export function ChangeTab({ serviceName }: Props) {
  const { t } = useTranslation("web-cloud/hosting/web-cloud.hosting.change");
  const [loading, setLoading] = useState(true);
  const [offers, setOffers] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await changeService.getAvailableOffers(serviceName);
        setOffers(data || []);
      } catch (err) {
        setError(String(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [serviceName]);

  if (loading) return <div className="change-tab"><div className="change-skeleton" /></div>;
  if (error) return <div className="change-tab"><div className="change-error">{error}</div></div>;

  return (
    <div className="change-tab">
      <div className="change-header">
        <h3>{t("title", "Change Offer")}</h3>
        <p>{t("description", "Select a new offer for your hosting")}</p>
      </div>
      <div className="change-offers">
        {offers.length === 0 ? (
          <div className="change-empty">{t("noOffers", "No offers available")}</div>
        ) : (
          offers.map((offer, idx) => (
            <div key={idx} className="change-offer-card">
              <h4>{offer.name || offer}</h4>
              <button className="change-btn">{t("select", "Select")}</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ChangeTab;
