'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ConfidenceFilter,
  DATE_RANGE_OPTIONS,
  DateRangePreset,
  DISTRICT_FILTERS,
  formatBdtAmount,
  OrdersCopy,
  OrderStatusFilter,
} from '@/data/ordersMock';

interface StatusCounts {
  ALL: number;
  PENDING: number;
  READY_TO_BOOK: number;
  BOOKED: number;
  DELIVERED: number;
  RETURNED: number;
}

interface OrdersFiltersBarProps {
  t: OrdersCopy;
  lang: 'EN' | 'BN';
  statusFilter: OrderStatusFilter;
  onStatusChange: (next: OrderStatusFilter) => void;
  statusCounts: StatusCounts;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  districtFilter: string;
  onDistrictChange: (value: string) => void;
  districtCounts: Record<string, number>;
  datePreset: DateRangePreset;
  onDatePresetChange: (preset: DateRangePreset) => void;
  confidenceFilter: ConfidenceFilter;
  onConfidenceChange: (value: ConfidenceFilter) => void;
  onResetFilters: () => void;
  selectedCount: number;
  selectedCodTotal: number;
  onBulkBookSteadfast: () => void;
  onBulkCancel: () => void;
  onClearSelection: () => void;
}

export default function OrdersFiltersBar({
  t,
  lang,
  statusFilter,
  onStatusChange,
  statusCounts,
  searchQuery,
  onSearchChange,
  districtFilter,
  onDistrictChange,
  districtCounts,
  datePreset,
  onDatePresetChange,
  confidenceFilter,
  onConfidenceChange,
  onResetFilters,
  selectedCount,
  selectedCodTotal,
  onBulkBookSteadfast,
  onBulkCancel,
  onClearSelection,
}: OrdersFiltersBarProps) {
  const [dateMenuOpen, setDateMenuOpen] = useState(false);
  const dateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dateRef.current && !dateRef.current.contains(e.target as Node)) {
        setDateMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const currentDateOption =
    DATE_RANGE_OPTIONS.find((item) => item.key === datePreset) ||
    DATE_RANGE_OPTIONS[0];

  const tabs: {
    key: OrderStatusFilter;
    label: string;
    count: number;
    icon?: string;
    iconColor?: string;
    idleText: string;
    idlePill: string;
    hoverBg: string;
  }[] = [
    {
      key: 'ALL',
      label: t.tabs.ALL,
      count: statusCounts.ALL,
      idleText: 'text-[#565e74]',
      idlePill: 'bg-[#e5eeff] text-[#565e74]',
      hoverBg: 'hover:bg-[#eff4ff] hover:text-[#0b1c30]',
    },
    {
      key: 'PENDING',
      label: t.tabs.PENDING,
      count: statusCounts.PENDING,
      idleText: 'text-[#565e74]',
      idlePill: 'bg-[#e5eeff] text-[#565e74]',
      hoverBg: 'hover:bg-[#eff4ff] hover:text-[#0b1c30]',
    },
    {
      key: 'READY_TO_BOOK',
      label: t.tabs.READY_TO_BOOK,
      count: statusCounts.READY_TO_BOOK,
      idleText: 'text-[#0059bb]',
      idlePill: 'bg-[#d8e2ff] text-[#0059bb]',
      hoverBg: 'hover:bg-[#d8e2ff]/40',
    },
    {
      key: 'BOOKED',
      label: t.tabs.BOOKED,
      count: statusCounts.BOOKED,
      icon: 'local_shipping',
      iconColor: 'text-[#006d32]',
      idleText: 'text-[#0b1c30]',
      idlePill: 'bg-[#00d166] text-[#005324]',
      hoverBg: 'hover:bg-[#e5eeff]',
    },
    {
      key: 'DELIVERED',
      label: t.tabs.DELIVERED,
      count: statusCounts.DELIVERED,
      icon: 'task_alt',
      iconColor: 'text-[#0b1c30]',
      idleText: 'text-[#0b1c30]',
      idlePill: 'bg-[#213145] text-[#eaf1ff]',
      hoverBg: 'hover:bg-[#e5eeff]',
    },
    {
      key: 'RETURNED',
      label: t.tabs.RETURNED,
      count: statusCounts.RETURNED,
      idleText: 'text-[#ba1a1a]',
      idlePill: 'bg-[#ffdad6] text-[#93000a]',
      hoverBg: 'hover:bg-[#ffdad6]/40',
    },
  ];

  return (
    <>
      {/* Status Tabs Navigation Strip */}
      <div className="flex items-center overflow-x-auto pb-2 mb-4 gap-1.5">
        {tabs.map((tab) => {
          const isActive = statusFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onStatusChange(tab.key)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium text-[12px] shadow-2xs shrink-0 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0b1c30] text-white'
                  : `bg-white ${tab.idleText} ${tab.hoverBg} border border-[#bbcbb9]/30`
              }`}
            >
              {tab.icon && (
                <span
                  className={`material-symbols-outlined text-[15px] ${
                    isActive ? 'text-[#00d166]' : tab.iconColor
                  }`}
                >
                  {tab.icon}
                </span>
              )}
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full font-semibold text-[11px] leading-none tabular-nums ${
                  isActive ? 'bg-white/20 text-[#f8f9ff]' : tab.idlePill
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Deep Filters Bar */}
      <div className="p-4 rounded-xl bg-white shadow-2xs border border-[#bbcbb9]/25 mb-4 flex flex-col lg:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full lg:max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#565e74] text-[18px] pointer-events-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full h-9 pl-9 pr-8 bg-[#eff4ff] border border-[#bbcbb9]/40 rounded-lg text-[12px] text-[#0b1c30] placeholder:text-[#565e74] focus:outline-none focus:ring-1 focus:ring-[#0059bb]/30 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear table search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#565e74] hover:text-[#0b1c30] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">close</span>
            </button>
          )}
        </div>

        <div className="flex items-center flex-wrap gap-2 w-full lg:w-auto justify-start lg:justify-end">
          {/* District Dropdown */}
          <div className="relative">
            <select
              value={districtFilter}
              onChange={(e) => onDistrictChange(e.target.value)}
              className="h-9 pl-3 pr-7 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/40 text-[#0b1c30] font-medium text-[12px] appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#0059bb]/25 shadow-2xs"
            >
              {DISTRICT_FILTERS.map((dist) => (
                <option key={dist} value={dist}>
                  {dist === 'All Districts'
                    ? dist
                    : `${dist} (${districtCounts[dist] ?? 0})`}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-[#565e74] pointer-events-none text-[16px]">
              expand_more
            </span>
          </div>

          {/* Date Range Picker */}
          <div className="relative" ref={dateRef}>
            <button
              type="button"
              onClick={() => setDateMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/40 text-[#0b1c30] font-medium text-[12px] shadow-2xs hover:bg-[#e5eeff] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] text-[#565e74]">
                calendar_today
              </span>
              <span>
                {lang === 'BN'
                  ? currentDateOption.labelBn
                  : currentDateOption.label}
              </span>
              <span className="material-symbols-outlined text-[14px] text-[#565e74]">
                expand_more
              </span>
            </button>

            {dateMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-44 bg-white rounded-xl shadow-xl border border-[#bbcbb9]/40 p-1.5 z-30">
                {DATE_RANGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      onDatePresetChange(opt.key);
                      setDateMenuOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer ${
                      datePreset === opt.key
                        ? 'bg-[#d8e2ff] text-[#0059bb] font-semibold'
                        : 'text-[#0b1c30] hover:bg-[#eff4ff]'
                    }`}
                  >
                    {lang === 'BN' ? opt.labelBn : opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Confidence Filter */}
          <div className="relative">
            <select
              value={confidenceFilter}
              onChange={(e) =>
                onConfidenceChange(e.target.value as ConfidenceFilter)
              }
              className="h-9 pl-3 pr-7 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/40 text-[#0b1c30] font-medium text-[12px] appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#0059bb]/25 shadow-2xs"
            >
              <option value="ALL">{t.confidenceAll}</option>
              <option value="HIGH">{t.confidenceHigh}</option>
              <option value="REVIEW">{t.confidenceReview}</option>
              <option value="LOW">{t.confidenceLow}</option>
            </select>
            <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-[#565e74] pointer-events-none text-[16px]">
              expand_more
            </span>
          </div>

          {/* Reset Filters */}
          <button
            type="button"
            onClick={onResetFilters}
            title={t.resetFilters}
            className="h-9 w-9 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/40 text-[#565e74] hover:text-[#ba1a1a] hover:bg-[#ffdad6]/40 flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              restart_alt
            </span>
          </button>
        </div>
      </div>

      {/* Bulk Action Floating Bar */}
      {selectedCount > 0 && (
        <div className="px-4 py-2 rounded-xl bg-[#0b1c30] text-white shadow-sm mb-4 flex flex-wrap items-center justify-between gap-2 border border-slate-700">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00d166] text-[18px]">
              check_box
            </span>
            <span className="text-[12px] font-medium text-white tabular-nums">
              <span className="font-bold text-[#00d166]">
                {selectedCount} {t.selected}
              </span>{' '}
              (৳ {formatBdtAmount(selectedCodTotal)})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBulkBookSteadfast}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-[#00d166] text-[#005324] font-semibold text-[12px] shadow-2xs hover:brightness-105 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">
                inventory_2
              </span>
              <span>{t.bookSteadfast}</span>
            </button>

            <button
              type="button"
              onClick={onBulkCancel}
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-[#ffdad6]/20 text-[#ffb4ab] hover:bg-[#ffdad6]/35 font-medium text-[12px] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">block</span>
              <span>{t.cancelSelected}</span>
            </button>

            <button
              type="button"
              onClick={onClearSelection}
              title="Dismiss selection"
              className="p-1 text-[#cbdbf5] hover:text-white rounded-lg hover:bg-white/10 ml-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
