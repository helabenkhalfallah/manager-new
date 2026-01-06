// GENERAL / ACCOUNT / SECURITY / ACCESS / SSH KEYS - Tab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getSshKeys, addSshKey, deleteSshKey, SshKey } from "./SshKeysTab.service";
import "./SshKeysTab.css";

export function SshKeysTab() {
  const { t } = useTranslation("general/account");
  const [keys, setKeys] = useState<SshKey[]>([]);
  const [loading, setLoading] = useState(true);
  const [newKeyName, setNewKeyName] = useState("");
  const [newKey, setNewKey] = useState("");

  const refresh = () => getSshKeys().then(setKeys);

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, []);

  const handleAdd = async () => {
    if (newKeyName && newKey) {
      await addSshKey(newKeyName, newKey);
      setNewKeyName("");
      setNewKey("");
      refresh();
    }
  };

  const handleDelete = async (keyName: string) => {
    await deleteSshKey(keyName);
    refresh();
  };

  if (loading) return <div className="sshkeys-tab"><p>Chargement...</p></div>;

  return (
    <div className="sshkeys-tab">
      <h3>{t("ssh.title", "Cles SSH")}</h3>
      {keys.length > 0 && (
        <div className="keys-list">
          {keys.map((key) => (
            <div key={key.keyName} className="key-item">
              <div>
                <span className="key-name">{key.keyName}</span>
                <span className="key-fingerprint">{key.key.substring(0, 40)}...</span>
              </div>
              <button className="btn-delete" onClick={() => handleDelete(key.keyName)}>{t("delete", "Supprimer")}</button>
            </div>
          ))}
        </div>
      )}
      <div className="add-form">
        <div className="form-group">
          <label>{t("ssh.name", "Nom de la cle")}</label>
          <input value={newKeyName} onChange={(e) => setNewKeyName(e.target.value)} />
        </div>
        <div className="form-group">
          <label>{t("ssh.key", "Cle publique")}</label>
          <textarea rows={3} value={newKey} onChange={(e) => setNewKey(e.target.value)} placeholder="ssh-rsa AAAA..." />
        </div>
        <button className="btn-primary" onClick={handleAdd}>{t("ssh.add", "Ajouter")}</button>
      </div>
    </div>
  );
}

export default SshKeysTab;
