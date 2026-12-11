'use client';

import AppIcon from '@/components/ui/AppIcon';
import React, { useEffect, useRef, useState } from 'react';
import {
  ConsignmentRecord,
  ConsignmentStatus,
  CourierBookingsCopy,
  formatBdt,
} from '@/data/courierBookingsMock';

const STATUS_BADGE: Record<
  ConsignmentStatus,
  { label: string; dotClass: string; className: string }
> = {
  IN_REVIEW: {
    label: 'In Review',
    dotClass: 'bg-slate-400',
    className: 'bg-slate-100 text-slate-700',
  },
  PICKED_UP: {
    label: 'Picked Up',
    dotClass: 'bg-sky-500',
    className: 'bg-sky-50 text-sky-700',
  },
  IN_TRANSIT: {
    label: 'In Transit',
    dotClass: 'bg-blue-500',
    className: 'bg-blue-50 text-blue-700',
  },
  OUT_FOR_DELIVERY: {
    label: 'Out for Delivery',
    dotClass: 'bg-amber-500',
    className: 'bg-amber-50 text-amber-700',
  },
  DELIVERED: {
    label: 'Delivered',
    dotClass: 'bg-emerald-500',
    className: 'bg-emerald-50 text-emerald-700',
  },
  RETURN_RTO: {
    label: 'Returned',
    dotClass: 'bg-rose-500',
    className: 'bg-rose-50 text-rose-700',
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
    <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden flex flex-col">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px] font-medium">
              <th className="py-3 px-4 w-10">
                <input
                  type="checkbox"
                  aria-label="Select all consignments on page"
                  checked={allOnPageSelected}
                  onChange={onToggleSelectAllPage}
                  className="rounded accent-emerald-600 h-4 w-4 cursor-pointer"
                />
              </th>
              <th className="py-3 px-2 font-medium">{t.colConsignment}</th>
              <th className="py-3 px-4 font-medium">{t.colRecipient}</th>
              <th className="py-3 px-2 font-medium">{t.colPartner}</th>
              <th className="py-3 px-4 font-medium text-right">{t.colCod}</th>
              <th className="py-3 px-4 font-medium">{t.colDispatched}</th>
              <th className="py-3 px-4 font-medium text-center">{t.colStatus}</th>
              <th className="py-3 px-4 font-medium text-right">{t.colActions}</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-[13.5px]">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 px-6 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <AppIcon name="local_shipping" className="text-[32px] text-slate-300" />
                    <p className="text-[14px] font-medium text-slate-900">
                      {t.noResultsTitle}
                    </p>
                    <p className="text-[13px] text-slate-500">{t.noResultsDesc}</p>
                    <button
                      type="button"
                      onClick={onResetFilters}
                      className="mt-2 px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/70 text-slate-700 text-[12.5px] font-medium transition-colors cursor-pointer"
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
                    className={`hover:bg-slate-50/70 transition-colors cursor-pointer ${
                      isActive ? 'bg-emerald-50/40 border-l-2 border-l-emerald-600' : ''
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
                        className="rounded accent-emerald-600 h-4 w-4 cursor-pointer"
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
                          className="text-[12.5px] font-semibold text-slate-900 inline-flex items-center gap-1 hover:text-emerald-700 text-left cursor-pointer tracking-tight tabular-nums"
                        >
                          <span>{row.trackingCode}</span>
                          <AppIcon name="open_in_new" className="text-[12px] text-slate-400" />
                        </button>
                        <span className="text-[11.5px] text-slate-400 tabular-nums">
                          {row.orderId}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-slate-900">
                          {row.recipientName}
                        </span>
                        <span className="text-[12px] text-slate-500 tabular-nums">
                          {row.phone} • {row.destination}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[12.5px] font-medium text-slate-700">
                          {row.partner}
                        </span>
                        <span className="text-[10.5px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 font-medium">
                          {row.mode}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-right font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                      {formatBdt(row.codAmount)}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="text-[12.5px] font-medium text-slate-700 tabular-nums">
                          {row.dispatchedAt}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {row.dispatchedRelative}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11.5px] font-medium whitespace-nowrap ${badge.className}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${badge.dotClass}`} />
                        {badge.label}
                      </span>
                    </td>

                    <td
                      className="py-3 px-4 text-right relative"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-end gap-0.5">
                        <button
                          type="button"
                          title="Print Sticker"
                          onClick={() => onPrintSingle(row)}
                          className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          <AppIcon name="print" className="text-[16px]" />
                        </button>
                        <button
                          type="button"
                          title="Tracking Timeline"
                          onClick={() => onSelectActive(row)}
                          className={`p-1.5 rounded-md hover:bg-slate-100 transition-colors cursor-pointer ${
                            isActive
                              ? 'text-emerald-600'
                              : 'text-slate-400 hover:text-slate-700'
                          }`}
                        >
                          <AppIcon name="cell_tower" className="text-[16px]" />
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
                            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
                          >
                            <AppIcon name="more_vert" className="text-[16px]" />
                          </button>

                          {openMenuCode === row.trackingCode && (
                            <div className="absolute right-0 mt-1 w-44 bg-white rounded-xl shadow-lg border border-slate-200/80 p-1.5 z-30 text-left">
                              <button
                                type="button"
                                onClick={() => {
                                  onCopyCode(row.trackingCode);
                                  setOpenMenuCode(null);
                                }}
                                className="w-full flex items-center gap-2 px-2.5 py-1.5 text-[12px] font-medium text-slate-700 hover:bg-slate-50 rounded-lg cursor-pointer"
                              >
                                <AppIcon name="content_copy" className="text-[14px] text-slate-400" />
                                <span>Copy Tracking ID</span>
                              </button>
                              {row.status !== 'DELIVERED' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onUpdateStatus(row.trackingCode, 'DELIVERED');
                                    setOpenMenuCode(null);
                                  }}
                                  className="w-full flex items-center gap-2 px-2.5 py-1.5 text-[12px] font-medium text-emerald-700 hover:bg-emerald-50 rounded-lg cursor-pointer"
                                >
                                  <AppIcon name="verified" className="text-[14px]" />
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
                                  className="w-full flex items-center gap-2 px-2.5 py-1.5 text-[12px] font-medium text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                                >
                                  <AppIcon name="assignment_return" className="text-[14px]" />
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

      {/* Bulk Operations & Pagination Footer */}
      <div className="px-4 py-3 bg-white border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[12px] font-medium tabular-nums">
            {selectedCodes.length} {t.selectedSuffix}
          </span>
          <button
            type="button"
            onClick={onBatchPrint}
            className="h-8 px-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[12px] font-medium rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <AppIcon name="print" className="text-[14px] text-slate-500" />
            <span>{t.batchStickers}</span>
          </button>
          <button
            type="button"
            onClick={onSyncWebhooks}
            disabled={syncing}
            className="h-8 px-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[12px] font-medium rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
          >
            <AppIcon name="sync" className={`text-[14px] text-slate-500 ${
                syncing ? 'animate-spin text-emerald-600' : ''
              }`} />
            <span>{syncing ? t.syncing : t.syncWebhooks}</span>
          </button>
        </div>

        {/* Pagination */}
        <div className="flex items-center gap-2 text-[12px] text-slate-500">
          <span className="tabular-nums">
            {t.showing} {startIdx}-{endIdx} {t.of} {totalDisplayCount} {t.consignmentsWord}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="p-1 rounded-md border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <AppIcon name="chevron_left" className="text-[16px]" />
            </button>

            {[1, 2, 3].map((p) => {
              if (p > totalPages) return null;
              const isCurrent = page === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => onPageChange(p)}
                  className={`w-7 h-7 rounded-md text-[12px] font-medium flex items-center justify-center transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-slate-900 text-white'
                      : 'hover:bg-slate-100 text-slate-600'
                  }`}
                >
                  {p}
                </button>
              );
            })}

            {displayTotalPages > 3 && (
              <>
                <span className="px-1 text-slate-400">…</span>
                <button
                  type="button"
                  onClick={() => onPageChange(totalPages)}
                  className="w-7 h-7 rounded-md hover:bg-slate-100 text-slate-600 text-[12px] font-medium flex items-center justify-center transition-colors cursor-pointer"
                >
                  {displayTotalPages}
                </button>
              </>
            )}

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="p-1 rounded-md border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-50 disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <AppIcon name="chevron_right" className="text-[16px]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
