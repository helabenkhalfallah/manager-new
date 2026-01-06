// GENERAL / SUPPORT / GENERAL - CloseTicketModal
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ovhPost } from "@/services/api";

interface CloseTicketModalProps {
  isOpen: boolean;
  ticketId: string;
  ticketSubject: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function CloseTicketModal({ isOpen, ticketId, ticketSubject, onClose, onSuccess }: CloseTicketModalProps) {
  const { t } = useTranslation("general/support/index");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await ovhPost(`/support/tickets/${ticketId}/close`, {
        reason: reason || undefined,
      });
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t("ticket.close.error", "Erreur lors de la fermeture"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{t("ticket.close.title", "Fermer le ticket")}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="modal-error">{error}</div>}

            <p className="modal-text">
              {t("ticket.close.confirm", "Voulez-vous fermer le ticket suivant ?")}
            </p>

            <div className="ticket-info">
              <div className="ticket-info-id">#{ticketId}</div>
              <div className="ticket-info-subject">{ticketSubject}</div>
            </div>

            <div className="form-group">
              <label>{t("ticket.close.reason", "Raison de la fermeture")}</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={t("ticket.close.reasonPlaceholder", "Optionnel - expliquez pourquoi vous fermez ce ticket")}
                rows={3}
              />
            </div>

            <div className="modal-warning">
              <p>{t("ticket.close.warning", "Attention : cette action est irréversible. Vous pourrez rouvrir un nouveau ticket si nécessaire.")}</p>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              {t("common.cancel", "Annuler")}
            </button>
            <button type="submit" className="btn-danger" disabled={loading}>
              {loading ? t("common.closing", "Fermeture...") : t("ticket.close.submit", "Fermer le ticket")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CloseTicketModal;
