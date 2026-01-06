// PUBLIC-CLOUD / PROJET / FACTURATION - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getCurrentUsage, getBillingForecast, BillingUsage, BillingForecast } from "./InvoicingTab.service";
import "./InvoicingTab.css";

interface Props {
  projectId: string;
}

export function InvoicingTab({ projectId }: Props) {
  const { t } = useTranslation("public-cloud/project");
  const [usage, setUsage] = useState<BillingUsage | null>(null);
  const [forecast, setForecast] = useState<BillingForecast | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getCurrentUsage(projectId), getBillingForecast(projectId)])
      .then(([u, f]) => { setUsage(u); setForecast(f); })
      .finally(() => setLoading(false));
  }, [projectId]);

  if (loading) return <div className="invoicing-tab"><p>Chargement...</p></div>;

  return (
    <div className="invoicing-tab">
      <h3>{t("billing.title", "Invoicing")}</h3>
      <div className="billing-summary">
        <div className="billing-card">
          <h4>{t("billing.currentUsage", "Consommation actuelle")}</h4>
          <div className="billing-amount">{(usage?.totalPrice ?? 0).toFixed(2)}€</div>
          {usage && (
            <div className="billing-period">
              Du {usage.period.from} au {usage.period.to}
            </div>
          )}
        </div>
        <div className="billing-card">
          <h4>{t("billing.forecast", "Prévision fin de mois")}</h4>
          <div className="billing-amount">{(forecast?.estimatedTotal ?? 0).toFixed(2)}€</div>
          {forecast && forecast.byCategory.length > 0 && (
            <div className="forecast-bar">
              {forecast.byCategory.slice(0, 3).map((cat) => (
                <div key={cat.category} className="forecast-item">
                  <span>{cat.category}</span>
                  <strong>{(cat.amount ?? 0).toFixed(2)}€</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      {usage && usage.details.length > 0 && (
        <div className="billing-details">
          <h4>{t("billing.details", "Détail de la consommation")}</h4>
          <table className="details-table">
            <thead>
              <tr>
                <th>{t("billing.type", "Type")}</th>
                <th>{t("billing.region", "Région")}</th>
                <th>{t("billing.quantity", "Quantité")}</th>
                <th className="price">{t("billing.price", "Prix")}</th>
              </tr>
            </thead>
            <tbody>
              {usage.details.map((d, i) => (
                <tr key={i}>
                  <td>{d.type}</td>
                  <td>{d.region}</td>
                  <td>{d.quantity} {d.unit}</td>
                  <td className="price">{(d.price ?? 0).toFixed(2)}€</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default InvoicingTab;
