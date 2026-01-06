// IAM / OBSERVABILITY / LOGS - GeneralTab (Logs Data Platform)
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getLogsServices, getLogsStreams, LogsService, LogStream } from "./LogsGeneralTab.service";
import "./LogsGeneralTab.css";

interface Props {
  serviceId?: string;
}

export function GeneralTab({ serviceId }: Props) {
  const { t } = useTranslation("iam/observability");
  const [services, setServices] = useState<LogsService[]>([]);
  const [streams, setStreams] = useState<LogStream[]>([]);
  const [selectedService, setSelectedService] = useState<string>(serviceId || "");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  useEffect(() => {
    if (selectedService) {
      loadStreams(selectedService);
    }
  }, [selectedService]);

  const loadServices = async () => {
    setLoading(true);
    const data = await getLogsServices();
    setServices(data);
    if (data.length > 0 && !selectedService) {
      setSelectedService(data[0].serviceName);
    }
    setLoading(false);
  };

  const loadStreams = async (svcId: string) => {
    const data = await getLogsStreams(svcId);
    setStreams(data);
  };

  const currentService = services.find(s => s.serviceName === selectedService);

  return (
    <div className="logs-general-tab">
      <div className="logs-service-selector">
        <label>{t("logs.selectService", "Service LDP")}</label>
        <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)}>
          {services.map((svc) => (
            <option key={svc.serviceName} value={svc.serviceName}>{svc.displayName || svc.serviceName}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="loading-state">{t("common.loading", "Chargement...")}</div>
      ) : currentService ? (
        <>
          <div className="service-info">
            <div className="info-card">
              <span className="info-label">{t("logs.serviceName", "Service")}</span>
              <span className="info-value">{currentService.displayName || currentService.serviceName}</span>
            </div>
            <div className="info-card">
              <span className="info-label">{t("logs.plan", "Plan")}</span>
              <span className="info-value">{currentService.plan}</span>
            </div>
            <div className="info-card">
              <span className="info-label">{t("logs.state", "État")}</span>
              <span className={`state-badge ${currentService.state.toLowerCase()}`}>{currentService.state}</span>
            </div>
            <div className="info-card">
              <span className="info-label">{t("logs.createdAt", "Créé le")}</span>
              <span className="info-value">{new Date(currentService.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="streams-section">
            <h4>{t("logs.streams", "Flux de données")} ({streams.length})</h4>
            {streams.length === 0 ? (
              <div className="empty-state">{t("logs.noStreams", "Aucun flux configuré")}</div>
            ) : (
              <table className="streams-table">
                <thead>
                  <tr>
                    <th>{t("logs.streamTitle", "Nom")}</th>
                    <th>{t("logs.retention", "Rétention")}</th>
                    <th>{t("logs.indexing", "Indexation")}</th>
                  </tr>
                </thead>
                <tbody>
                  {streams.map((stream) => (
                    <tr key={stream.streamId}>
                      <td>
                        <div className="stream-name">{stream.title}</div>
                        <div className="stream-desc">{stream.description}</div>
                      </td>
                      <td>{stream.retentionDays} jours</td>
                      <td><span className={`badge ${stream.indexingEnabled ? "enabled" : "disabled"}`}>{stream.indexingEnabled ? "Actif" : "Inactif"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      ) : (
        <div className="empty-state">{t("logs.noService", "Aucun service LDP")}</div>
      )}
    </div>
  );
}

export default GeneralTab;
