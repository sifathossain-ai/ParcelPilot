'use client';

import AppIcon from '@/components/ui/AppIcon';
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

  const tabs: { key: OrderStatusFilter; label: string; count: number }[] = [
    { key: 'ALL', label: t.tabs.ALL, count: statusCounts.ALL },
    { key: 'PENDING', label: t.tabs.PENDING, count: statusCounts.PENDING },
    {
      key: 'READY_TO_BOOK',
      label: t.tabs.READY_TO_BOOK,
      count: statusCounts.READY_TO_BOOK,
    },
    { key: 'BOOKED', label: t.tabs.BOOKED, count: statusCounts.BOOKED },
    { key: 'DELIVERED', label: t.tabs.DELIVERED, count: statusCounts.DELIVERED },
    { key: 'RETURNED', label: t.tabs.RETURNED, count: statusCounts.RETURNED },
  ];

  return (
    <>
      {/* Status Tabs Navigation Strip */}
      <div className="flex items-center overflow-x-auto pb-1 mb-3 gap-1.5">
        {tabs.map((tab) => {
          const isActive = statusFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onStatusChange(tab.key)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium text-[12px] shrink-0 transition-colors cursor-pointer border ${
                isActive
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md font-medium text-[11px] leading-none tabular-nums ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Deep Filters Bar */}
      <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 mb-4 flex flex-col lg:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full lg:max-w-md">
          <AppIcon
            name="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[17px] pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full h-9 pl-9 pr-8 bg-slate-50 border border-slate-200 rounded-lg text-[12.5px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-slate-400 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear table search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <AppIcon name="close" className="text-[15px]" />
            </button>
          )}
        </div>

        <div className="flex items-center flex-wrap gap-2 w-full lg:w-auto justify-start lg:justify-end">
          {/* District Dropdown */}
          <div className="relative">
            <select
              value={districtFilter}
              onChange={(e) => onDistrictChange(e.target.value)}
              className="h-9 pl-3 pr-7 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 font-medium text-[12px] appearance-none cursor-pointer focus:bg-white focus:outline-none focus:border-slate-400 transition-colors"
            >
              {DISTRICT_FILTERS.map((dist) => (
                <option key={dist} value={dist}>
                  {dist === 'All Districts'
                    ? dist
                    : `${dist} (${districtCounts[dist] ?? 0})`}
                </option>
              ))}
            </select>
            <AppIcon
              name="expand_more"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-[16px]"
            />
          </div>

          {/* Date Range Picker */}
          <div className="relative" ref={dateRef}>
            <button
              type="button"
              onClick={() => setDateMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 font-medium text-[12px] hover:bg-slate-100/80 transition-colors cursor-pointer"
            >
              <AppIcon name="calendar_today" className="text-[15px] text-slate-400" />
              <span>
                {lang === 'BN'
                  ? currentDateOption.labelBn
                  : currentDateOption.label}
              </span>
              <AppIcon name="expand_more" className="text-[14px] text-slate-400" />
            </button>

            {dateMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-44 bg-white rounded-xl shadow-lg border border-slate-200/80 p-1.5 z-30">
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
                        ? 'bg-slate-100 text-slate-900 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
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
              className="h-9 pl-3 pr-7 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 font-medium text-[12px] appearance-none cursor-pointer focus:bg-white focus:outline-none focus:border-slate-400 transition-colors"
            >
              <option value="ALL">{t.confidenceAll}</option>
              <option value="HIGH">{t.confidenceHigh}</option>
              <option value="REVIEW">{t.confidenceReview}</option>
              <option value="LOW">{t.confidenceLow}</option>
            </select>
            <AppIcon
              name="expand_more"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-[16px]"
            />
          </div>

          {/* Reset Filters */}
          <button
            type="button"
            onClick={onResetFilters}
            title={t.resetFilters}
            className="h-9 w-9 rounded-lg bg-slate-50 border border-slate-200 text-slate-500 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            <AppIcon name="restart_alt" className="text-[17px]" />
          </button>
        </div>
      </div>

      {/* Bulk Action Floating Bar */}
      {selectedCount > 0 && (
        <div className="px-4 py-2.5 rounded-xl bg-slate-900 text-white mb-4 flex flex-wrap items-center justify-between gap-2 border border-slate-800">
          <div className="flex items-center gap-2">
            <AppIcon name="check_box" className="text-emerald-400 text-[18px]" />
            <span className="text-[12.5px] font-medium text-white tabular-nums">
              <span className="font-semibold text-emerald-400">
                {selectedCount} {t.selected}
              </span>{' '}
              (৳ {formatBdtAmount(selectedCodTotal)})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBulkBookSteadfast}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-[12px] transition-colors cursor-pointer"
            >
              <AppIcon name="inventory_2" className="text-[15px]" />
              <span>{t.bookSteadfast}</span>
            </button>

            <button
              type="button"
              onClick={onBulkCancel}
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-white/10 hover:bg-rose-500/20 text-slate-200 hover:text-rose-200 font-medium text-[12px] transition-colors cursor-pointer"
            >
              <AppIcon name="block" className="text-[15px]" />
              <span>{t.cancelSelected}</span>
            </button>

            <button
              type="button"
              onClick={onClearSelection}
              title="Dismiss selection"
              className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 ml-1 cursor-pointer"
            >
              <AppIcon name="close" className="text-[16px]" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
