'use client';

import AppIcon from '@/components/ui/AppIcon';
import React, { useState } from 'react';
import {
  AttentionItem,
  ConsignmentOrder,
  OrderStatus,
  DASHBOARD_COPY,
} from '@/data/dashboardMock';

interface AttentionAndRosterProps {
  lang: 'EN' | 'BN';
  attentionItems: AttentionItem[];
  onBatchVerify: () => void;
  onResolveAttention: (item: AttentionItem) => void;
  orders: ConsignmentOrder[];
  totalOrdersCount: number;
  searchQuery: string;
  onBookOrder: (orderId: string) => void;
  onInspectOrder: (order: ConsignmentOrder, mode: 'track' | 'receipt') => void;
  onViewAllOrders: () => void;
  onRefresh?: () => Promise<void> | void;
}

const STATUS_FILTERS: ('ALL' | OrderStatus)[] = [
  'ALL',
  'READY_TO_BOOK',
  'BOOKED',
  'IN_TRANSIT',
  'DELIVERED',
];

export default function AttentionAndRoster({
  lang,
  attentionItems,
  onBatchVerify,
  onResolveAttention,
  orders,
  totalOrdersCount,
  searchQuery,
  onBookOrder,
  onInspectOrder,
  onViewAllOrders,
  onRefresh,
}: AttentionAndRosterProps) {
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');
  const [filterOpen, setFilterOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [syncText, setSyncText] = useState('Synchronized 2 mins ago');

  const t = DASHBOARD_COPY[lang];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      statusFilter === 'ALL' || order.status === statusFilter;
    if (!matchesStatus) return false;
    if (!normalizedQuery) return true;
    return (
      order.id.toLowerCase().includes(normalizedQuery) ||
      order.customerName.toLowerCase().includes(normalizedQuery) ||
      order.phone.toLowerCase().includes(normalizedQuery) ||
      order.deliveryLocation.toLowerCase().includes(normalizedQuery) ||
      (order.steadfastId &&
        order.steadfastId.toLowerCase().includes(normalizedQuery))
    );
  });

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      if (onRefresh) {
        await onRefresh();
      }
      setSyncText('Synchronized just now');
    } finally {
      setTimeout(() => {
        setIsRefreshing(false);
      }, 400);
    }
  };

  return (
    <>
      {/* Needs Attention Priority Panel */}
      <div className="bg-white border border-slate-200/80 rounded-xl p-5 flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AppIcon
              name={attentionItems.length > 0 ? 'error_outline' : 'check_circle'}
              className={`text-[18px] ${
                attentionItems.length > 0 ? 'text-amber-500' : 'text-emerald-600'
              }`}
            />
            <h3 className="text-[15px] font-semibold text-slate-900">
              {attentionItems.length > 0
                ? `${attentionItems.length} ${t.attentionSuffix}`
                : t.allClearTitle}
            </h3>
          </div>

          {attentionItems.length > 0 && (
            <button
              type="button"
              onClick={onBatchVerify}
              className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium text-xs shrink-0 transition-colors cursor-pointer"
            >
              {t.batchVerify}
            </button>
          )}
        </div>

        {attentionItems.length > 0 ? (
          <div className="flex flex-col gap-2">
            {attentionItems.map((item) => {
              const isError = item.severity === 'error';
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 px-3.5 py-2.5 bg-slate-50/80 border border-slate-200/60 rounded-lg hover:bg-slate-100/70 transition-colors"
                >
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 min-w-0">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isError ? 'bg-rose-500' : 'bg-amber-500'
                      }`}
                    />
                    <span className="font-medium text-[13.5px] text-slate-900 truncate">
                      {item.customerName}
                    </span>
                    <span
                      className={`tabular-nums text-[12px] font-medium shrink-0 ${
                        isError ? 'text-rose-600' : 'text-slate-500'
                      }`}
                    >
                      {item.phone}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-medium shrink-0 border ${
                        isError
                          ? 'bg-rose-50 text-rose-700 border-rose-200/60'
                          : 'bg-amber-50 text-amber-700 border-amber-200/60'
                      }`}
                    >
                      {item.issueType}
                    </span>
                    <span className="text-[12px] text-slate-500 truncate hidden sm:inline">
                      {item.detail}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onResolveAttention(item)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 font-medium text-xs hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
                  >
                    <AppIcon
                      name={isError ? 'phone_in_talk' : 'edit_location'}
                      className={`text-[14px] ${
                        isError ? 'text-rose-600' : 'text-slate-500'
                      }`}
                    />
                    <span>{item.actionLabel}</span>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="px-3.5 py-2.5 bg-slate-50/80 border border-slate-200/60 rounded-lg text-[12.5px] text-slate-600 flex items-center gap-2">
            <AppIcon name="check_circle" className="text-[16px] text-emerald-600" />
            <span>
              All customer phone numbers (+880) and Thana mappings are validated for Steadfast dispatch.
            </span>
          </div>
        )}
      </div>

      {/* Recent Dispatch Roster Table */}
      <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden flex flex-col">
        {/* Table Card Header */}
        <div className="px-5 py-4 border-b border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-[15.5px] font-semibold text-slate-900">
              {t.rosterTitle}
            </h2>
            <p className="text-[12px] text-slate-500 mt-0.5">
              {t.rosterSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 relative">
            <button
              type="button"
              onClick={() => setFilterOpen((prev) => !prev)}
              title="Filter orders"
              className={`h-8 px-2.5 rounded-lg border transition-colors cursor-pointer flex items-center gap-1 text-[12px] font-medium ${
                statusFilter !== 'ALL'
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <AppIcon name="filter_list" className="text-[16px]" />
              {statusFilter !== 'ALL' && <span>{statusFilter}</span>}
            </button>

            <button
              type="button"
              onClick={handleRefresh}
              title="Refresh"
              className="h-8 w-8 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer inline-flex items-center justify-center"
            >
              <AppIcon
                name="refresh"
                className={`text-[16px] ${
                  isRefreshing ? 'animate-spin text-emerald-600' : ''
                }`}
              />
            </button>

            {filterOpen && (
              <div className="absolute right-0 top-10 w-44 bg-white rounded-xl shadow-lg border border-slate-200/80 p-1.5 z-30">
                {STATUS_FILTERS.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setStatusFilter(st);
                      setFilterOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-[12px] font-medium cursor-pointer ${
                      statusFilter === st
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {st === 'ALL' ? 'All Consignments' : st}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Scrollable Table */}
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200/70 text-[11px] text-slate-500 uppercase tracking-wider font-medium">
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer &amp; Phone</th>
                <th className="py-3 px-4">Delivery Location</th>
                <th className="py-3 px-4 text-right">COD Amount</th>
                <th className="py-3 px-4">AI Confidence</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Steadfast ID</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-[13.5px] text-slate-800 divide-y divide-slate-100">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500 text-[13px]">
                    No consignments matched your search or status filter.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const highConfidence = order.aiConfidence >= 90;
                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="py-3 px-4 font-semibold text-slate-900 text-[12.5px] whitespace-nowrap">
                        {order.displayId || order.id}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-slate-900">
                          {order.customerName}
                        </div>
                        <div className="tabular-nums text-[12px] text-slate-500">
                          {order.phone}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-slate-600 text-[12.5px]">
                          {order.deliveryLocation}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right tabular-nums font-medium text-slate-900 whitespace-nowrap">
                        ৳ {order.codAmount.toLocaleString('en-US')}
                      </td>
                      <td className="py-3 px-4">
                        {highConfidence ? (
                          <span className="tabular-nums inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-medium">
                            <AppIcon name="verified" className="text-[12px]" />
                            {order.aiConfidence}%
                          </span>
                        ) : (
                          <span className="tabular-nums inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[11px] font-medium">
                            <AppIcon name="help" className="text-[12px]" />
                            {order.aiConfidence}%
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {order.status === 'READY_TO_BOOK' && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium">
                            READY_TO_BOOK
                          </span>
                        )}
                        {order.status === 'BOOKED' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[11px] font-medium">
                            <AppIcon name="local_shipping" className="text-[12px]" />
                            BOOKED
                          </span>
                        )}
                        {order.status === 'IN_TRANSIT' && (
                          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[11px] font-medium">
                            IN_TRANSIT
                          </span>
                        )}
                        {order.status === 'DELIVERED' && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white text-[11px] font-medium">
                            DELIVERED
                          </span>
                        )}
                        {order.status === 'RETURNED' && (
                          <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 text-[11px] font-medium">
                            RETURNED
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-[12px] font-medium whitespace-nowrap tabular-nums">
                        {order.steadfastId ? (
                          <span className="text-slate-700">
                            {order.steadfastId}
                          </span>
                        ) : (
                          <span className="text-slate-400">Unassigned</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        {order.status === 'READY_TO_BOOK' && (
                          <button
                            type="button"
                            onClick={() => onBookOrder(order.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <AppIcon name="local_shipping" className="text-[14px]" />
                            <span>Book</span>
                          </button>
                        )}
                        {(order.status === 'BOOKED' ||
                          order.status === 'IN_TRANSIT') && (
                          <button
                            type="button"
                            onClick={() => onInspectOrder(order, 'track')}
                            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <AppIcon name="near_me" className="text-[14px]" />
                            <span>Track</span>
                          </button>
                        )}
                        {order.status === 'DELIVERED' && (
                          <button
                            type="button"
                            onClick={() => onInspectOrder(order, 'receipt')}
                            className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <AppIcon name="receipt" className="text-[14px]" />
                            <span>Receipt</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer & Pagination Summary */}
        <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="text-[12px] text-slate-500">
            Showing 1 to {filteredOrders.length} of {totalOrdersCount} consignments · {syncText}
          </div>
          <button
            type="button"
            onClick={onViewAllOrders}
            className="inline-flex items-center gap-1 font-medium text-[12.5px] text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            <span>{t.viewAll}</span>
            <AppIcon name="arrow_forward" className="text-[15px]" />
          </button>
        </div>
      </div>
    </>
  );
}
