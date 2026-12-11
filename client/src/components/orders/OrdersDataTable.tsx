'use client';

import AppIcon from '@/components/ui/AppIcon';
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
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11.5px] font-medium">
          <AppIcon name="refresh" className="text-[13px] animate-spin" />
          <span>{t.table.recalculating}</span>
        </span>
      );
    }

    if (order.confidence >= 90) {
      return (
        <span
          title="Verified Thana and Postal Zone"
          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-100/80 border border-slate-200/70 text-slate-700 text-[11.5px] font-medium tabular-nums"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>{order.confidence}%</span>
        </span>
      );
    }

    if (order.confidence >= 70) {
      return (
        <span
          title={`Thana extracted with ${order.confidence}% confidence`}
          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-50/80 border border-amber-200/60 text-amber-800 text-[11.5px] font-medium tabular-nums"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          <span>{order.confidence}%</span>
        </span>
      );
    }

    return (
      <span
        title="Low accuracy - requires manual review"
        className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-rose-50/80 border border-rose-200/60 text-rose-700 text-[11.5px] font-medium tabular-nums"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
        <span>{order.confidence}%</span>
      </span>
    );
  };

  const renderStatusBadge = (status: OrderRecord['status']) => {
    switch (status) {
      case 'READY_TO_BOOK':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200/70 text-slate-700 text-[11.5px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            <span>Ready</span>
          </span>
        );
      case 'BOOKED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50/70 border border-emerald-200/60 text-emerald-800 text-[11.5px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Booked</span>
          </span>
        );
      case 'DELIVERED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200/70 text-slate-700 text-[11.5px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
            <span>Delivered</span>
          </span>
        );
      case 'RETURNED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-rose-50/70 border border-rose-200/60 text-rose-700 text-[11.5px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            <span>Returned</span>
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200/60 text-slate-400 text-[11.5px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            <span>Cancelled</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-amber-50/70 border border-amber-200/60 text-amber-800 text-[11.5px] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>Pending</span>
          </span>
        );
    }
  };

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200/80 overflow-hidden flex flex-col">
      <div className="overflow-x-auto w-full">
        <table className="w-full text-left whitespace-nowrap">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 text-[11px] uppercase tracking-wider">
              <th className="py-2.5 pl-4 pr-2 w-10 text-center">
                <input
                  type="checkbox"
                  checked={allOnPageSelected}
                  onChange={() => onToggleSelectAllPage(pageIds)}
                  aria-label="Select all visible orders"
                  className="w-4 h-4 rounded accent-emerald-600 cursor-pointer"
                />
              </th>
              <th className="py-2.5 px-3 font-medium">{t.table.orderId}</th>
              <th className="py-2.5 px-3 font-medium">
                {t.table.customerPhone}
              </th>
              <th className="py-2.5 px-3 font-medium">
                {t.table.addressThana}
              </th>
              <th className="py-2.5 px-3 text-right font-medium">
                {t.table.codAmount}
              </th>
              <th className="py-2.5 px-3 text-center font-medium">
                {t.table.confidence}
              </th>
              <th className="py-2.5 px-3 text-center font-medium">
                {t.table.status}
              </th>
              <th className="py-2.5 px-3 font-medium">
                {t.table.trackingAwb}
              </th>
              <th className="py-2.5 px-3 font-medium">{t.table.date}</th>
              <th className="py-2.5 px-4 text-right font-medium">
                {t.table.actions}
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-[13px] text-slate-800">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 px-4 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <AppIcon name="inventory_2" className="text-[32px] text-slate-300" />
                    <p className="text-[14px] font-medium text-slate-900">
                      {t.table.emptyTitle}
                    </p>
                    <p className="text-[12px] text-slate-500">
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
                        ? 'bg-slate-50/90'
                        : isSelected
                          ? 'bg-emerald-50/30 hover:bg-slate-50/80'
                          : 'hover:bg-slate-50/70'
                    }`}
                  >
                    {/* Checkbox */}
                    <td className="py-3 pl-4 pr-2 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleSelect(order.id)}
                        aria-label={`Select order ${order.id}`}
                        className="w-4 h-4 rounded accent-emerald-600 cursor-pointer"
                      />
                    </td>

                    {/* Order ID */}
                    <td className="py-3 px-3 font-semibold text-slate-900">
                      <button
                        type="button"
                        onClick={() => onInspectOrder(order)}
                        className="hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>{order.displayId || order.id}</span>
                        {!isEditing && (
                          <AppIcon name="open_in_new" className="text-[13px] text-slate-400" />
                        )}
                      </button>
                      {isEditing && (
                        <span className="block text-[10px] font-medium text-slate-500 uppercase tracking-wider mt-0.5">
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
                            className="h-7 px-2 bg-white border border-slate-300 rounded-md text-[12.5px] font-medium text-slate-900 focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-900/10"
                          />
                          <input
                            type="text"
                            value={editDraft.phone}
                            onChange={(e) =>
                              onChangeEditDraft('phone', e.target.value)
                            }
                            aria-label="Customer phone"
                            className="h-6 px-2 bg-white border border-slate-300 rounded-md text-[12px] font-medium text-slate-900 focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-900/10"
                          />
                        </div>
                      </td>
                    ) : (
                      <td className="py-3 px-3">
                        <div className="flex flex-col">
                          <span className="font-medium text-slate-900">
                            {order.customerName}
                          </span>
                          <div className="flex items-center gap-1.5 text-slate-500 text-[12px] tabular-nums">
                            <span>{order.phone}</span>
                            <button
                              type="button"
                              onClick={() =>
                                onCopyText(order.phone, 'Phone number')
                              }
                              title="Copy Number"
                              className="text-slate-400 hover:text-slate-700 p-0.5 rounded transition-colors cursor-pointer"
                            >
                              <AppIcon name="content_copy" className="text-[13px]" />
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
                            className="h-7 px-2 bg-white border border-slate-300 rounded-md text-[12.5px] text-slate-900 focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-900/10"
                          />
                          <div className="flex gap-1">
                            <input
                              type="text"
                              value={editDraft.thana}
                              onChange={(e) =>
                                onChangeEditDraft('thana', e.target.value)
                              }
                              placeholder="Thana"
                              className="h-6 px-2 w-1/2 bg-white border border-slate-300 rounded-md text-[12px] text-slate-900 focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-900/10"
                            />
                            <input
                              type="text"
                              value={editDraft.district}
                              onChange={(e) =>
                                onChangeEditDraft('district', e.target.value)
                              }
                              placeholder="District"
                              className="h-6 px-2 w-1/2 bg-white border border-slate-300 rounded-md text-[12px] text-slate-900 focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-900/10"
                            />
                          </div>
                        </div>
                      </td>
                    ) : (
                      <td className="py-3 px-3 max-w-[230px]">
                        <div className="flex flex-col truncate">
                          <span
                            title={order.address}
                            className="text-slate-800 truncate"
                          >
                            {order.address}
                          </span>
                          <span
                            className={`text-[12px] ${
                              order.status === 'PENDING'
                                ? 'text-amber-700 font-medium'
                                : 'text-slate-500'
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
                          <span className="text-[12px] font-semibold mr-1 text-slate-700">
                            ৳
                          </span>
                          <input
                            type="text"
                            value={editDraft.codAmount}
                            onChange={(e) =>
                              onChangeEditDraft('codAmount', e.target.value)
                            }
                            aria-label="COD amount"
                            className="h-7 w-24 text-right px-2 bg-white border border-slate-300 rounded-md text-[12.5px] font-semibold text-slate-900 tabular-nums focus:outline-none focus:border-slate-500 focus:ring-2 focus:ring-slate-900/10"
                          />
                        </div>
                      </td>
                    ) : (
                      <td className="py-3 px-3 text-right font-semibold text-slate-900 tabular-nums">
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
                    <td className="py-3 px-3 tabular-nums">
                      {order.trackingAwb ? (
                        <button
                          type="button"
                          onClick={() => onInspectOrder(order)}
                          className="inline-flex items-center gap-1 text-slate-700 text-[12px] font-medium hover:text-slate-900 hover:underline cursor-pointer"
                        >
                          <span>{order.trackingAwb}</span>
                          <AppIcon name="arrow_outward" className="text-[13px] text-slate-400" />
                        </button>
                      ) : isEditing || order.status === 'PENDING' ? (
                        <span className="text-slate-400 text-[12px]">—</span>
                      ) : (
                        <span className="text-slate-400 text-[12px]">
                          {t.table.unassigned}
                        </span>
                      )}
                    </td>

                    {/* Date */}
                    <td className="py-3 px-3 text-slate-500 text-[12px] tabular-nums">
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
                            className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer"
                          >
                            <AppIcon name="check" className="text-[16px]" />
                          </button>
                          <button
                            type="button"
                            onClick={onCancelEdit}
                            title="Discard edits"
                            className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
                          >
                            <AppIcon name="close" className="text-[16px]" />
                          </button>
                        </div>
                      ) : (
                        <div
                          className="relative flex items-center justify-end gap-1"
                          ref={openMenuId === order.id ? menuRef : undefined}
                        >
                          {order.status === 'READY_TO_BOOK' && (
                            <button
                              type="button"
                              onClick={() => onBookOrder(order.id)}
                              className="inline-flex items-center gap-1 h-7 px-2.5 rounded-md bg-emerald-600 text-white font-medium text-[12px] hover:bg-emerald-700 transition-colors cursor-pointer"
                            >
                              <AppIcon name="send" className="text-[13px]" />
                              <span>{t.table.book}</span>
                            </button>
                          )}

                          {order.status === 'BOOKED' && (
                            <button
                              type="button"
                              onClick={() => onInspectOrder(order)}
                              title="Track Courier"
                              className="p-1.5 rounded-md text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                            >
                              <AppIcon name="radar" className="text-[17px]" />
                            </button>
                          )}

                          {order.status === 'PENDING' && (
                            <button
                              type="button"
                              onClick={() => onVerifyOrder(order.id)}
                              className="inline-flex items-center gap-1 h-7 px-2.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium text-[12px] hover:bg-slate-50 transition-colors cursor-pointer"
                            >
                              <span>{t.table.verify}</span>
                            </button>
                          )}

                          {order.status === 'DELIVERED' && (
                            <button
                              type="button"
                              onClick={() => onInspectOrder(order)}
                              title="Invoice PDF"
                              className="p-1.5 rounded-md text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                            >
                              <AppIcon name="receipt" className="text-[17px]" />
                            </button>
                          )}

                          {order.status === 'RETURNED' && (
                            <button
                              type="button"
                              onClick={() => onRtoClaim(order)}
                              className="inline-flex items-center gap-1 h-7 px-2.5 rounded-md bg-white border border-rose-200 text-rose-600 font-medium text-[12px] hover:bg-rose-50 transition-colors cursor-pointer"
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
                              className="p-1.5 rounded-md text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                            >
                              <AppIcon name="edit" className="text-[17px]" />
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
                            className="p-1.5 rounded-md text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
                          >
                            <AppIcon name="more_vert" className="text-[17px]" />
                          </button>

                          {openMenuId === order.id && (
                            <div className="absolute right-0 top-8 w-44 bg-white rounded-xl shadow-lg border border-slate-200/80 p-1.5 z-30 text-left">
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  onInspectOrder(order);
                                }}
                                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                              >
                                <AppIcon name="visibility" className="text-[15px] text-slate-400" />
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
                                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                                  >
                                    <AppIcon name="edit" className="text-[15px] text-slate-400" />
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
                                  className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium text-emerald-700 hover:bg-emerald-50 cursor-pointer"
                                >
                                  <AppIcon name="done_all" className="text-[15px]" />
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
                                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                                  >
                                    <AppIcon name="block" className="text-[15px]" />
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
      <div className="px-4 py-3.5 bg-white border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-slate-500 text-[12.5px]">
          <span>
            {t.table.showing}{' '}
            <strong className="text-slate-900 font-medium tabular-nums">
              {startRecord}
            </strong>{' '}
            {t.table.to}{' '}
            <strong className="text-slate-900 font-medium tabular-nums">
              {endRecord}
            </strong>{' '}
            {t.table.of}{' '}
            <strong className="text-slate-900 font-medium tabular-nums">
              {totalFilteredCount}
            </strong>{' '}
            {t.table.orders}
          </span>

          <div className="flex items-center gap-2 pl-4 border-l border-slate-200">
            <span className="text-[12px] text-slate-500">
              {t.table.perPage}
            </span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="h-8 pl-2 pr-6 rounded-md bg-slate-50 border border-slate-200 text-slate-700 text-[12px] font-medium cursor-pointer focus:outline-none focus:border-slate-400"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-1 text-[12.5px] font-medium">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
            className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <AppIcon name="chevron_left" className="text-[18px]" />
          </button>

          {pageNumbers.map((item, idx) =>
            item === 'ellipsis' ? (
              <span
                key={`ellipsis-${idx}`}
                className="h-8 w-6 flex items-center justify-center text-slate-400"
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
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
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
            className="h-8 w-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <AppIcon name="chevron_right" className="text-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
