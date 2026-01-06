// GENERAL / ACCOUNT / PROFILE / IDENTITY / ADDRESS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getAddress, updateAddress, Address } from "./AddressTab.service";
import "./AddressTab.css";

export function AddressTab() {
  const { t } = useTranslation("general/account");
  const [address, setAddress] = useState<Address | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAddress().then(setAddress).finally(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (address) await updateAddress(address);
  };

  if (loading) return <div className="address-tab"><p>Chargement...</p></div>;

  return (
    <div className="address-tab">
      <h3>{t("address.title", "Adresse")}</h3>
      <form className="address-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>{t("address.street", "Adresse")}</label>
          <input value={address?.address || ""} onChange={(e) => setAddress({ ...address!, address: e.target.value })} />
        </div>
        <div className="form-group">
          <label>{t("address.city", "Ville")}</label>
          <input value={address?.city || ""} onChange={(e) => setAddress({ ...address!, city: e.target.value })} />
        </div>
        <div className="form-group">
          <label>{t("address.zip", "Code postal")}</label>
          <input value={address?.zip || ""} onChange={(e) => setAddress({ ...address!, zip: e.target.value })} />
        </div>
        <div className="form-group">
          <label>{t("address.country", "Pays")}</label>
          <input value={address?.country || ""} onChange={(e) => setAddress({ ...address!, country: e.target.value })} />
        </div>
        <div className="form-group">
          <label>{t("address.phone", "Telephone")}</label>
          <input value={address?.phone || ""} onChange={(e) => setAddress({ ...address!, phone: e.target.value })} />
        </div>
        <button type="submit" className="btn-primary">{t("save", "Enregistrer")}</button>
      </form>
    </div>
  );
}

export default AddressTab;
