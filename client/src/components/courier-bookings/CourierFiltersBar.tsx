'use client';

import AppIcon from '@/components/ui/AppIcon';
import React, { useEffect, useRef, useState } from 'react';
import {
  CourierBookingsCopy,
  CourierPartnerKey,
  DateFilterKey,
  StatusTabKey,
} from '@/data/courierBookingsMock';

interface CourierFiltersBarProps {
  t: CourierBookingsCopy;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  partnerFilter: CourierPartnerKey;
  onPartnerChange: (val: CourierPartnerKey) => void;
  dateFilter: DateFilterKey;
  onDateChange: (val: DateFilterKey) => void;
  statusTab: StatusTabKey;
  onStatusTabChange: (val: StatusTabKey) => void;
  tabCounts: Record<StatusTabKey, number>;
  onExportCsv: () => void;
}

export default function CourierFiltersBar({
  t,
  searchQuery,
  onSearchChange,
  partnerFilter,
  onPartnerChange,
  dateFilter,
  onDateChange,
  statusTab,
  onStatusTabChange,
  tabCounts,
  onExportCsv,
}: CourierFiltersBarProps) {
  const [dateMenuOpen, setDateMenuOpen] = useState(false);
  const dateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (dateRef.current && !dateRef.current.contains(e.target as Node)) {
        setDateMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const dateLabels: Record<DateFilterKey, string> = {
    TODAY_PRESET: t.dateTodayLabel,
    TODAY_ONLY: `${t.dateTodayLabel} (Only)`,
    YESTERDAY: t.dateYesterdayLabel,
    LAST_7_DAYS: t.dateWeekLabel,
  };

  const tabs: {
    key: StatusTabKey;
    label: string;
    count: number;
  }[] = [
    { key: 'ALL', label: t.tabAll, count: tabCounts.ALL },
    { key: 'IN_REVIEW', label: t.tabInReview, count: tabCounts.IN_REVIEW },
    { key: 'IN_TRANSIT_GROUP', label: t.tabInTransit, count: tabCounts.IN_TRANSIT_GROUP },
    { key: 'OUT_FOR_DELIVERY', label: t.tabOutForDelivery, count: tabCounts.OUT_FOR_DELIVERY },
    { key: 'DELIVERED', label: t.tabDelivered, count: tabCounts.DELIVERED },
    { key: 'RETURN_RTO', label: t.tabReturn, count: tabCounts.RETURN_RTO },
  ];

  return (
    <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 flex flex-col gap-3">
      {/* Top Filter Row */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Live Search Bar */}
        <div className="relative flex-1 max-w-md">
          <AppIcon name="search" className="absolute left-3 top-2.5 text-slate-400 text-[16px] pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full h-9 pl-9 pr-8 bg-slate-50 border border-slate-200 rounded-lg text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <AppIcon name="close" className="text-[16px]" />
            </button>
          )}
        </div>

        {/* Partner Dropdown, Date Picker & Export */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <select
              aria-label="Filter by courier partner"
              value={partnerFilter}
              onChange={(e) => onPartnerChange(e.target.value as CourierPartnerKey)}
              className="h-9 pl-3 pr-8 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-lg text-[13px] font-medium text-slate-700 appearance-none focus:outline-none focus:border-emerald-600 cursor-pointer transition-colors"
            >
              <option value="steadfast">{t.partnerSteadfast}</option>
              <option value="all">{t.partnerAll}</option>
              <option value="pathao">{t.partnerPathao}</option>
              <option value="redx">{t.partnerRedx}</option>
              <option value="paperfly">{t.partnerPaperfly}</option>
            </select>
            <AppIcon name="expand_more" className="absolute right-2.5 top-2.5 text-[16px] text-slate-400 pointer-events-none" />
          </div>

          {/* Date Preset Dropdown */}
          <div className="relative" ref={dateRef}>
            <button
              type="button"
              onClick={() => setDateMenuOpen((prev) => !prev)}
              className="h-9 px-3 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 text-slate-700 rounded-lg text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <AppIcon name="calendar_today" className="text-[15px] text-slate-400" />
              <span>{dateLabels[dateFilter]}</span>
              <AppIcon name="arrow_drop_down" className="text-[15px] text-slate-400" />
            </button>

            {dateMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-44 bg-white rounded-xl shadow-lg border border-slate-200/80 p-1.5 z-30">
                {(Object.keys(dateLabels) as DateFilterKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      onDateChange(key);
                      setDateMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer ${
                      dateFilter === key
                        ? 'bg-slate-100 text-slate-900 font-medium'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {dateLabels[key]}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onExportCsv}
            title={t.exportCsv}
            aria-label={t.exportCsv}
            className="h-9 w-9 flex items-center justify-center bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer"
          >
            <AppIcon name="download" className="text-[16px]" />
          </button>
        </div>
      </div>

      {/* Status Segmented Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto pt-1 border-t border-slate-100">
        {tabs.map((tab) => {
          const isActive = statusTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onStatusTabChange(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab.label}{' '}
              <span className={`tabular-nums ${isActive ? 'text-slate-300' : 'text-slate-400'}`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
