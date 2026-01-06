// GENERAL / ACCOUNT / SECURITY / ACCESS / IP RESTRICTIONS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getIpRestrictions, addIpRestriction, deleteIpRestriction, IpRestriction } from "./IpRestrictionsTab.service";
import "./IpRestrictionsTab.css";

export function IpRestrictionsTab() {
  const { t } = useTranslation("general/account");
  const [restrictions, setRestrictions] = useState<IpRestriction[]>([]);
  const [loading, setLoading] = useState(true);
  const [newIp, setNewIp] = useState("");
  const [newRule, setNewRule] = useState<"accept" | "deny">("accept");

  const refresh = () => getIpRestrictions().then(setRestrictions);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, []);

  const handleAdd = async () => {
    if (newIp) {
      await addIpRestriction(newIp, newRule);
      setNewIp("");
      refresh();
    }
  };

  const handleDelete = async (id: string) => {
    await deleteIpRestriction(id);
    refresh();
  };

  if (loading) return <div className="ip-restrictions-tab"><p>Chargement...</p></div>;

  return (
    <div className="ip-restrictions-tab">
      <h3>{t("ip.title", "Restrictions IP")}</h3>
      <p>{t("ip.desc", "Limitez l'acces a votre compte depuis certaines adresses IP")}</p>
      
      {restrictions.length > 0 && (
        <div className="restrictions-list">
          {restrictions.map((r) => (
            <div key={r.id} className="restriction-item">
              <span className="restriction-ip">{r.ip}</span>
              <span className={"rule-badge " + r.rule}>{r.rule}</span>
              <button className="btn-delete" onClick={() => handleDelete(r.id)}>{t("delete", "Supprimer")}</button>
            </div>
          ))}
        </div>
      )}

      <div className="add-form">
        <div className="form-group">
          <label>{t("ip.address", "Adresse IP ou CIDR")}</label>
          <input value={newIp} onChange={(e) => setNewIp(e.target.value)} placeholder="192.168.1.0/24" />
        </div>
        <div className="form-group">
          <label>{t("ip.rule", "Regle")}</label>
          <select value={newRule} onChange={(e) => setNewRule(e.target.value as "accept" | "deny")}>
            <option value="accept">{t("ip.accept", "Autoriser")}</option>
            <option value="deny">{t("ip.deny", "Bloquer")}</option>
          </select>
        </div>
        <button className="btn-primary" onClick={handleAdd}>{t("ip.add", "Ajouter")}</button>
      </div>
    </div>
  );
}

export default IpRestrictionsTab;
