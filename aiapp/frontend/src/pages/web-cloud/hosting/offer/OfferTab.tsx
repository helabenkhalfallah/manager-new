// ============================================================
// OFFER TAB - Current offer details
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { offerService } from "./OfferTab.service";
import "./OfferTab.css";

interface Props {
  serviceName: string;
}

export function OfferTab({ serviceName }: Props) {
  const { t } = useTranslation("web-cloud/hosting/web-cloud.hosting.offer");
  const [loading, setLoading] = useState(true);
  const [offer, setOffer] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await offerService.getOffer(serviceName);
        setOffer(data);
      } catch (err) {
        setError(String(err));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [serviceName]);

  if (loading) return <div className="offer-tab"><div className="offer-skeleton" /></div>;
  if (error) return <div className="offer-tab"><div className="offer-error">{error}</div></div>;

  return (
    <div className="offer-tab">
      <div className="offer-card">
        <h3>{t("title", "Current Offer")}</h3>
        <div className="offer-details">
          <div className="offer-row">
            <span className="offer-label">{t("offer.name", "Offer")}</span>
            <span className="offer-value">{offer?.offer || "-"}</span>
          </div>
          <div className="offer-row">
            <span className="offer-label">{t("offer.state", "State")}</span>
            <span className="offer-value">{offer?.state || "-"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OfferTab;
