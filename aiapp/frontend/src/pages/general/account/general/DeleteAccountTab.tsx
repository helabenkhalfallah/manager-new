// GENERAL / ACCOUNT / PROFILE / EXPERT - DeleteAccountTab
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  getDeletionStatus,
  getDeletionRequest,
  requestAccountDeletion,
  cancelDeletionRequest,
  AccountDeletionStatus,
  DeletionRequest,
} from "./DeleteAccountTab.service";
import "./DeleteAccountTab.css";

export function DeleteAccountTab() {
  const { t } = useTranslation("general/account");
  const [status, setStatus] = useState<AccountDeletionStatus | null>(null);
  const [request, setRequest] = useState<DeletionRequest | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    const [s, r] = await Promise.all([getDeletionStatus(), getDeletionRequest()]);
    setStatus(s);
    setRequest(r);
  };

  useEffect(() => {
    refresh().finally(() => setLoading(false));
  }, []);

  const handleDelete = async () => {
    if (confirm(t("account.delete.confirmRequest", "Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible."))) {
      await requestAccountDeletion();
      refresh();
    }
  };

  const handleCancel = async () => {
    await cancelDeletionRequest();
    refresh();
  };

  if (loading) return <div className="delete-account-tab"><p>Chargement...</p></div>;
  if (!status) return <div className="delete-account-tab"><p>Erreur de chargement</p></div>;

  const hasBlockers = status.blockers.length > 0 || status.pendingServices.length > 0 ||
                      status.pendingOrders.length > 0 || status.pendingInvoices.length > 0;

  return (
    <div className="delete-account-tab">
      <h3>{t("account.delete.title", "Supprimer le compte")}</h3>

      <div className="delete-warning">
        <p>{t("account.delete.warning", "Attention : la suppression du compte est définitive et irréversible. Toutes vos données seront supprimées.")}</p>
      </div>

      {request && request.status !== "cancelled" ? (
        <div className="deletion-request">
          <p>{t("account.delete.requestPending", "Une demande de suppression est en cours.")}</p>
          <p className="scheduled">{t("account.delete.scheduledFor", "Suppression prévue le")} {request.scheduledDate}</p>
          <button className="btn-cancel-deletion" onClick={handleCancel}>
            {t("account.delete.cancelRequest", "Annuler la demande")}
          </button>
        </div>
      ) : (
        <>
          {status.blockers.length > 0 && (
            <div className="deletion-blockers">
              <h4>{t("account.delete.blockers", "Blocages")}</h4>
              <ul>
                {status.blockers.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          )}

          {(status.pendingServices.length > 0 || status.pendingOrders.length > 0 || status.pendingInvoices.length > 0) && (
            <div className="pending-items">
              <h4>{t("account.delete.pendingItems", "Éléments à régler avant suppression")}</h4>
              {status.pendingServices.length > 0 && (
                <>
                  <p>{t("account.delete.pendingServices", "Services actifs :")}</p>
                  <ul>{status.pendingServices.map((s, i) => <li key={i}>{s}</li>)}</ul>
                </>
              )}
              {status.pendingOrders.length > 0 && (
                <>
                  <p>{t("account.delete.pendingOrders", "Commandes en cours :")}</p>
                  <ul>{status.pendingOrders.map((o, i) => <li key={i}>{o}</li>)}</ul>
                </>
              )}
              {status.pendingInvoices.length > 0 && (
                <>
                  <p>{t("account.delete.pendingInvoices", "Factures impayées :")}</p>
                  <ul>{status.pendingInvoices.map((inv, i) => <li key={i}>{inv}</li>)}</ul>
                </>
              )}
            </div>
          )}

          <button className="btn-delete" disabled={hasBlockers} onClick={handleDelete}>
            {t("account.delete.requestDeletion", "Demander la suppression du compte")}
          </button>
        </>
      )}
    </div>
  );
}

export default DeleteAccountTab;
