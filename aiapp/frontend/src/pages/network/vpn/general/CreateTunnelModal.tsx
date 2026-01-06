// ============================================================
// NETWORK / VPN - Modal creation tunnel
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";

interface CreateTunnelModalProps {
  serviceId: string;
  onClose: () => void;
  onCreated: () => void;
}

export function CreateTunnelModal({ serviceId, onClose, onCreated }: CreateTunnelModalProps) {
  const { t } = useTranslation("network/vpn");
  const [name, setName] = useState("");
  const [remoteGateway, setRemoteGateway] = useState("");
  const [localSubnet, setLocalSubnet] = useState("");
  const [remoteSubnet, setRemoteSubnet] = useState("");
  const [psk, setPsk] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: API call POST /vrack/{serviceId}/vpn
    console.log("Create VPN tunnel:", { serviceId, name, remoteGateway, localSubnet, remoteSubnet, psk });
    setLoading(false);
    onCreated();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{t("modals.createTunnel.title", "Créer un tunnel VPN")}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>{t("modals.createTunnel.name", "Nom")}</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>{t("modals.createTunnel.remoteGateway", "Passerelle distante")}</label>
            <input type="text" value={remoteGateway} onChange={(e) => setRemoteGateway(e.target.value)} placeholder="IP publique" required />
          </div>
          <div className="form-group">
            <label>{t("modals.createTunnel.localSubnet", "Subnet local")}</label>
            <input type="text" value={localSubnet} onChange={(e) => setLocalSubnet(e.target.value)} placeholder="10.0.0.0/24" required />
          </div>
          <div className="form-group">
            <label>{t("modals.createTunnel.remoteSubnet", "Subnet distant")}</label>
            <input type="text" value={remoteSubnet} onChange={(e) => setRemoteSubnet(e.target.value)} placeholder="192.168.0.0/24" required />
          </div>
          <div className="form-group">
            <label>{t("modals.createTunnel.psk", "Pre-Shared Key")}</label>
            <input type="password" value={psk} onChange={(e) => setPsk(e.target.value)} required />
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onClose} disabled={loading}>
              {t("common.cancel", "Annuler")}
            </button>
            <button type="submit" disabled={loading}>
              {loading ? t("common.creating", "Création...") : t("common.create", "Créer")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTunnelModal;
