'use client';

import AppIcon from '@/components/ui/AppIcon';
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
    <div className="flex flex-col gap-5 mb-5">
      {/* Page Title & Action Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[24px] leading-tight tracking-tight font-semibold text-slate-900">
            {t.title}
          </h1>
          <p className="text-[13.5px] text-slate-500 mt-0.5">{t.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onGenerateManifest}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 bg-white text-slate-700 text-[13px] font-medium rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <AppIcon name="description" className="text-[16px] text-slate-500" />
            <span>{t.generateManifest}</span>
          </button>
          <button
            type="button"
            onClick={onOpenBookModal}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-medium rounded-lg transition-colors cursor-pointer"
          >
            <AppIcon name="add" className="text-[16px]" />
            <span>{t.bookConsignment}</span>
          </button>
        </div>
      </div>

      {/* 4 Minimal Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-slate-500">
              {t.bookedToday}
            </span>
            <span className="w-2 h-2 rounded-full bg-slate-400" />
          </div>
          <span className="mt-2.5 text-[24px] leading-8 font-semibold text-slate-900 tabular-nums">
            {bookedTodayCount}
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-slate-500">
              {t.inTransit}
            </span>
            <span className="w-2 h-2 rounded-full bg-blue-500" />
          </div>
          <span className="mt-2.5 text-[24px] leading-8 font-semibold text-slate-900 tabular-nums">
            {inTransitCount}
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-slate-500">
              {t.delivered24h}
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <div className="mt-2.5 flex items-baseline justify-between gap-2 flex-wrap">
            <span className="text-[24px] leading-8 font-semibold text-slate-900 tabular-nums">
              {deliveredCount}
            </span>
            <span className="text-[12px] font-medium text-emerald-700 tabular-nums">
              {formatBdt(deliveredCodTotal)} {t.codLabel}
            </span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200/80 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-slate-500">
              {t.rtoReturned}
            </span>
            <span className="w-2 h-2 rounded-full bg-rose-500" />
          </div>
          <span className="mt-2.5 text-[24px] leading-8 font-semibold text-slate-900 tabular-nums">
            {rtoCount}
          </span>
        </div>
      </div>
    </div>
  );
}
