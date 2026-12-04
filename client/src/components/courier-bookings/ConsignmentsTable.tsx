'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ConsignmentRecord,
  ConsignmentStatus,
  CourierBookingsCopy,
  formatBdt,
} from '@/data/courierBookingsMock';

const STATUS_BADGE: Record<
  ConsignmentStatus,
  { label: string; icon: string; className: string }
> = {
  IN_REVIEW: {
    label: 'In Review',
    icon: 'hourglass_top',
    className: 'bg-[#e5eeff] text-[#3f465c]',
  },
  PICKED_UP: {
    label: 'Picked Up',
    icon: 'inventory_2',
    className: 'bg-[#0059bb]/10 text-[#0059bb]',
  },
  IN_TRANSIT: {
    label: 'In Transit',
    icon: 'local_shipping',
    className: 'bg-[#0059bb]/15 text-[#0059bb]',
  },
  OUT_FOR_DELIVERY: {
    label: 'Out for Delivery',
    icon: 'near_me',
    className: 'bg-[#0070ea]/15 text-[#0070ea]',
  },
  DELIVERED: {
    label: 'Delivered',
    icon: 'verified',
    className: 'bg-[#00d166] text-[#005324]',
  },
  RETURN_RTO: {
    label: 'Return RTO',
    icon: 'assignment_return',
    className: 'bg-[#ffdad6] text-[#93000a]',
  },
};

interface ConsignmentsTableProps {
  t: CourierBookingsCopy;
  rows: ConsignmentRecord[];
  totalDisplayCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  displayTotalPages: number;
  onPageChange: (nextPage: number) => void;
  activeTrackingCode: string;
  onSelectActive: (row: ConsignmentRecord) => void;
  selectedCodes: string[];
  onToggleSelect: (code: string) => void;
  onToggleSelectAllPage: () => void;
  onPrintSingle: (row: ConsignmentRecord) => void;
  onBatchPrint: () => void;
  onSyncWebhooks: () => void;
  syncing: boolean;
  onCopyCode: (code: string) => void;
  onUpdateStatus: (code: string, status: ConsignmentStatus) => void;
  onResetFilters: () => void;
}

export default function ConsignmentsTable({
  t,
  rows,
  totalDisplayCount,
  page,
  pageSize,
  totalPages,
  displayTotalPages,
  onPageChange,
  activeTrackingCode,
  onSelectActive,
  selectedCodes,
  onToggleSelect,
  onToggleSelectAllPage,
  onPrintSingle,
  onBatchPrint,
  onSyncWebhooks,
  syncing,
  onCopyCode,
  onUpdateStatus,
  onResetFilters,
}: ConsignmentsTableProps) {
  const [openMenuCode, setOpenMenuCode] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuCode(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const allOnPageSelected =
    rows.length > 0 && rows.every((r) => selectedCodes.includes(r.trackingCode));

  const startIdx = rows.length === 0 ? 0 : (page - 1) * pageSize + 1;
  const endIdx = (page - 1) * pageSize + rows.length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-[#bbcbb9]/20 overflow-hidden flex flex-col">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#eff4ff] text-[#565e74] uppercase tracking-wider text-[11px] font-semibold">
              <th className="py-3 px-4 w-10">
                <input
                  type="checkbox"
                  aria-label="Select all consignments on page"
                  checked={allOnPageSelected}
                  onChange={onToggleSelectAllPage}
                  className="rounded accent-[#006d32] h-4 w-4 cursor-pointer"
                />
              </th>
              <th className="py-3 px-2 font-semibold">{t.colConsignment}</th>
              <th className="py-3 px-4 font-semibold">{t.colRecipient}</th>
              <th className="py-3 px-2 font-semibold">{t.colPartner}</th>
              <th className="py-3 px-4 font-semibold text-right">{t.colCod}</th>
              <th className="py-3 px-4 font-semibold">{t.colDispatched}</th>
              <th className="py-3 px-4 font-semibold text-center">{t.colStatus}</th>
              <th className="py-3 px-4 font-semibold text-right">{t.colActions}</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#eff4ff] text-[14px]">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 px-6 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <span className="material-symbols-outlined text-[36px] text-[#565e74]/60">
                      local_shipping
                    </span>
                    <p className="text-[15px] font-semibold text-[#0b1c30]">
                      {t.noResultsTitle}
                    </p>
                    <p className="text-[13px] text-[#565e74]">{t.noResultsDesc}</p>
                    <button
                      type="button"
                      onClick={onResetFilters}
                      className="mt-2 px-4 py-1.5 rounded-lg bg-[#eff4ff] hover:bg-[#e5eeff] text-[#0059bb] text-[13px] font-semibold transition-colors cursor-pointer"
                    >
                      {t.resetFilters}
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const isActive = row.trackingCode === activeTrackingCode;
                const isChecked = selectedCodes.includes(row.trackingCode);
                const badge = STATUS_BADGE[row.status];

                return (
                  <tr
                    key={row.trackingCode}
                    onClick={() => onSelectActive(row)}
                    className={`hover:bg-[#eff4ff]/60 transition-colors cursor-pointer ${
                      isActive ? 'bg-[#eff4ff]/45' : ''
                    }`}
                  >
                    <td
                      className="py-3 px-4"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        aria-label={`Select ${row.trackingCode}`}
                        checked={isChecked}
                        onChange={() => onToggleSelect(row.trackingCode)}
                        className="rounded accent-[#006d32] h-4 w-4 cursor-pointer"
                      />
                    </td>

                    <td className="py-3 px-2">
                      <div className="flex flex-col">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectActive(row);
                            onCopyCode(row.trackingCode);
                          }}
                          className="text-[12px] font-bold text-[#0059bb] inline-flex items-center gap-1 hover:underline text-left cursor-pointer tracking-wide"
                        >
                          <span>{row.trackingCode}</span>
                          <span className="material-symbols-outlined text-[13px]">
                            open_in_new
                          </span>
                        </button>
                        <span className="text-[12px] text-[#565e74] font-medium">
                          {row.orderId}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-[#0b1c30]">
                          {row.recipientName}
                        </span>
                        <span className="text-[12px] text-[#565e74]">
                          {row.phone} • {row.destination}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-2">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#0070ea] shrink-0" />
                        <span className="text-[12px] font-semibold text-[#0b1c30]">
                          {row.partner}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#dce9ff] text-[#3f475c] font-semibold">
                          {row.mode}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-right font-bold text-[#0b1c30] tabular-nums whitespace-nowrap">
                      {formatBdt(row.codAmount)}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="text-[12px] font-semibold text-[#0b1c30] tabular-nums">
                          {row.dispatchedAt}
                        </span>
                        <span className="text-[11px] text-[#565e74]">
                          {row.dispatchedRelative}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${badge.className}`}
                      >
                        <span className="material-symbols-outlined text-[13px]">
                          {badge.icon}
                        </span>
                        {badge.label}
                      </span>
                    </td>

                    <td
                      className="py-3 px-4 text-right relative"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          title="Print Sticker"
                          onClick={() => onPrintSingle(row)}
                          className="p-1 text-[#565e74] hover:text-[#0b1c30] rounded hover:bg-[#e5eeff] transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            print
                          </span>
                        </button>
                        <button
                          type="button"
                          title="Webhook Stream"
                          onClick={() => onSelectActive(row)}
                          className={`p-1 rounded hover:bg-[#0059bb]/10 transition-colors cursor-pointer ${
                            isActive
                              ? 'text-[#0059bb]'
                              : 'text-[#565e74] hover:text-[#0070ea]'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            cell_tower
                          </span>
                        </button>
                        <div className="relative" ref={openMenuCode === row.trackingCode ? menuRef : undefined}>
                          <button
                            type="button"
                            aria-label="More actions"
                            onClick={() =>
                              setOpenMenuCode((prev) =>
                                prev === row.trackingCode ? null : row.trackingCode,
                              )
                            }
                            className="p-1 text-[#565e74] hover:text-[#0b1c30] rounded hover:bg-[#e5eeff] transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              more_vert
                            </span>
                          </button>

                          {openMenuCode === row.trackingCode && (
                            <div className="absolute right-0 mt-1 w-44 bg-white rounded-xl shadow-xl border border-[#bbcbb9]/40 p-1.5 z-30 text-left">
                              <button
                                type="button"
                                onClick={() => {
                                  onCopyCode(row.trackingCode);
                                  setOpenMenuCode(null);
                                }}
                                className="w-full flex items-center gap-2 px-2.5 py-1.5 text-[12px] font-medium text-[#0b1c30] hover:bg-[#eff4ff] rounded-lg cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-[15px]">
                                  content_copy
                                </span>
                                <span>Copy Tracking ID</span>
                              </button>
                              {row.status !== 'DELIVERED' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onUpdateStatus(row.trackingCode, 'DELIVERED');
                                    setOpenMenuCode(null);
                                  }}
                                  className="w-full flex items-center gap-2 px-2.5 py-1.5 text-[12px] font-medium text-[#006d32] hover:bg-[#00d166]/15 rounded-lg cursor-pointer"
                                >
                                  <span className="material-symbols-outlined text-[15px]">
                                    verified
                                  </span>
                                  <span>Mark Delivered</span>
                                </button>
                              )}
                              {row.status !== 'RETURN_RTO' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onUpdateStatus(row.trackingCode, 'RETURN_RTO');
                                    setOpenMenuCode(null);
                                  }}
                                  className="w-full flex items-center gap-2 px-2.5 py-1.5 text-[12px] font-medium text-[#ba1a1a] hover:bg-[#ffdad6]/50 rounded-lg cursor-pointer"
                                >
                                  <span className="material-symbols-outlined text-[15px]">
                                    assignment_return
                                  </span>
                                  <span>Flag Return RTO</span>
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Sticky Bulk Operations & Pagination Footer */}
      <div className="p-4 bg-white border-t border-[#eff4ff] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2 py-0.5 rounded bg-[#e5eeff] text-[#0b1c30] text-[12px] font-bold tabular-nums">
            {selectedCodes.length} {t.selectedSuffix}
          </span>
          <button
            type="button"
            onClick={onBatchPrint}
            className="h-8 px-2.5 bg-[#eff4ff] hover:bg-[#e5eeff] text-[#0b1c30] text-[12px] font-semibold rounded flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[15px]">print</span>
            <span>{t.batchStickers}</span>
          </button>
          <button
            type="button"
            onClick={onSyncWebhooks}
            disabled={syncing}
            className="h-8 px-2.5 bg-[#eff4ff] hover:bg-[#e5eeff] text-[#0b1c30] text-[12px] font-semibold rounded flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-70"
          >
            <span
              className={`material-symbols-outlined text-[15px] ${
                syncing ? 'animate-spin text-[#0059bb]' : ''
              }`}
            >
              sync
            </span>
            <span>{syncing ? t.syncing : t.syncWebhooks}</span>
          </button>
        </div>

        {/* Pagination */}
        <div className="flex items-center gap-2 text-[12px] font-medium text-[#565e74]">
          <span className="tabular-nums">
            {t.showing} {startIdx}-{endIdx} {t.of} {totalDisplayCount} {t.consignmentsWord}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="p-1 rounded bg-[#eff4ff] text-[#565e74] hover:text-[#0b1c30] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>

            {[1, 2, 3].map((p) => {
              if (p > totalPages) return null;
              const isCurrent = page === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => onPageChange(p)}
                  className={`w-7 h-7 rounded text-[12px] font-bold flex items-center justify-center transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#0b1c30] text-[#f8f9ff]'
                      : 'hover:bg-[#e5eeff] text-[#0b1c30]'
                  }`}
                >
                  {p}
                </button>
              );
            })}

            {displayTotalPages > 3 && (
              <>
                <span className="px-1 text-[#565e74]">…</span>
                <button
                  type="button"
                  onClick={() => onPageChange(totalPages)}
                  className="w-7 h-7 rounded hover:bg-[#e5eeff] text-[#0b1c30] text-[12px] font-semibold flex items-center justify-center transition-colors cursor-pointer"
                >
                  {displayTotalPages}
                </button>
              </>
            )}

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="p-1 rounded bg-[#eff4ff] text-[#565e74] hover:text-[#0b1c30] disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
