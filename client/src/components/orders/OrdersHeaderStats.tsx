'use client';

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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center flex-wrap gap-2.5">
            <h1 className="text-[26px] sm:text-[32px] leading-tight font-bold text-[#0b1c30] tracking-tight">
              {t.pageTitle}
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#e5eeff] text-[#3c4a3d] text-[12px] font-semibold tracking-wide shadow-2xs tabular-nums">
              <span className="w-2 h-2 rounded-full bg-[#00d166]" />
              {totalOrders} {t.totalOrdersSuffix}
            </span>
          </div>
          <p className="text-[14px] text-[#565e74]">{t.subtitle}</p>
        </div>

        {/* Quick Operations Toolbar */}
        <div className="flex items-center flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={onExportCsv}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-white text-[#0b1c30] font-medium text-[13px] shadow-2xs border border-[#bbcbb9]/35 hover:bg-[#eff4ff] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-[#565e74]">
              download
            </span>
            <span>{t.exportCsv}</span>
          </button>

          <button
            type="button"
            onClick={onBatchPrint}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-white text-[#0b1c30] font-medium text-[13px] shadow-2xs border border-[#bbcbb9]/35 hover:bg-[#eff4ff] transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-[#565e74]">
              print
            </span>
            <span>{t.batchPrint}</span>
          </button>

          <Link
            href="/dashboard/new-order"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#00d166] text-[#005324] font-semibold text-[13px] shadow-2xs hover:brightness-95 transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            <span>{t.newOrder}</span>
          </Link>
        </div>
      </div>

      {/* Operational Metric Strips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Card 1: Unfulfilled */}
        <div className="p-4 rounded-xl bg-white shadow-2xs flex items-center justify-between border border-[#bbcbb9]/30">
          <div className="flex flex-col">
            <span className="text-[11px] text-[#565e74] uppercase tracking-wider font-semibold">
              {t.unfulfilled}
            </span>
            <span className="text-[24px] leading-8 text-[#0b1c30] mt-0.5 font-bold tabular-nums">
              {unfulfilledCount}
            </span>
            <span className="text-[12px] text-[#0059bb] flex items-center gap-1 mt-0.5 font-medium">
              <span className="material-symbols-outlined text-[14px]">bolt</span>
              {readyToBookCount} {t.readyToBookNote}
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-[#d8e2ff]/55 flex items-center justify-center text-[#0059bb] shrink-0">
            <span className="material-symbols-outlined text-[22px]">
              local_shipping
            </span>
          </div>
        </div>

        {/* Card 2: Today's COD */}
        <div className="p-4 rounded-xl bg-white shadow-2xs flex items-center justify-between border border-[#bbcbb9]/30">
          <div className="flex flex-col">
            <span className="text-[11px] text-[#565e74] uppercase tracking-wider font-semibold">
              {t.todaysCod}
            </span>
            <span className="text-[24px] leading-8 text-[#0b1c30] mt-0.5 font-bold tabular-nums">
              ৳ {formatBdtAmount(todaysCod)}
            </span>
            <span className="text-[12px] text-[#006d32] flex items-center gap-1 mt-0.5 font-medium">
              <span className="material-symbols-outlined text-[14px]">
                trending_up
              </span>
              +14.2%
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-[#64ff92]/40 flex items-center justify-center text-[#006d32] shrink-0">
            <span className="material-symbols-outlined text-[22px]">
              payments
            </span>
          </div>
        </div>

        {/* Card 3: AI Parsing */}
        <div className="p-4 rounded-xl bg-white shadow-2xs flex items-center justify-between border border-[#bbcbb9]/30">
          <div className="flex flex-col">
            <span className="text-[11px] text-[#565e74] uppercase tracking-wider font-semibold">
              {t.aiParsing}
            </span>
            <span className="text-[24px] leading-8 text-[#0b1c30] mt-0.5 font-bold tabular-nums">
              {aiParsingAvg}%
            </span>
            <span className="text-[12px] text-[#3c4a3d] flex items-center gap-1 mt-0.5">
              <span className="material-symbols-outlined text-[14px]">
                verified
              </span>
              {reviewCount} {t.reviewsSuffix}
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-[#dce9ff] flex items-center justify-center text-[#0b1c30] shrink-0">
            <span className="material-symbols-outlined text-[22px]">
              auto_fix_high
            </span>
          </div>
        </div>

        {/* Card 4: Steadfast Sync */}
        <button
          type="button"
          onClick={onSyncSteadfast}
          title="Click to sync Steadfast webhooks"
          className="p-4 rounded-xl bg-white shadow-2xs flex items-center justify-between border border-[#bbcbb9]/30 text-left hover:border-[#006d32]/40 transition-colors cursor-pointer"
        >
          <div className="flex flex-col">
            <span className="text-[11px] text-[#565e74] uppercase tracking-wider font-semibold">
              {t.steadfastSync}
            </span>
            <span className="text-[24px] leading-8 text-[#0b1c30] mt-0.5 font-bold">
              {t.operational}
            </span>
            <span className="text-[12px] text-[#006d32] flex items-center gap-1 mt-0.5 font-medium">
              <span
                className={`material-symbols-outlined text-[14px] ${
                  syncing ? 'animate-spin' : ''
                }`}
              >
                sync
              </span>
              {syncLabel}
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-[#e5eeff] flex items-center justify-center text-[#3c4a3d] shrink-0">
            <span className="material-symbols-outlined text-[22px]">
              cloud_done
            </span>
          </div>
        </button>
      </div>
    </>
  );
}
