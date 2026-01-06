// ============================================================
// EXPORT CSV MODAL - Export invoices to CSV
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import "./BillingModal.css";

interface ExportCsvModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (options: ExportOptions) => void;
  dataCount: number;
}

interface ExportOptions {
  columns: string[];
  separator: ";" | ",";
  includeHeaders: boolean;
}

const AVAILABLE_COLUMNS = [
  { id: "billId", label: "ID" },
  { id: "date", label: "Date" },
  { id: "orderId", label: "Order ID" },
  { id: "priceWithoutTax", label: "Amount excl. tax" },
  { id: "tax", label: "Tax" },
  { id: "priceWithTax", label: "Amount incl. tax" },
  { id: "pdfUrl", label: "PDF URL" },
];

export function ExportCsvModal({ isOpen, onClose, onExport, dataCount }: ExportCsvModalProps) {
  const { t } = useTranslation("general/billing/invoices");
  const [selectedColumns, setSelectedColumns] = useState<string[]>(
    AVAILABLE_COLUMNS.map(c => c.id)
  );
  const [separator, setSeparator] = useState<";" | ",">(";");
  const [includeHeaders, setIncludeHeaders] = useState(true);

  if (!isOpen) return null;

  const toggleColumn = (columnId: string) => {
    setSelectedColumns(prev =>
      prev.includes(columnId)
        ? prev.filter(c => c !== columnId)
        : [...prev, columnId]
    );
  };

  const handleExport = () => {
    onExport({
      columns: selectedColumns,
      separator,
      includeHeaders,
    });
    onClose();
  };

  return (
    <div className="billing-modal-overlay" onClick={onClose}>
      <div className="billing-modal" onClick={(e) => e.stopPropagation()}>
        <div className="billing-modal-header">
          <h2 className="billing-modal-title">{t("modal.export.title", "Export to CSV")}</h2>
          <button className="billing-modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div className="billing-modal-body">
          <p className="billing-modal-description">
            {t("modal.export.description", "Configure your CSV export. {{count}} invoices will be exported.", { count: dataCount })}
          </p>

          <div className="billing-modal-form">
            {/* Columns selection */}
            <div className="billing-modal-field">
              <label className="billing-modal-label">{t("modal.export.columns", "Columns to export")}</label>
              <div className="billing-modal-checkbox-group">
                {AVAILABLE_COLUMNS.map(col => (
                  <label key={col.id} className="billing-modal-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedColumns.includes(col.id)}
                      onChange={() => toggleColumn(col.id)}
                    />
                    <span>{t(`modal.export.column.${col.id}`, col.label)}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Separator */}
            <div className="billing-modal-field">
              <label className="billing-modal-label">{t("modal.export.separator", "Separator")}</label>
              <div className="billing-modal-radio-group">
                <label className="billing-modal-radio">
                  <input
                    type="radio"
                    name="separator"
                    value=";"
                    checked={separator === ";"}
                    onChange={() => setSeparator(";")}
                  />
                  <span>{t("modal.export.semicolon", "Semicolon (;)")}</span>
                </label>
                <label className="billing-modal-radio">
                  <input
                    type="radio"
                    name="separator"
                    value=","
                    checked={separator === ","}
                    onChange={() => setComma(",")}
                  />
                  <span>{t("modal.export.comma", "Comma (,)")}</span>
                </label>
              </div>
            </div>

            {/* Include headers */}
            <label className="billing-modal-checkbox">
              <input
                type="checkbox"
                checked={includeHeaders}
                onChange={(e) => setIncludeHeaders(e.target.checked)}
              />
              <span>{t("modal.export.includeHeaders", "Include column headers")}</span>
            </label>
          </div>
        </div>

        <div className="billing-modal-footer">
          <button className="billing-modal-btn billing-modal-btn-secondary" onClick={onClose}>
            {t("actions.cancel", "Cancel")}
          </button>
          <button
            className="billing-modal-btn billing-modal-btn-primary"
            onClick={handleExport}
            disabled={selectedColumns.length === 0}
          >
            {t("actions.export", "Export CSV")}
          </button>
        </div>
      </div>
    </div>
  );
}
