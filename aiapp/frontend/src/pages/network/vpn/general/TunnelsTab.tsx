// ============================================================
// NETWORK / VPN / TUNNELS - Tab Tunnels
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getTunnels, Tunnel } from "./TunnelsTab.service";
import "./TunnelsTab.css";

interface TunnelsTabProps {
  serviceId: string;
}

export function TunnelsTab({ serviceId }: TunnelsTabProps) {
  const { t } = useTranslation("network/vpn/tunnels");
  const [tunnels, setTunnels] = useState<Tunnel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTunnels(serviceId)
      .then(setTunnels)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [serviceId]);

  if (loading) {
    return <div className="tunnels-loading">{t("loading", "Chargement...")}</div>;
  }

  const getStatusClass = (status: string) => {
    const map: Record<string, string> = { active: "success", inactive: "warning", error: "error" };
    return map[status] || "default";
  };

  return (
    <div className="tunnels-tab">
      <div className="tunnels-header">
        <h2>{t("title", "Tunnels VPN")}</h2>
        <button className="btn-primary">{t("actions.create", "Créer un tunnel")}</button>
      </div>

      {tunnels.length === 0 ? (
        <div className="tunnels-empty">
          <p>{t("empty", "Aucun tunnel VPN configuré")}</p>
        </div>
      ) : (
        <table className="tunnels-table">
          <thead>
            <tr>
              <th>{t("columns.name", "Nom")}</th>
              <th>{t("columns.status", "Statut")}</th>
              <th>{t("columns.remoteGateway", "Passerelle")}</th>
              <th>{t("columns.subnets", "Subnets")}</th>
              <th>{t("columns.actions", "Actions")}</th>
            </tr>
          </thead>
          <tbody>
            {tunnels.map((tunnel) => (
              <tr key={tunnel.id}>
                <td>{tunnel.name}</td>
                <td>
                  <span className={`badge badge-${getStatusClass(tunnel.status)}`}>
                    {t(`status.${tunnel.status}`, tunnel.status)}
                  </span>
                </td>
                <td><code>{tunnel.remoteGateway}</code></td>
                <td>
                  <code>{tunnel.localSubnet}</code> ↔ <code>{tunnel.remoteSubnet}</code>
                </td>
                <td>
                  <button className="btn-icon">{t("actions.edit", "Modifier")}</button>
                  <button className="btn-icon btn-danger">{t("actions.delete", "Supprimer")}</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TunnelsTab;
