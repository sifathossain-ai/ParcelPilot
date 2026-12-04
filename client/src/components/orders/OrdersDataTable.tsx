'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  formatBdtAmount,
  OrderRecord,
  OrdersCopy,
} from '@/data/ordersMock';

export interface InlineEditDraft {
  customerName: string;
  phone: string;
  address: string;
  thana: string;
  district: string;
  codAmount: string;
}

interface OrdersDataTableProps {
  t: OrdersCopy;
  orders: OrderRecord[];
  totalFilteredCount: number;
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onToggleSelectAllPage: (pageIds: string[]) => void;
  editingId: string | null;
  editDraft: InlineEditDraft | null;
  onStartEdit: (order: OrderRecord) => void;
  onChangeEditDraft: (field: keyof InlineEditDraft, value: string) => void;
  onSaveEdit: (id: string) => void;
  onCancelEdit: () => void;
  onBookOrder: (id: string) => void;
  onVerifyOrder: (id: string) => void;
  onMarkDelivered: (id: string) => void;
  onCancelOrder: (id: string) => void;
  onRtoClaim: (order: OrderRecord) => void;
  onInspectOrder: (order: OrderRecord) => void;
  onCopyText: (value: string, label: string) => void;
  page: number;
  pageSize: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
  onPageSizeChange: (nextSize: number) => void;
}

function getPageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const items: (number | 'ellipsis')[] = [1];
  if (current > 3) items.push('ellipsis');
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i += 1) {
    items.push(i);
  }
  if (current < total - 2) items.push('ellipsis');
  items.push(total);
  return items;
}

export default function OrdersDataTable({
  t,
  orders,
  totalFilteredCount,
  selectedIds,
  onToggleSelect,
  onToggleSelectAllPage,
  editingId,
  editDraft,
  onStartEdit,
  onChangeEditDraft,
  onSaveEdit,
  onCancelEdit,
  onBookOrder,
  onVerifyOrder,
  onMarkDelivered,
  onCancelOrder,
  onRtoClaim,
  onInspectOrder,
  onCopyText,
  page,
  pageSize,
  totalPages,
  onPageChange,
  onPageSizeChange,
}: OrdersDataTableProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const pageIds = orders.map((o) => o.id);
  const allOnPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));

  const startRecord = totalFilteredCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const endRecord = Math.min(page * pageSize, totalFilteredCount);
  const pageNumbers = getPageNumbers(page, totalPages);

  const renderConfidenceBadge = (order: OrderRecord, isEditing: boolean) => {
    if (isEditing) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#dce9ff] text-[#565e74] text-[12px] font-medium">
          <span className="material-symbols-outlined text-[14px] animate-spin">
            refresh
          </span>
          <span>{t.table.recalculating}</span>
        </span>
      );
    }

    if (order.confidence >= 90) {
      return (
        <span
          title="Verified Thana and Postal Zone"
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#64ff92]/45 text-[#005224] text-[12px] font-medium"
        >
          <span className="material-symbols-outlined text-[14px] text-[#006d32]">
            verified_user
          </span>
          <span>High {order.confidence}%</span>
        </span>
      );
    }

    if (order.confidence >= 70) {
      return (
        <span
          title={`Thana extracted with ${order.confidence}% confidence`}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#d8e2ff] text-[#004493] text-[12px] font-medium"
        >
          <span className="material-symbols-outlined text-[14px] text-[#0059bb]">
            help
          </span>
          <span>Medium {order.confidence}%</span>
        </span>
      );
    }

    return (
      <span
        title="Low accuracy - requires manual review"
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ffdad6] text-[#93000a] text-[12px] font-medium"
      >
        <span className="material-symbols-outlined text-[14px]">warning</span>
        <span>Low {order.confidence}%</span>
      </span>
    );
  };

  const renderStatusBadge = (status: OrderRecord['status']) => {
    switch (status) {
      case 'READY_TO_BOOK':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#d8e2ff] text-[#0059bb] text-[11px] font-semibold tracking-wide">
            READY_TO_BOOK
          </span>
        );
      case 'BOOKED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#00d166] text-[#005324] text-[11px] font-semibold tracking-wide">
            <span className="material-symbols-outlined text-[14px]">
              local_shipping
            </span>
            <span>BOOKED</span>
          </span>
        );
      case 'DELIVERED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#213145] text-[#eaf1ff] text-[11px] font-semibold tracking-wide">
            <span className="material-symbols-outlined text-[14px]">
              done_all
            </span>
            <span>DELIVERED</span>
          </span>
        );
      case 'RETURNED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ffdad6]/70 text-[#ba1a1a] text-[11px] font-semibold tracking-wide">
            RETURNED
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 text-[11px] font-semibold tracking-wide">
            CANCELLED
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#e5eeff] text-[#565e74] text-[11px] font-semibold tracking-wide">
            PENDING
          </span>
        );
    }
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-2xs border border-[#bbcbb9]/25 overflow-hidden flex flex-col">
      <div className="overflow-x-auto w-full">
        <table className="w-full text-left whitespace-nowrap">
          <thead>
            <tr className="bg-[#eff4ff] text-[#565e74] text-[11px] uppercase tracking-wider border-b border-[#e5eeff]">
              <th className="py-2.5 pl-4 pr-2 w-10 text-center">
                <input
                  type="checkbox"
                  checked={allOnPageSelected}
                  onChange={() => onToggleSelectAllPage(pageIds)}
                  aria-label="Select all visible orders"
                  className="w-4 h-4 rounded text-[#006d32] focus:ring-[#006d32] accent-[#006d32] cursor-pointer"
                />
              </th>
              <th className="py-2.5 px-3 font-semibold">{t.table.orderId}</th>
              <th className="py-2.5 px-3 font-semibold">
                {t.table.customerPhone}
              </th>
              <th className="py-2.5 px-3 font-semibold">
                {t.table.addressThana}
              </th>
              <th className="py-2.5 px-3 text-right font-semibold">
                {t.table.codAmount}
              </th>
              <th className="py-2.5 px-3 text-center font-semibold">
                {t.table.confidence}
              </th>
              <th className="py-2.5 px-3 text-center font-semibold">
                {t.table.status}
              </th>
              <th className="py-2.5 px-3 font-semibold">
                {t.table.trackingAwb}
              </th>
              <th className="py-2.5 px-3 font-semibold">{t.table.date}</th>
              <th className="py-2.5 px-4 text-right font-semibold">
                {t.table.actions}
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#e5eeff] text-[13px] text-[#0b1c30]">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 px-4 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <span className="material-symbols-outlined text-[36px] text-[#565e74]/60">
                      inventory_2
                    </span>
                    <p className="text-[14px] font-semibold text-[#0b1c30]">
                      {t.table.emptyTitle}
                    </p>
                    <p className="text-[12px] text-[#565e74]">
                      {t.table.emptyDesc}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const isSelected = selectedIds.includes(order.id);
                const isEditing = editingId === order.id && editDraft !== null;

                return (
                  <tr
                    key={order.id}
                    className={`transition-colors ${
                      isEditing
                        ? 'bg-[#dce9ff]/40 shadow-inner'
                        : isSelected
                          ? 'bg-[#d8e2ff]/20 hover:bg-[#eff4ff]/80'
                          : 'hover:bg-[#eff4ff]/70'
                    }`}
                  >
                    {/* Checkbox */}
                    <td className="py-3 pl-4 pr-2 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleSelect(order.id)}
                        aria-label={`Select order ${order.id}`}
                        className="w-4 h-4 rounded text-[#006d32] focus:ring-[#006d32] accent-[#006d32] cursor-pointer"
                      />
                    </td>

                    {/* Order ID */}
                    <td className="py-3 px-3 font-semibold text-[#0059bb] tracking-wide">
                      <button
                        type="button"
                        onClick={() => onInspectOrder(order)}
                        className="hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>{order.id}</span>
                        {!isEditing && (
                          <span className="material-symbols-outlined text-[14px] text-[#565e74]">
                            open_in_new
                          </span>
                        )}
                      </button>
                      {isEditing && (
                        <span className="block text-[10px] font-semibold text-[#565e74] uppercase tracking-wider mt-0.5">
                          {t.table.editing}
                        </span>
                      )}
                    </td>

                    {/* Customer & Phone */}
                    {isEditing && editDraft ? (
                      <td className="py-2 px-3">
                        <div className="flex flex-col gap-1 max-w-[190px]">
                          <input
                            type="text"
                            value={editDraft.customerName}
                            onChange={(e) =>
                              onChangeEditDraft('customerName', e.target.value)
                            }
                            aria-label="Customer name"
                            className="h-7 px-2 bg-white border border-[#bbcbb9]/60 rounded text-[13px] font-medium text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#0059bb]"
                          />
                          <input
                            type="text"
                            value={editDraft.phone}
                            onChange={(e) =>
                              onChangeEditDraft('phone', e.target.value)
                            }
                            aria-label="Customer phone"
                            className="h-6 px-2 bg-white border border-[#bbcbb9]/60 rounded text-[12px] font-medium text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#0059bb]"
                          />
                        </div>
                      </td>
                    ) : (
                      <td className="py-3 px-3">
                        <div className="flex flex-col">
                          <span className="font-medium text-[#0b1c30]">
                            {order.customerName}
                          </span>
                          <div className="flex items-center gap-1.5 text-[#565e74] text-[12px] font-medium tabular-nums">
                            <span>{order.phone}</span>
                            <button
                              type="button"
                              onClick={() =>
                                onCopyText(order.phone, 'Phone number')
                              }
                              title="Copy Number"
                              className="text-slate-400 hover:text-[#0b1c30] p-0.5 rounded transition-colors cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[14px]">
                                content_copy
                              </span>
                            </button>
                          </div>
                        </div>
                      </td>
                    )}

                    {/* Address & Thana */}
                    {isEditing && editDraft ? (
                      <td className="py-2 px-3">
                        <div className="flex flex-col gap-1 max-w-[240px]">
                          <input
                            type="text"
                            value={editDraft.address}
                            onChange={(e) =>
                              onChangeEditDraft('address', e.target.value)
                            }
                            aria-label="Delivery address"
                            className="h-7 px-2 bg-white border border-[#bbcbb9]/60 rounded text-[13px] text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#0059bb]"
                          />
                          <div className="flex gap-1">
                            <input
                              type="text"
                              value={editDraft.thana}
                              onChange={(e) =>
                                onChangeEditDraft('thana', e.target.value)
                              }
                              placeholder="Thana"
                              className="h-6 px-2 w-1/2 bg-white border border-[#bbcbb9]/60 rounded text-[12px] text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#0059bb]"
                            />
                            <input
                              type="text"
                              value={editDraft.district}
                              onChange={(e) =>
                                onChangeEditDraft('district', e.target.value)
                              }
                              placeholder="District"
                              className="h-6 px-2 w-1/2 bg-white border border-[#bbcbb9]/60 rounded text-[12px] text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#0059bb]"
                            />
                          </div>
                        </div>
                      </td>
                    ) : (
                      <td className="py-3 px-3 max-w-[230px]">
                        <div className="flex flex-col truncate">
                          <span
                            title={order.address}
                            className="text-[#0b1c30] truncate"
                          >
                            {order.address}
                          </span>
                          <span
                            className={`text-[12px] ${
                              order.status === 'PENDING'
                                ? 'text-[#0070ea] font-medium'
                                : 'text-[#565e74]'
                            }`}
                          >
                            {order.thana}, {order.district}
                          </span>
                        </div>
                      </td>
                    )}

                    {/* COD Amount */}
                    {isEditing && editDraft ? (
                      <td className="py-2 px-3 text-right">
                        <div className="flex items-center justify-end">
                          <span className="text-[12px] font-bold mr-1 text-[#0b1c30]">
                            ৳
                          </span>
                          <input
                            type="text"
                            value={editDraft.codAmount}
                            onChange={(e) =>
                              onChangeEditDraft('codAmount', e.target.value)
                            }
                            aria-label="COD amount"
                            className="h-7 w-24 text-right px-2 bg-white border border-[#bbcbb9]/60 rounded text-[13px] font-bold text-[#0b1c30] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0059bb]"
                          />
                        </div>
                      </td>
                    ) : (
                      <td className="py-3 px-3 text-right font-bold text-[#0b1c30] tabular-nums">
                        ৳ {formatBdtAmount(order.codAmount, true)}
                      </td>
                    )}

                    {/* Confidence */}
                    <td className="py-3 px-3 text-center">
                      {renderConfidenceBadge(order, isEditing)}
                    </td>

                    {/* Status */}
                    <td className="py-3 px-3 text-center">
                      {renderStatusBadge(order.status)}
                    </td>

                    {/* Tracking AWB */}
                    <td className="py-3 px-3">
                      {order.trackingAwb ? (
                        <button
                          type="button"
                          onClick={() => onInspectOrder(order)}
                          className="inline-flex items-center gap-1 text-[#0059bb] text-[12px] font-semibold hover:underline cursor-pointer"
                        >
                          <span>{order.trackingAwb}</span>
                          <span className="material-symbols-outlined text-[14px]">
                            arrow_outward
                          </span>
                        </button>
                      ) : isEditing || order.status === 'PENDING' ? (
                        <span className="italic text-slate-400 text-[12px]">
                          —
                        </span>
                      ) : (
                        <span className="italic text-slate-400 text-[12px]">
                          {t.table.unassigned}
                        </span>
                      )}
                    </td>

                    {/* Date */}
                    <td className="py-3 px-3 text-[#565e74] text-[12px] font-medium tabular-nums">
                      {order.dateLabel}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      {isEditing ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSaveEdit(order.id)}
                            title="Save changes"
                            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#00d166] text-[#005324] shadow-2xs hover:brightness-95 transition-all cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              check
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={onCancelEdit}
                            title="Discard edits"
                            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#ffdad6] text-[#93000a] shadow-2xs hover:brightness-95 transition-all cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              close
                            </span>
                          </button>
                        </div>
                      ) : (
                        <div
                          className="relative flex items-center justify-end gap-1.5"
                          ref={openMenuId === order.id ? menuRef : undefined}
                        >
                          {order.status === 'READY_TO_BOOK' && (
                            <button
                              type="button"
                              onClick={() => onBookOrder(order.id)}
                              className="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-[#00d166] text-[#005324] font-semibold text-[12px] shadow-2xs hover:brightness-95 transition-all cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[14px]">
                                send
                              </span>
                              <span>{t.table.book}</span>
                            </button>
                          )}

                          {order.status === 'BOOKED' && (
                            <button
                              type="button"
                              onClick={() => onInspectOrder(order)}
                              title="Track Courier"
                              className="p-1 rounded text-[#565e74] hover:text-[#0b1c30] hover:bg-[#e5eeff] transition-colors cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[18px]">
                                radar
                              </span>
                            </button>
                          )}

                          {order.status === 'PENDING' && (
                            <button
                              type="button"
                              onClick={() => onVerifyOrder(order.id)}
                              className="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-[#e5eeff] text-[#0b1c30] font-semibold text-[12px] hover:bg-[#dce9ff] transition-colors cursor-pointer"
                            >
                              <span>{t.table.verify}</span>
                            </button>
                          )}

                          {order.status === 'DELIVERED' && (
                            <button
                              type="button"
                              onClick={() => onInspectOrder(order)}
                              title="Invoice PDF"
                              className="p-1 rounded text-[#565e74] hover:text-[#0b1c30] hover:bg-[#e5eeff] transition-colors cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[18px]">
                                receipt
                              </span>
                            </button>
                          )}

                          {order.status === 'RETURNED' && (
                            <button
                              type="button"
                              onClick={() => onRtoClaim(order)}
                              className="inline-flex items-center gap-1 h-7 px-2 rounded-lg bg-[#e5eeff] text-[#ba1a1a] font-semibold text-[12px] hover:bg-[#ffdad6]/40 transition-colors cursor-pointer"
                            >
                              <span>{t.table.rtoClaim}</span>
                            </button>
                          )}

                          {(order.status === 'READY_TO_BOOK' ||
                            order.status === 'BOOKED' ||
                            order.status === 'PENDING') && (
                            <button
                              type="button"
                              onClick={() => onStartEdit(order)}
                              title="Edit row"
                              className="p-1 rounded text-[#565e74] hover:text-[#0b1c30] hover:bg-[#e5eeff] transition-colors cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[18px]">
                                edit
                              </span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              setOpenMenuId((prev) =>
                                prev === order.id ? null : order.id,
                              )
                            }
                            title="More options"
                            className="p-1 rounded text-[#565e74] hover:text-[#0b1c30] hover:bg-[#e5eeff] transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              more_vert
                            </span>
                          </button>

                          {openMenuId === order.id && (
                            <div className="absolute right-0 top-8 w-44 bg-white rounded-xl shadow-xl border border-[#bbcbb9]/40 p-1.5 z-30 text-left">
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onInspectOrder(order);
                                }}
                                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium text-[#0b1c30] hover:bg-[#eff4ff] cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-[15px]">
                                  visibility
                                </span>
                                <span>View Details</span>
                              </button>

                              {order.status !== 'DELIVERED' &&
                                order.status !== 'CANCELLED' && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOpenMenuId(null);
                                      onStartEdit(order);
                                    }}
                                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium text-[#0b1c30] hover:bg-[#eff4ff] cursor-pointer"
                                  >
                                    <span className="material-symbols-outlined text-[15px]">
                                      edit
                                    </span>
                                    <span>Edit Order</span>
                                  </button>
                                )}

                              {order.status === 'BOOKED' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    onMarkDelivered(order.id);
                                  }}
                                  className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium text-[#006d32] hover:bg-[#64ff92]/25 cursor-pointer"
                                >
                                  <span className="material-symbols-outlined text-[15px]">
                                    done_all
                                  </span>
                                  <span>Mark Delivered</span>
                                </button>
                              )}

                              {order.status !== 'DELIVERED' &&
                                order.status !== 'CANCELLED' && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOpenMenuId(null);
                                      onCancelOrder(order.id);
                                    }}
                                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium text-[#ba1a1a] hover:bg-[#ffdad6]/50 cursor-pointer"
                                  >
                                    <span className="material-symbols-outlined text-[15px]">
                                      block
                                    </span>
                                    <span>Cancel Order</span>
                                  </button>
                                )}
                            </div>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Table Pagination & Page Size Strip */}
      <div className="p-4 bg-white border-t border-[#e5eeff] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-[#565e74] text-[13px]">
          <span>
            {t.table.showing}{' '}
            <strong className="text-[#0b1c30] font-medium tabular-nums">
              {startRecord}
            </strong>{' '}
            {t.table.to}{' '}
            <strong className="text-[#0b1c30] font-medium tabular-nums">
              {endRecord}
            </strong>{' '}
            {t.table.of}{' '}
            <strong className="text-[#0b1c30] font-medium tabular-nums">
              {totalFilteredCount}
            </strong>{' '}
            {t.table.orders}
          </span>

          <div className="flex items-center gap-2 pl-4 border-l border-[#e5eeff]">
            <span className="text-[12px] text-[#565e74]">
              {t.table.perPage}
            </span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="h-8 pl-2 pr-6 rounded bg-[#eff4ff] text-[#0b1c30] text-[12px] font-semibold cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#0059bb]"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-1 text-[13px] font-medium">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
            className="h-8 w-8 rounded-lg flex items-center justify-center text-[#565e74] hover:bg-[#e5eeff] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              chevron_left
            </span>
          </button>

          {pageNumbers.map((item, idx) =>
            item === 'ellipsis' ? (
              <span
                key={`ellipsis-${idx}`}
                className="h-8 w-6 flex items-center justify-center text-[#565e74]"
              >
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                className={`h-8 w-8 rounded-lg flex items-center justify-center transition-colors tabular-nums cursor-pointer ${
                  item === page
                    ? 'bg-[#0b1c30] text-white shadow-2xs'
                    : 'text-[#0b1c30] hover:bg-[#e5eeff]'
                }`}
              >
                {item}
              </button>
            ),
          )}

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            aria-label="Next page"
            className="h-8 w-8 rounded-lg flex items-center justify-center text-[#565e74] hover:bg-[#e5eeff] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
