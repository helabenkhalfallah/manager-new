// IAM / KEYS / KMS - GeneralTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getOkmsServices, getServiceKeys, OkmsService, ServiceKey } from "./GeneralTab.service";
import "./GeneralTab.css";

interface Props {
  keyId?: string;
}

export function GeneralTab({ keyId }: Props) {
  const { t } = useTranslation("iam/keys");
  const [services, setServices] = useState<OkmsService[]>([]);
  const [keys, setKeys] = useState<ServiceKey[]>([]);
  const [selectedService, setSelectedService] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  useEffect(() => {
    if (selectedService) {
      loadKeys(selectedService);
    }
  }, [selectedService]);

  const loadServices = async () => {
    setLoading(true);
    const data = await getOkmsServices();
    setServices(data);
    if (data.length > 0) {
      setSelectedService(data[0].id);
    }
    setLoading(false);
  };

  const loadKeys = async (serviceId: string) => {
    const data = await getServiceKeys(serviceId);
    setKeys(data);
  };

  const getStateClass = (state: string) => {
    const classes: Record<string, string> = { active: "state-active", deactivated: "state-warning", compromised: "state-error", destroyed: "state-error" };
    return classes[state] || "";
  };

  return (
    <div className="kms-general-tab">
      <div className="service-selector">
        <label>{t("kms.selectService", "Service OKMS")}</label>
        <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
          {services.map((svc) => (
            <option key={svc.id} value={svc.id}>{svc.iam?.displayName || svc.id}</option>
          ))}
        </select>
        <button className="btn-create">{t("kms.createKey", "Créer une clé")}</button>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : keys.length === 0 ? (
        <div className="empty-state">
          <p>{t("kms.noKeys", "Aucune clé de chiffrement")}</p>
        </div>
      ) : (
        <table className="keys-table">
          <thead>
            <tr>
              <th>{t("kms.keyName", "Nom")}</th>
              <th>{t("kms.keyType", "Type")}</th>
              <th>{t("kms.keySize", "Taille")}</th>
              <th>{t("kms.keyState", "État")}</th>
              <th>{t("kms.keyCreated", "Créée le")}</th>
              <th>{t("kms.keyActions", "Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {keys.map((key) => (
              <tr key={key.id}>
                <td className="key-name">{key.name}</td>
                <td><span className="key-type">{key.type}</span></td>
                <td>{key.size} bits</td>
                <td><span className={`state-badge ${getStateClass(key.state)}`}>{key.state}</span></td>
                <td className="date">{new Date(key.createdAt).toLocaleDateString()}</td>
                <td className="actions">
                  <button className="btn-sm">{t("common.view", "Voir")}</button>
                  <button className="btn-sm">{t("kms.rotate", "Rotation")}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default GeneralTab;
