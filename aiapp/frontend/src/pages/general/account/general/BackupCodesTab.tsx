// GENERAL / ACCOUNT / SECURITY / AUTH / BACKUP CODES - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getBackupCodes, regenerateBackupCodes, BackupCodes } from "./BackupCodesTab.service";
import "./BackupCodesTab.css";

export function BackupCodesTab() {
  const { t } = useTranslation("general/account");
  const [codes, setCodes] = useState<BackupCodes | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCodes, setShowCodes] = useState(false);

  useEffect(() => {
    getBackupCodes().then(setCodes).finally(() => setLoading(false));
  }, []);

  const handleRegenerate = async () => {
    const newCodes = await regenerateBackupCodes();
    setCodes(newCodes);
    setShowCodes(true);
  };

  const handleDownload = () => {
    if (!codes) return;
    const text = codes.codes.join("\n");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ovh-backup-codes.txt";
    a.click();
  };

  if (loading) return <div className="backup-codes-tab"><p>Chargement...</p></div>;

  return (
    <div className="backup-codes-tab">
      <h3>{t("backup.title", "Codes de secours")}</h3>
      <p className="codes-info">{t("backup.info", "Ces codes permettent de vous connecter si vous perdez acces a votre 2FA")}</p>
      
      <p className="remaining">{t("backup.remaining", "Codes restants")}: {codes?.remaining || 0}/10</p>

      {showCodes && codes?.codes.length ? (
        <div className="codes-list">
          {codes.codes.map((code, i) => (
            <span key={i} className="code-item">{code}</span>
          ))}
        </div>
      ) : null}

      <button className="btn-primary" onClick={handleRegenerate}>{t("backup.regenerate", "Regenerer")}</button>
      {codes?.codes.length ? (
        <button className="btn-secondary" onClick={handleDownload}>{t("backup.download", "Telecharger")}</button>
      ) : null}
    </div>
  );
}

export default BackupCodesTab;
