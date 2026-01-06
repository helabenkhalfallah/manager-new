// ============================================================
// INVOICES TAB - Composant ISOLÉ (DÉFACTORISÉ)
// ============================================================

import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import * as invoicesService from "./InvoicesTab.service";
import { FileTextIcon, FileIcon } from "./InvoicesTab.icons";
import type { TabProps } from "../../billing.types";
import "./InvoicesTab.css";

// ============ TYPES ============

interface PeriodState {
  year: number;
  startMonth: number;
  endMonth: number;
  anchorYear: number | null;
  anchorStartMonth: number | null;
  anchorEndMonth: number | null;
}

// ============ HOOK ============

function usePeriodNavigation() {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const [period, setPeriod] = useState<PeriodState>({
    year: currentYear,
    startMonth: currentMonth,
    endMonth: currentMonth,
    anchorYear: null,
    anchorStartMonth: null,
    anchorEndMonth: null,
  });

  const monthCount = period.endMonth - period.startMonth + 1;
  const windowSize = invoicesService.getWindowSizeFromRange(monthCount);

  const canGoPrevious = period.year > invoicesService.MIN_YEAR || period.startMonth > 0;
  const canGoNext = (() => {
    if (period.year < currentYear) return true;
    if (period.year === currentYear) {
      const blocks = invoicesService.getBlocks(windowSize);
      const isAligned = blocks.some(([s, e]) => s === period.startMonth && e === period.endMonth);

      if (isAligned) {
        const idx = blocks.findIndex(([s]) => s === period.startMonth);
        if (idx >= 0 && idx < blocks.length - 1) return blocks[idx + 1][1] <= currentMonth;
      } else {
        // DESALIGNE: check if there's a block with B.end > endMonth
        const candidates = blocks.filter(([, e]) => e > period.endMonth);
        if (candidates.length > 0) return candidates[0][1] <= currentMonth;
      }
    }
    return false;
  })();

  const showReset = period.anchorYear !== null &&
    (period.year !== period.anchorYear || period.startMonth !== period.anchorStartMonth || period.endMonth !== period.anchorEndMonth);

  const goToPrevious = useCallback(() => {
    if (!canGoPrevious) return;
    setPeriod((p) => {
      const blocks = invoicesService.getBlocks(windowSize);
      const isAligned = blocks.some(([s, e]) => s === p.startMonth && e === p.endMonth);

      if (isAligned) {
        const idx = blocks.findIndex(([s]) => s === p.startMonth);
        if (idx > 0) {
          const [s, e] = blocks[idx - 1];
          return { ...p, startMonth: s, endMonth: e };
        } else {
          const [s, e] = blocks[blocks.length - 1];
          return { ...p, year: p.year - 1, startMonth: s, endMonth: e };
        }
      } else {
        // DESALIGNE: snap vers bloc strictement avant (B.start < startMonth)
        const candidates = blocks.filter(([s]) => s < p.startMonth);
        if (candidates.length > 0) {
          const [s, e] = candidates[candidates.length - 1];
          return { ...p, startMonth: s, endMonth: e };
        } else {
          const [s, e] = blocks[blocks.length - 1];
          return { ...p, year: p.year - 1, startMonth: s, endMonth: e };
        }
      }
    });
  }, [canGoPrevious, windowSize]);

  const goToNext = useCallback(() => {
    if (!canGoNext) return;
    setPeriod((p) => {
      const blocks = invoicesService.getBlocks(windowSize);
      const isAligned = blocks.some(([s, e]) => s === p.startMonth && e === p.endMonth);

      if (isAligned) {
        const idx = blocks.findIndex(([s]) => s === p.startMonth);
        if (idx < blocks.length - 1) {
          const [s, e] = blocks[idx + 1];
          return { ...p, startMonth: s, endMonth: e };
        } else {
          const [s, e] = blocks[0];
          return { ...p, year: p.year + 1, startMonth: s, endMonth: e };
        }
      } else {
        // DESALIGNE: snap vers bloc strictement apres (B.end > endMonth)
        const candidates = blocks.filter(([, e]) => e > p.endMonth);
        if (candidates.length > 0) {
          const [s, e] = candidates[0];
          return { ...p, startMonth: s, endMonth: e };
        } else {
          const [s, e] = blocks[0];
          return { ...p, year: p.year + 1, startMonth: s, endMonth: e };
        }
      }
    });
  }, [canGoNext, windowSize]);

  const resetToAnchor = useCallback(() => {
    setPeriod((p) => {
      if (p.anchorYear === null) return p;
      return { ...p, year: p.anchorYear, startMonth: p.anchorStartMonth!, endMonth: p.anchorEndMonth! };
    });
  }, []);

  const setAnchor = useCallback(() => {
    setPeriod((p) => ({ ...p, anchorYear: p.year, anchorStartMonth: p.startMonth, anchorEndMonth: p.endMonth }));
  }, []);

  const handleStartMonthChange = useCallback((v: number) => {
    setPeriod((p) => ({ ...p, startMonth: v }));
  }, []);

  const handleEndMonthChange = useCallback((v: number) => {
    setPeriod((p) => ({ ...p, endMonth: v }));
  }, []);

  const getDateRangeISO = useCallback(() => {
    return invoicesService.getDateRange(period.year, period.startMonth, period.endMonth);
  }, [period.year, period.startMonth, period.endMonth]);

  return {
    year: period.year,
    startMonth: period.startMonth,
    endMonth: period.endMonth,
    canGoPrevious,
    canGoNext,
    showReset,
    goToPrevious,
    goToNext,
    resetToAnchor,
    setAnchor,
    handleStartMonthChange,
    handleEndMonthChange,
    getDateRangeISO,
  };
}

// ============ COMPOSANT SKELETON ============

function SkeletonCell({ width = 80 }: { width?: number }) {
  return <span className="billing-invoices-skeleton" style={{ width: `${width}px` }} />;
}

// ============ COMPOSANT ============

export function InvoicesTab({ credentials }: TabProps) {
  const { t } = useTranslation("general/billing/invoices");
  const { t: tCommon } = useTranslation("common");

  // State granulaire pour chargement progressif
  const [billIds, setBillIds] = useState<string[]>([]);
  const [billDetails, setBillDetails] = useState<Map<string, invoicesService.Bill>>(new Map());
  const [loadingPhase, setLoadingPhase] = useState<'idle' | 'ids' | 'details'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const nav = usePeriodNavigation();
  const MONTHS_SHORT = t("months.short", { returnObjects: true }) as string[];

  // Pagination
  const PAGE_SIZE = 20;
  const totalCount = billIds.length;
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);
  const pageStart = currentPage * PAGE_SIZE;
  const pageEnd = Math.min(pageStart + PAGE_SIZE, totalCount);
  const currentPageIds = billIds.slice(pageStart, pageEnd);
  const loadedCount = currentPageIds.filter(id => billDetails.has(id)).length;

  // Charger les IDs pour la période
  const loadBillIds = useCallback(async () => {
    setBillIds([]);
    setBillDetails(new Map());
    setCurrentPage(0);
    setError(null);
    setLoadingPhase('ids');

    try {
      const range = nav.getDateRangeISO();
      const ids = await invoicesService.getBillIds({ "date.from": range.from, "date.to": range.to });
      setBillIds(ids);
      nav.setAnchor();
      setLoadingPhase('idle');
    } catch (err) {
      setError(err instanceof Error ? err.message : t("errors.loadError"));
      setLoadingPhase('idle');
    }
  }, [nav.getDateRangeISO, nav.setAnchor, t]);

  // Charger les détails de la page courante
  const loadPageDetails = useCallback(async (pageIds: string[]) => {
    if (pageIds.length === 0) return;

    // Ne charger que les IDs pas encore chargés
    const idsToLoad = pageIds.filter(id => !billDetails.has(id));
    if (idsToLoad.length === 0) return;

    setLoadingPhase('details');

    await Promise.all(
      idsToLoad.map(async (id) => {
        try {
          const bill = await invoicesService.getBill(id);
          setBillDetails(prev => {
            const next = new Map(prev);
            next.set(bill.billId, bill);
            return next;
          });
        } catch {
          // Ignorer les erreurs individuelles
        }
      })
    );

    setLoadingPhase('idle');
  }, [billDetails]);

  // Charger les IDs quand la période change
  useEffect(() => {
    loadBillIds();
  }, [nav.year, nav.startMonth, nav.endMonth]);

  // Charger les détails quand la page ou les IDs changent
  useEffect(() => {
    if (billIds.length > 0 && loadingPhase === 'idle') {
      loadPageDetails(currentPageIds);
    }
  }, [currentPage, billIds]);

  // Navigation pagination
  const goToPrevPage = () => setCurrentPage(p => Math.max(0, p - 1));
  const goToNextPage = () => setCurrentPage(p => Math.min(totalPages - 1, p + 1));

  // Export CSV (uniquement avec les détails chargés)
  const exportCSV = () => {
    const bills = Array.from(billDetails.values());
    const headers = ["ID", "Date", "Montant HT", "TVA", "Montant TTC"];
    const rows = bills.map((b) => [
      b.billId,
      invoicesService.formatDate(b.date),
      b.priceWithoutTax.text,
      b.tax.text,
      b.priceWithTax.text,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(";")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invoices_${nav.year}_${nav.startMonth + 1}-${nav.endMonth + 1}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportPDF = () => {
    billDetails.forEach((b) => {
      if (b.pdfUrl) window.open(b.pdfUrl, "_blank");
    });
  };

  // Indicateur de progression pour l'affichage
  const isLoading = loadingPhase !== 'idle';
  const showProgress = loadingPhase === 'details' && totalCount > 0;

  return (
    <div className="billing-invoices-tab-panel">
      {/* TOOLBAR - TOUJOURS VISIBLE */}
      <div className="billing-invoices-toolbar">
        <div className="billing-invoices-toolbar-left">
          <span className="billing-invoices-year-label">{nav.year}</span>
          <button className="billing-invoices-btn invoices-nav-btn" onClick={nav.goToPrevious} disabled={!nav.canGoPrevious || isLoading} title={t("nav.previous")}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <select className="billing-invoices-period-select" value={nav.startMonth} onChange={(e) => nav.handleStartMonthChange(Number(e.target.value))} disabled={isLoading}>
            {MONTHS_SHORT.map((m, i) => <option key={`start-${i}`} value={i}>{m}</option>)}
          </select>
          <span className="billing-invoices-date-separator">→</span>
          <select className="billing-invoices-period-select" value={nav.endMonth} onChange={(e) => nav.handleEndMonthChange(Number(e.target.value))} disabled={isLoading}>
            {MONTHS_SHORT.map((m, i) => <option key={`end-${i}`} value={i}>{m}</option>)}
          </select>
          <button className="billing-invoices-btn invoices-nav-btn" onClick={nav.goToNext} disabled={!nav.canGoNext || isLoading} title={t("nav.next")}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
          {nav.showReset && (
            <button className="billing-invoices-btn invoices-reset-btn" onClick={nav.resetToAnchor} disabled={isLoading} title={t("nav.reset")}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            </button>
          )}
        </div>
        {/* PAGINATION (au centre) */}
        {totalPages > 1 && (
          <div className="billing-invoices-pagination">
            <button
              className="billing-invoices-btn invoices-btn-sm invoices-btn-secondary"
              onClick={goToPrevPage}
              disabled={currentPage === 0 || loadingPhase !== 'idle'}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
              {t("pagination.previous")}
            </button>
            <span className="billing-invoices-pagination-info">
              {t("pagination.page")} <strong>{currentPage + 1}</strong> / {totalPages}
            </span>
            <button
              className="billing-invoices-btn invoices-btn-sm invoices-btn-secondary"
              onClick={goToNextPage}
              disabled={currentPage >= totalPages - 1 || loadingPhase !== 'idle'}
            >
              {t("pagination.next")}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        )}

        <div className="billing-invoices-toolbar-right">
          {loadedCount > 0 && (
            <>
              <button className="billing-invoices-btn invoices-btn-sm invoices-btn-secondary" onClick={exportCSV} title={t("export.csv")} disabled={loadingPhase === 'details'}>
                <FileTextIcon /> CSV
              </button>
              <button className="billing-invoices-btn invoices-btn-sm invoices-btn-secondary" onClick={exportPDF} title={t("export.pdf")} disabled={loadingPhase === 'details'}>
                <FileIcon /> PDF
              </button>
            </>
          )}
          <span className="billing-invoices-result-count">
            {showProgress ? `${loadedCount}/${totalCount}` : t("count", { count: totalCount })}
          </span>
        </div>
      </div>

      {/* ERREUR */}
      {error && (
        <div className="billing-invoices-error-banner">
          {error}
          <button onClick={loadBillIds} className="billing-invoices-btn invoices-btn-sm invoices-btn-secondary" style={{ marginLeft: "1rem" }}>
            {tCommon("actions.retry")}
          </button>
        </div>
      )}

      {/* TABLE - TOUJOURS VISIBLE AVEC HEADER */}
      <div className="billing-invoices-table-container">
        <table className="billing-invoices-data-table">
          <thead>
            <tr>
              <th>{t("columns.id")}</th>
              <th>{t("columns.date")}</th>
              <th>{t("columns.amountHT")}</th>
              <th>{t("columns.tax")}</th>
              <th>{t("columns.amountTTC")}</th>
              <th>{t("columns.actions")}</th>
            </tr>
          </thead>
          <tbody>
            {/* Phase 1: Chargement des IDs - skeleton rows */}
            {loadingPhase === 'ids' && (
              <>
                {[1, 2, 3, 4, 5].map((i) => (
                  <tr key={`skeleton-${i}`} className="billing-invoices-skeleton-row">
                    <td><SkeletonCell width={120} /></td>
                    <td><SkeletonCell width={90} /></td>
                    <td><SkeletonCell width={70} /></td>
                    <td><SkeletonCell width={50} /></td>
                    <td><SkeletonCell width={80} /></td>
                    <td><SkeletonCell width={40} /></td>
                  </tr>
                ))}
              </>
            )}

            {/* Phase 2+: Affichage progressif des factures */}
            {loadingPhase !== 'ids' && billIds.length === 0 && !error && (
              <tr>
                <td colSpan={6} className="billing-invoices-empty-cell">
                  <div className="billing-invoices-empty-state-inline">
                    <FileTextIcon />
                    <span>{t("empty.title")}</span>
                  </div>
                </td>
              </tr>
            )}

            {loadingPhase !== 'ids' && currentPageIds.map((billId) => {
              const detail = billDetails.get(billId);
              return (
                <tr key={billId} className={detail ? '' : 'billing-invoices-loading-row'}>
                  <td className="billing-invoices-bill-id">{billId}</td>
                  <td>{detail ? invoicesService.formatDate(detail.date) : <span className="billing-invoices-empty-cell-value">-</span>}</td>
                  <td>{detail ? detail.priceWithoutTax.text : <span className="billing-invoices-empty-cell-value">-</span>}</td>
                  <td>{detail ? detail.tax.text : <span className="billing-invoices-empty-cell-value">-</span>}</td>
                  <td className="billing-invoices-amount-ttc">{detail ? detail.priceWithTax.text : <span className="billing-invoices-empty-cell-value">-</span>}</td>
                  <td className="billing-invoices-actions-cell">
                    {detail?.pdfUrl ? (
                      <a href={detail.pdfUrl} target="_blank" rel="noopener noreferrer" className="billing-invoices-btn invoices-btn-outline invoices-btn-sm">
                        PDF
                      </a>
                    ) : (
                      <span className="billing-invoices-empty-cell-value">-</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
}
