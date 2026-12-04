'use client';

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
    idleClass: string;
    activeClass: string;
  }[] = [
    {
      key: 'ALL',
      label: t.tabAll,
      count: tabCounts.ALL,
      idleClass: 'bg-[#eff4ff] text-[#565e74] hover:text-[#0b1c30]',
      activeClass: 'bg-[#0b1c30] text-[#f8f9ff]',
    },
    {
      key: 'IN_REVIEW',
      label: t.tabInReview,
      count: tabCounts.IN_REVIEW,
      idleClass: 'bg-[#eff4ff] text-[#565e74] hover:text-[#0b1c30]',
      activeClass: 'bg-[#0b1c30] text-[#f8f9ff]',
    },
    {
      key: 'IN_TRANSIT_GROUP',
      label: t.tabInTransit,
      count: tabCounts.IN_TRANSIT_GROUP,
      idleClass: 'bg-[#0059bb]/10 text-[#0059bb] hover:bg-[#0059bb]/20',
      activeClass: 'bg-[#0059bb] text-white shadow-xs',
    },
    {
      key: 'OUT_FOR_DELIVERY',
      label: t.tabOutForDelivery,
      count: tabCounts.OUT_FOR_DELIVERY,
      idleClass: 'bg-[#eff4ff] text-[#565e74] hover:text-[#0b1c30]',
      activeClass: 'bg-[#0070ea] text-white shadow-xs',
    },
    {
      key: 'DELIVERED',
      label: t.tabDelivered,
      count: tabCounts.DELIVERED,
      idleClass: 'bg-[#006d32]/10 text-[#006d32] hover:bg-[#006d32]/20',
      activeClass: 'bg-[#006d32] text-white shadow-xs',
    },
    {
      key: 'RETURN_RTO',
      label: t.tabReturn,
      count: tabCounts.RETURN_RTO,
      idleClass: 'bg-[#ffdad6] text-[#93000a] hover:brightness-95',
      activeClass: 'bg-[#ba1a1a] text-white shadow-xs',
    },
  ];

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-[#bbcbb9]/20 flex flex-col gap-4">
      {/* Top Filter Row */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        {/* Live Search Bar */}
        <div className="relative flex-1 max-w-lg">
          <span className="material-symbols-outlined absolute left-3 top-2.5 text-[#565e74] text-[18px] pointer-events-none">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full h-10 pl-9 pr-8 bg-[#eff4ff] rounded-lg text-[14px] text-[#0b1c30] placeholder:text-[#565e74] border border-transparent focus:outline-none focus:bg-white focus:border-[#0059bb] focus:ring-2 focus:ring-[#0059bb]/20 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-2.5 text-[#565e74] hover:text-[#0b1c30] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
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
              className="h-10 pl-4 pr-8 bg-[#eff4ff] hover:bg-[#e5eeff] rounded-lg text-[14px] font-medium text-[#0b1c30] appearance-none focus:outline-none focus:ring-2 focus:ring-[#0059bb]/20 cursor-pointer transition-colors"
            >
              <option value="steadfast">{t.partnerSteadfast}</option>
              <option value="all">{t.partnerAll}</option>
              <option value="pathao">{t.partnerPathao}</option>
              <option value="redx">{t.partnerRedx}</option>
              <option value="paperfly">{t.partnerPaperfly}</option>
            </select>
            <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-[18px] text-[#565e74] pointer-events-none">
              expand_more
            </span>
          </div>

          {/* Date Preset Dropdown */}
          <div className="relative" ref={dateRef}>
            <button
              type="button"
              onClick={() => setDateMenuOpen((prev) => !prev)}
              className="h-10 px-4 bg-[#eff4ff] hover:bg-[#e5eeff] text-[#0b1c30] rounded-lg text-[14px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] text-[#565e74]">
                calendar_today
              </span>
              <span>{dateLabels[dateFilter]}</span>
              <span className="material-symbols-outlined text-[16px] text-[#565e74]">
                arrow_drop_down
              </span>
            </button>

            {dateMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-xl shadow-xl border border-[#bbcbb9]/40 p-1.5 z-30">
                {(Object.keys(dateLabels) as DateFilterKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      onDateChange(key);
                      setDateMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                      dateFilter === key
                        ? 'bg-[#eff4ff] text-[#0059bb] font-semibold'
                        : 'text-[#0b1c30] hover:bg-[#eff4ff]/60'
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
            className="h-10 w-10 flex items-center justify-center bg-[#eff4ff] hover:bg-[#e5eeff] text-[#0b1c30] rounded-lg transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-[#565e74]">
              download
            </span>
          </button>
        </div>
      </div>

      {/* Status Filter Pill Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const isActive = statusTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onStatusTabChange(tab.key)}
              className={`px-3 py-1 rounded-full text-[12px] font-semibold tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                isActive ? tab.activeClass : tab.idleClass
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          );
        })}
      </div>
    </div>
  );
}
