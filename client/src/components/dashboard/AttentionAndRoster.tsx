'use client';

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

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setSyncText('Synchronized just now');
    }, 550);
  };

  return (
    <>
      {/* 5. Needs Attention Priority Panel */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-100 p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#d3e4fe] flex items-center justify-center text-[#0059bb]">
              <span className="material-symbols-outlined text-[20px]">
                {attentionItems.length > 0 ? 'warning' : 'verified'}
              </span>
            </div>
            <h3 className="text-[16px] font-bold text-[#0b1c30]">
              {attentionItems.length > 0
                ? `${attentionItems.length} ${t.attentionSuffix}`
                : t.allClearTitle}
            </h3>
          </div>

          {attentionItems.length > 0 && (
            <button
              type="button"
              onClick={onBatchVerify}
              className="px-3 py-1.5 rounded-lg bg-[#eff4ff] text-[#0b1c30] hover:bg-[#e5eeff] font-semibold text-[13px] shrink-0 transition-colors border border-[#bbcbb9]/40 cursor-pointer"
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
                  className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 p-3 bg-[#eff4ff] rounded-lg hover:bg-[#e5eeff] transition-colors"
                >
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 min-w-0">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isError ? 'bg-[#ba1a1a]' : 'bg-[#0059bb]'
                      }`}
                    />
                    <span className="font-medium text-[14px] text-[#0b1c30] truncate">
                      {item.customerName}
                    </span>
                    <span
                      className={`text-[12px] font-semibold shrink-0 ${
                        isError ? 'text-[#ba1a1a]' : 'text-[#565e74]'
                      }`}
                    >
                      {item.phone}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                        isError
                          ? 'bg-[#ffdad6] text-[#93000a]'
                          : 'bg-[#d3e4fe] text-[#0059bb]'
                      }`}
                    >
                      {item.issueType}
                    </span>
                    <span className="text-[12px] text-[#565e74] truncate hidden sm:inline">
                      {item.detail}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onResolveAttention(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-[#0b1c30] font-semibold text-[12px] shadow-xs hover:bg-[#dce9ff] transition-colors shrink-0 cursor-pointer"
                  >
                    <span
                      className={`material-symbols-outlined text-[15px] ${
                        isError ? 'text-[#ba1a1a]' : 'text-[#0059bb]'
                      }`}
                    >
                      {isError ? 'phone_in_talk' : 'edit_location'}
                    </span>
                    <span>{item.actionLabel}</span>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-3 bg-[#64ff92]/15 rounded-lg text-[13px] text-[#005224] font-medium flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">
              check_circle
            </span>
            <span>
              All customer phone numbers (+880) and Thana mappings are validated for Steadfast dispatch.
            </span>
          </div>
        )}
      </div>

      {/* 6. Recent Dispatch Roster Table */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-100 overflow-hidden flex flex-col">
        {/* Table Card Header */}
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-[18px] leading-[26px] font-semibold text-[#0b1c30]">
              {t.rosterTitle}
            </h2>
            <p className="text-[12px] text-[#565e74] mt-0.5">
              {t.rosterSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 relative">
            <button
              type="button"
              onClick={() => setFilterOpen((prev) => !prev)}
              title="Filter orders"
              className={`p-2 rounded-lg transition-colors cursor-pointer flex items-center gap-1 text-[12px] font-semibold ${
                statusFilter !== 'ALL'
                  ? 'bg-[#d8e2ff] text-[#0059bb]'
                  : 'bg-[#eff4ff] text-[#565e74] hover:text-[#0b1c30]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                filter_list
              </span>
              {statusFilter !== 'ALL' && <span>{statusFilter}</span>}
            </button>

            <button
              type="button"
              onClick={handleRefresh}
              title="Refresh"
              className="p-2 rounded-lg bg-[#eff4ff] text-[#565e74] hover:text-[#0b1c30] transition-colors cursor-pointer"
            >
              <span
                className={`material-symbols-outlined text-[18px] ${
                  isRefreshing ? 'animate-spin text-[#006d32]' : ''
                }`}
              >
                refresh
              </span>
            </button>

            {filterOpen && (
              <div className="absolute right-0 top-11 w-44 bg-white rounded-xl shadow-xl border border-[#bbcbb9]/40 p-1.5 z-30">
                {STATUS_FILTERS.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setStatusFilter(st);
                      setFilterOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[#eff4ff] text-[#0059bb]'
                        : 'text-[#0b1c30] hover:bg-slate-50'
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
              <tr className="bg-[#eff4ff] text-[12px] text-[#565e74] uppercase tracking-wider font-medium">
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
            <tbody className="text-[14px] text-[#0b1c30] divide-y divide-[#eff4ff]">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-[#565e74] text-[13px]">
                    No consignments matched your search or status filter.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const highConfidence = order.aiConfidence >= 90;
                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-[#eff4ff]/60 transition-colors"
                    >
                      <td className="py-3 px-4 font-semibold text-[#0059bb] text-[12px] whitespace-nowrap">
                        {order.id}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-[#0b1c30]">
                          {order.customerName}
                        </div>
                        <div className="text-[12px] font-medium text-[#565e74]">
                          {order.phone}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-[#0b1c30] text-[12px]">
                          {order.deliveryLocation}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-[#0b1c30] whitespace-nowrap">
                        ৳ {order.codAmount.toLocaleString('en-US')}
                      </td>
                      <td className="py-3 px-4">
                        {highConfidence ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#64ff92]/30 text-[#005224] text-[11px] font-bold">
                            <span className="material-symbols-outlined text-[13px] text-[#006d32]">
                              verified
                            </span>
                            {order.aiConfidence}%
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#d3e4fe] text-[#0059bb] text-[11px] font-semibold">
                            <span className="material-symbols-outlined text-[13px] text-[#0059bb]">
                              help
                            </span>
                            {order.aiConfidence}%
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {order.status === 'READY_TO_BOOK' && (
                          <span className="px-2 py-0.5 rounded-full bg-[#d8e2ff] text-[#0059bb] text-[11px] font-semibold">
                            READY_TO_BOOK
                          </span>
                        )}
                        {order.status === 'BOOKED' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#00d166] text-[#005324] text-[11px] font-bold">
                            <span className="material-symbols-outlined text-[13px]">
                              local_shipping
                            </span>
                            BOOKED
                          </span>
                        )}
                        {order.status === 'IN_TRANSIT' && (
                          <span className="px-2 py-0.5 rounded-full bg-[#e5eeff] text-[#0059bb] text-[11px] font-semibold">
                            IN_TRANSIT
                          </span>
                        )}
                        {order.status === 'DELIVERED' && (
                          <span className="px-2 py-0.5 rounded-full bg-[#213145] text-[#eaf1ff] text-[11px] font-semibold">
                            DELIVERED
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-[12px] font-medium whitespace-nowrap">
                        {order.steadfastId ? (
                          <span className="text-[#0b1c30]">
                            {order.steadfastId}
                          </span>
                        ) : (
                          <span className="text-[#565e74]">Unassigned</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        {order.status === 'READY_TO_BOOK' && (
                          <button
                            type="button"
                            onClick={() => onBookOrder(order.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#00d166] text-[#005324] font-semibold text-[12px] hover:brightness-95 transition-all cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[15px]">
                              local_shipping
                            </span>
                            <span>Book</span>
                          </button>
                        )}
                        {(order.status === 'BOOKED' ||
                          order.status === 'IN_TRANSIT') && (
                          <button
                            type="button"
                            onClick={() => onInspectOrder(order, 'track')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#e5eeff] text-[#0b1c30] font-semibold text-[12px] hover:bg-[#dce9ff] transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[15px]">
                              near_me
                            </span>
                            <span>Track</span>
                          </button>
                        )}
                        {order.status === 'DELIVERED' && (
                          <button
                            type="button"
                            onClick={() => onInspectOrder(order, 'receipt')}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#e5eeff] text-[#0b1c30] font-semibold text-[12px] hover:bg-[#dce9ff] transition-colors cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-[15px]">
                              receipt
                            </span>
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
        <div className="p-4 bg-[#eff4ff]/40 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="text-[12px] text-[#565e74]">
            Showing 1 to {filteredOrders.length} of {totalOrdersCount} consignments · {syncText}
          </div>
          <button
            type="button"
            onClick={onViewAllOrders}
            className="inline-flex items-center gap-1 font-semibold text-[13px] text-[#0059bb] hover:underline cursor-pointer"
          >
            <span>{t.viewAll}</span>
            <span className="material-symbols-outlined text-[16px]">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
