'use client';

import React from 'react';
import { CourierBookingsCopy, formatBdt } from '@/data/courierBookingsMock';

interface CourierHeaderStatsProps {
  t: CourierBookingsCopy;
  bookedTodayCount: number;
  inTransitCount: number;
  deliveredCount: number;
  deliveredCodTotal: number;
  rtoCount: number;
  onGenerateManifest: () => void;
  onOpenBookModal: () => void;
}

export default function CourierHeaderStats({
  t,
  bookedTodayCount,
  inTransitCount,
  deliveredCount,
  deliveredCodTotal,
  rtoCount,
  onGenerateManifest,
  onOpenBookModal,
}: CourierHeaderStatsProps) {
  return (
    <div className="flex flex-col gap-6 mb-6">
      {/* Breadcrumb & Control Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col">
          <div className="flex items-center gap-1 text-[12px] font-medium text-[#565e74]">
            <span>{t.breadcrumbParent}</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-[#0b1c30] font-semibold">{t.breadcrumbCurrent}</span>
          </div>
          <h1 className="text-[28px] sm:text-[32px] leading-[1.2] tracking-[-0.02em] font-bold text-[#0b1c30] mt-1">
            {t.title}
          </h1>
          <p className="text-[14px] text-[#565e74] mt-0.5">{t.subtitle}</p>
        </div>

        {/* Action Button Group */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onGenerateManifest}
            className="inline-flex items-center gap-1.5 h-10 px-4 bg-white text-[#0b1c30] text-[13px] font-semibold rounded-lg shadow-sm border border-[#bbcbb9]/30 hover:bg-[#eff4ff] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-[#565e74]">
              description
            </span>
            <span>{t.generateManifest}</span>
          </button>
          <button
            type="button"
            onClick={onOpenBookModal}
            className="inline-flex items-center gap-1.5 h-10 px-4 bg-[#00d166] text-[#005324] text-[13px] font-semibold rounded-lg shadow-sm hover:brightness-95 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">add_task</span>
            <span>{t.bookConsignment}</span>
          </button>
        </div>
      </div>

      {/* 4 Quick Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Booked Today */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-[#bbcbb9]/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#565e74]">
              {t.bookedToday}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#0059bb]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
            <span className="text-[24px] leading-8 font-bold text-[#0b1c30] tabular-nums">
              {bookedTodayCount}
            </span>
            <span className="text-[12px] font-medium text-[#006d32] inline-flex items-center">
              <span className="material-symbols-outlined text-[14px]">arrow_upward</span>
              {t.vsYesterday}
            </span>
          </div>
          <span className="text-[12px] text-[#565e74] mt-1">{t.pickupCutoff}</span>
        </div>

        {/* In Transit */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-[#bbcbb9]/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#565e74]">
              {t.inTransit}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#0070ea] animate-pulse" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
            <span className="text-[24px] leading-8 font-bold text-[#0b1c30] tabular-nums">
              {inTransitCount}
            </span>
            <span className="text-[12px] font-medium text-[#0059bb]">
              {t.acrossHubs}
            </span>
          </div>
          <span className="text-[12px] text-[#565e74] mt-1">{t.avgTransit}</span>
        </div>

        {/* Delivered (24h) */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-[#bbcbb9]/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#565e74]">
              {t.delivered24h}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#00d166]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
            <span className="text-[24px] leading-8 font-bold text-[#0b1c30] tabular-nums">
              {deliveredCount}
            </span>
            <span className="text-[12px] font-medium text-[#006d32] tabular-nums">
              {formatBdt(deliveredCodTotal)} {t.codLabel}
            </span>
          </div>
          <span className="text-[12px] text-[#565e74] mt-1">{t.settlementQueued}</span>
        </div>

        {/* RTO / Returned */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-[#bbcbb9]/20 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#565e74]">
              {t.rtoReturned}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#ba1a1a]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5 flex-wrap">
            <span className="text-[24px] leading-8 font-bold text-[#ba1a1a] tabular-nums">
              {rtoCount}
            </span>
            <span className="text-[12px] font-medium text-[#ba1a1a]">
              {t.returnRate}
            </span>
          </div>
          <span className="text-[12px] text-[#565e74] mt-1">{t.phoneUnreachable}</span>
        </div>
      </div>
    </div>
  );
}
