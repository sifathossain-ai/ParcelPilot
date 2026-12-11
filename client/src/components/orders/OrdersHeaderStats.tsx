'use client';

import AppIcon from '@/components/ui/AppIcon';
import React from 'react';
import Link from 'next/link';
import { formatBdtAmount, OrdersCopy } from '@/data/ordersMock';

interface OrdersHeaderStatsProps {
  t: OrdersCopy;
  totalOrders: number;
  unfulfilledCount: number;
  readyToBookCount: number;
  todaysCod: number;
  aiParsingAvg: string;
  reviewCount: number;
  syncing: boolean;
  syncLabel: string;
  onSyncSteadfast: () => void;
  onExportCsv: () => void;
  onBatchPrint: () => void;
}

export default function OrdersHeaderStats({
  t,
  totalOrders,
  unfulfilledCount,
  readyToBookCount,
  todaysCod,
  aiParsingAvg,
  reviewCount,
  syncing,
  syncLabel,
  onSyncSteadfast,
  onExportCsv,
  onBatchPrint,
}: OrdersHeaderStatsProps) {
  return (
    <>
      {/* Top Action & Statistics Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline flex-wrap gap-2.5">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {t.pageTitle}
            </h1>
            <span className="text-sm font-normal text-slate-500 tabular-nums">
              {totalOrders} {t.totalOrdersSuffix}
            </span>
          </div>
          <p className="text-[13.5px] text-slate-500">{t.subtitle}</p>
        </div>

        {/* Quick Operations Toolbar */}
        <div className="flex items-center flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={onExportCsv}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-[13px] transition-colors cursor-pointer"
          >
            <AppIcon name="download" className="text-[16px] text-slate-500" />
            <span>{t.exportCsv}</span>
          </button>

          <button
            type="button"
            onClick={onBatchPrint}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-[13px] transition-colors cursor-pointer"
          >
            <AppIcon name="print" className="text-[16px] text-slate-500" />
            <span>{t.batchPrint}</span>
          </button>

          <Link
            href="/dashboard/new-order"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 font-medium text-[13px] transition-colors"
          >
            <AppIcon name="add" className="text-[18px]" />
            <span>{t.newOrder}</span>
          </Link>
        </div>
      </div>

      {/* Operational Metric Strips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {/* Card 1: Unfulfilled */}
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-slate-500">
              {t.unfulfilled}
            </span>
            <AppIcon name="local_shipping" className="text-[18px] text-slate-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="text-[24px] leading-none font-semibold text-slate-900 tabular-nums">
              {unfulfilledCount}
            </span>
            <span className="text-[11.5px] font-medium text-slate-500 tabular-nums">
              {readyToBookCount} {t.readyToBookNote}
            </span>
          </div>
        </div>

        {/* Card 2: Today's COD */}
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-slate-500">
              {t.todaysCod}
            </span>
            <AppIcon name="payments" className="text-[18px] text-slate-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="text-[24px] leading-none font-semibold text-slate-900 tabular-nums">
              ৳ {formatBdtAmount(todaysCod)}
            </span>
            <span className="text-[11.5px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md tabular-nums">
              +14.2%
            </span>
          </div>
        </div>

        {/* Card 3: AI Parsing */}
        <div className="p-4 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-slate-500">
              {t.aiParsing}
            </span>
            <AppIcon name="auto_fix_high" className="text-[18px] text-slate-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="text-[24px] leading-none font-semibold text-slate-900 tabular-nums">
              {aiParsingAvg}%
            </span>
            <span className="text-[11.5px] font-medium text-slate-500 tabular-nums">
              {reviewCount} {t.reviewsSuffix}
            </span>
          </div>
        </div>

        {/* Card 4: Steadfast Sync */}
        <button
          type="button"
          onClick={onSyncSteadfast}
          title="Click to sync Steadfast webhooks"
          className="p-4 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between text-left hover:border-slate-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between w-full">
            <span className="text-[12px] font-medium text-slate-500">
              {t.steadfastSync}
            </span>
            <AppIcon name="cloud_done" className="text-[18px] text-slate-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-2 w-full">
            <span className="text-[24px] leading-none font-semibold text-slate-900">
              {t.operational}
            </span>
            <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-emerald-700">
              <AppIcon
                name="sync"
                className={`text-[13px] ${syncing ? 'animate-spin' : ''}`}
              />
              {syncLabel}
            </span>
          </div>
        </button>
      </div>
    </>
  );
}
