import { useState } from "react";

// ============================================================
// Interface pour les tabs simples (pages avec tabs locaux)
// ============================================================
interface SimpleTab {
  id: string;
  label: string;
}

// ============================================================
// Hook useTabs - Version simple pour pages avec tabs locaux
// Usage: const { activeTab, TabButtons } = useTabs(tabs, "general")
// ============================================================
export function useTabs(tabs: SimpleTab[], defaultTab: string) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  // Composant TabButtons inline
  const TabButtons = () => (
    <div className="tabs-buttons">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`tab-button ${activeTab === tab.id ? "active" : ""}`}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );

  return {
    activeTab,
    setActiveTab,
    TabButtons,
  };
}

export default useTabs;
