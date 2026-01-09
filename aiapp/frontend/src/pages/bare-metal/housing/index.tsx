// ############################################################
// #  HOUSING/PAGE - COMPOSANT PAGE STRICTEMENT ISOLÉ        #
// #  CSS LOCAL : ./index.css                                 #
// #  I18N LOCAL : bare-metal/housing/page                    #
// #  SERVICE LOCAL : Intégré dans ce fichier                 #
// #  CLASSES CSS : .housing-page-*                           #
// ############################################################

import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { ovhApi } from "../../../services/api";
import GeneralTab from "./general/GeneralTab";
import TasksTab from "./general/TasksTab";
import type {
  Housing,
  HousingDetails,
  HousingServiceInfos,
  HousingWithDetails,
} from "./housing.types";
import "./index.css";

// ============================================================
// SERVICE LOCAL - Intégré dans la page (pas de fichier séparé)
// ============================================================
const pageService = {
  listHousing: (): Promise<string[]> =>
    ovhApi.get<string[]>("/dedicated/housing"),
  getHousing: (serviceName: string): Promise<HousingDetails> =>
    ovhApi.get<HousingDetails>(`/dedicated/housing/${serviceName}`),
  getServiceInfos: (serviceName: string): Promise<HousingServiceInfos> =>
    ovhApi.get<HousingServiceInfos>(`/dedicated/housing/${serviceName}/serviceInfos`),
};

// ============================================================
// Types LOCAUX à ce composant
// ============================================================
interface Tab {
  id: string;
  labelKey: string;
}

// ============================================================
// Composant Principal
// ============================================================
export default function HousingPage() {
  const { t } = useTranslation("bare-metal/housing/page");
  const { t: tCommon } = useTranslation("common");
  const [housings, setHousings] = useState<HousingWithDetails[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("general");
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const tabs: Tab[] = [
    { id: "general", labelKey: "tabs.general" },
    { id: "tasks", labelKey: "tabs.tasks" },
  ];

  const loadHousings = useCallback(async () => {
    try {
      setLoading(true);
      const names = await pageService.listHousing();
      const list: HousingWithDetails[] = names.map((name) => ({ name, loading: true }));
      setHousings(list);
      if (names.length > 0 && !selected) setSelected(names[0]);

      // Charger les détails par batch de 3
      for (let i = 0; i < names.length; i += 3) {
        const batch = names.slice(i, i + 3);
        await Promise.all(
          batch.map(async (name) => {
            try {
              const [details, serviceInfos] = await Promise.all([
                pageService.getHousing(name),
                pageService.getServiceInfos(name),
              ]);
              setHousings((prev) =>
                prev.map((h) =>
                  h.name === name ? { ...h, details, serviceInfos, loading: false } : h
                )
              );
            } catch (err) {
              setHousings((prev) =>
                prev.map((h) => (h.name === name ? { ...h, loading: false } : h))
              );
            }
          })
        );
      }
    } catch (err) {
      console.error("Erreur chargement housing:", err);
    } finally {
      setLoading(false);
    }
  }, [selected]);

  useEffect(() => {
    loadHousings();
  }, [loadHousings]);

  const selectedHousing = housings.find((h) => h.name === selected);

  const filteredHousings = housings.filter((h) =>
    h.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="housing-page">
      <div className="housing-page-split">
        {/* LEFT PANEL - Sidebar */}
        <div className="housing-page-sidebar">
          {/* Search */}
          <div className="housing-page-search">
            <input
              type="text"
              placeholder={tCommon("search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="housing-page-search-input"
            />
          </div>

          {/* Count */}
          <div className="housing-page-count">
            {filteredHousings.length} {t("title")}
          </div>

          {/* Housing List */}
          <div className="housing-page-list">
            {loading && housings.length === 0 ? (
              <div className="housing-page-loading">{t("loading")}</div>
            ) : filteredHousings.length === 0 ? (
              <div className="housing-page-empty">{tCommon("noResults")}</div>
            ) : (
              filteredHousings.map((housing) => (
                <div
                  key={housing.name}
                  className={`housing-page-item ${selected === housing.name ? "active" : ""}`}
                  onClick={() => setSelected(housing.name)}
                >
                  <div className="housing-page-item-icon">🏢</div>
                  <div className="housing-page-item-content">
                    <div className="housing-page-item-name">{housing.name}</div>
                    {housing.loading ? (
                      <div className="housing-page-item-loading">{t("loading")}</div>
                    ) : housing.details ? (
                      <div className="housing-page-item-meta">
                        {housing.details.datacenter}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT PANEL - Content */}
        <div className="housing-page-main">
          {!selected ? (
            <div className="housing-page-no-selection">
              <p>{t("noService.title")}</p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="housing-page-header">
                <h1>{selectedHousing?.name || selected}</h1>
              </div>

              {/* Tabs Navigation (NAV4) */}
              <div className="housing-page-tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`housing-page-tab ${activeTab === tab.id ? "active" : ""}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {t(tab.labelKey)}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="housing-page-content">
                {activeTab === "general" && (
                  <GeneralTab
                    serviceName={selected}
                    details={selectedHousing?.details}
                    serviceInfos={selectedHousing?.serviceInfos}
                    loading={selectedHousing?.loading || false}
                    onRefresh={loadHousings}
                  />
                )}
                {activeTab === "tasks" && (
                  <TasksTab serviceName={selected} onRefresh={loadHousings} />
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
