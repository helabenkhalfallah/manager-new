// GENERAL / ACCOUNT / SECURITY / AUTH / 2FA - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getTwoFaStatus, enableTotp, disableTwoFa, generateTotpSecret, TwoFaStatus } from "./TwoFaTab.service";
import "./TwoFaTab.css";

export function TwoFaTab() {
  const { t } = useTranslation("general/account");
  const [status, setStatus] = useState<TwoFaStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [setup, setSetup] = useState<{ secret: string; qrCode: string } | null>(null);
  const [code, setCode] = useState("");

  useEffect(() => {
    getTwoFaStatus().then(setStatus).finally(() => setLoading(false));
  }, []);

  const handleStartSetup = async () => {
    const data = await generateTotpSecret();
    setSetup(data);
  };

  const handleEnable = async () => {
    if (setup) {
      await enableTotp(setup.secret, code);
      setSetup(null);
      setCode("");
      getTwoFaStatus().then(setStatus);
    }
  };

  const handleDisable = async () => {
    await disableTwoFa();
    getTwoFaStatus().then(setStatus);
  };

  if (loading) return <div className="twofa-tab"><p>Chargement...</p></div>;

  return (
    <div className="twofa-tab">
      <h3>{t("2fa.title", "Double authentification")}</h3>
      <div className="twofa-status">
        <span>{t("2fa.status", "Statut")}:</span>
        <span className={"status-badge " + (status?.enabled ? "enabled" : "disabled")}>
          {status?.enabled ? t("2fa.enabled", "Active") : t("2fa.disabled", "Desactive")}
        </span>
      </div>

      {!status?.enabled && !setup && (
        <button className="btn-primary" onClick={handleStartSetup}>{t("2fa.setup", "Configurer")}</button>
      )}

      {setup && (
        <div className="twofa-setup">
          <p>{t("2fa.scan", "Scannez ce QR code avec votre application")}</p>
          <div className="qr-code"><img src={setup.qrCode} alt="QR Code" /></div>
          <div className="form-group">
            <label>{t("2fa.code", "Code de verification")}</label>
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="000000" />
          </div>
          <button className="btn-primary" onClick={handleEnable}>{t("2fa.enable", "Activer")}</button>
        </div>
      )}

      {status?.enabled && (
        <button className="btn-danger" onClick={handleDisable}>{t("2fa.disable", "Desactiver")}</button>
      )}
    </div>
  );
}

export default TwoFaTab;
