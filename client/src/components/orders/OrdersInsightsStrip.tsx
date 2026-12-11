'use client';

import AppIcon from '@/components/ui/AppIcon';
import React from 'react';
import { CourierSplitItem, OrdersCopy } from '@/data/ordersMock';

interface OrdersInsightsStripProps {
  t: OrdersCopy;
  reviewQueueCount: number;
  aiParsingAvg: string;
  courierSplit?: CourierSplitItem[];
  onConfigureRouting: () => void;
  onBatchResolveThanas: () => void;
  onReviewQueue: () => void;
  onCallRider: () => void;
}

const CALM_COURIER_COLORS = ['#10b981', '#3b82f6', '#94a3b8'];

const EMPTY_SPLIT: CourierSplitItem[] = [
  { name: 'Steadfast Courier', count: 0, percent: 0, color: '#10b981' },
  { name: 'Pathao Logistics', count: 0, percent: 0, color: '#3b82f6' },
  { name: 'RedX / Other', count: 0, percent: 0, color: '#94a3b8' },
];

export default function OrdersInsightsStrip({
  t,
  reviewQueueCount,
  aiParsingAvg,
  courierSplit = EMPTY_SPLIT,
  onConfigureRouting,
  onBatchResolveThanas,
  onReviewQueue,
  onCallRider,
}: OrdersInsightsStripProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-5">
      {/* Card 1: Courier Split */}
      <div className="p-4 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between">
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[14px] text-slate-900 font-semibold">
              {t.insights.courierSplit}
            </h3>
            <span className="text-[11.5px] font-medium text-slate-400">
              Live
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden flex my-2">
            {courierSplit.map((item, idx) => (
              <div
                key={item.name}
                style={{
                  width: `${item.percent}%`,
                  backgroundColor: CALM_COURIER_COLORS[idx] ?? item.color,
                }}
              />
            ))}
          </div>

          <div className="flex flex-col gap-1.5 text-[12px] mt-1">
            {courierSplit.map((item, idx) => (
              <div
                key={item.name}
                className="flex items-center justify-between"
              >
                <span className="flex items-center gap-1.5 text-slate-600">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: CALM_COURIER_COLORS[idx] ?? item.color,
                    }}
                  />
                  {item.name}
                </span>
                <span className="font-medium text-slate-900 tabular-nums">
                  {item.count} ({item.percent}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2.5 mt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[12px] text-slate-500">
            {t.insights.autoRoutingOn}
          </span>
          <button
            type="button"
            onClick={onConfigureRouting}
            className="text-slate-700 hover:text-slate-900 font-medium text-[12px] hover:underline cursor-pointer"
          >
            {t.insights.configure}
          </button>
        </div>
      </div>

      {/* Card 2: AI Parsing Queue */}
      <div className="p-4 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between">
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <AppIcon name="auto_awesome" className="text-emerald-600 text-[16px]" />
              <h3 className="text-[14px] text-slate-900 font-semibold">
                {t.insights.aiQueue}
              </h3>
            </div>
            <span className="text-[12px] text-emerald-700 font-medium tabular-nums">
              {aiParsingAvg}% {t.insights.avgSuffix}
            </span>
          </div>

          <p className="text-[12px] text-slate-500 mb-2.5 truncate">
            {reviewQueueCount} {t.insights.aiQueueDesc}
          </p>

          <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <AppIcon name="bolt" className="text-slate-500 text-[15px] shrink-0" />
              <span className="font-medium text-[12px] text-slate-800 truncate">
                {t.insights.batchResolve}
              </span>
            </div>
            <button
              type="button"
              onClick={onBatchResolveThanas}
              className="px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 text-white font-medium text-[11.5px] transition-colors shrink-0 cursor-pointer"
            >
              {t.insights.apply}
            </button>
          </div>
        </div>

        <div className="pt-2.5 mt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[12px] text-slate-500">
            {t.insights.mappedAreas}
          </span>
          <button
            type="button"
            onClick={onReviewQueue}
            className="text-slate-700 hover:text-slate-900 font-medium text-[12px] hover:underline cursor-pointer"
          >
            {t.insights.reviewAll}
          </button>
        </div>
      </div>

      {/* Card 3: Fulfillment Hub */}
      <div className="p-4 rounded-xl bg-white border border-slate-200/80 flex flex-col justify-between">
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[14px] text-slate-900 font-semibold">
              {t.insights.fulfillmentHub}
            </h3>
            <AppIcon name="hub" className="text-slate-400 text-[18px]" />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-slate-50 border border-slate-200/70">
              <div className="flex items-center gap-1.5">
                <AppIcon name="done_all" className="text-emerald-600 text-[15px]" />
                <span className="font-medium text-[12px] text-slate-800">
                  {t.insights.bulkManifest}
                </span>
              </div>
              <span className="text-[12px] font-medium text-slate-500 tabular-nums">
                {t.insights.parcelsCount}
              </span>
            </div>

            <div className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-slate-50 border border-slate-200/70">
              <div className="flex items-center gap-1.5">
                <AppIcon name="schedule" className="text-slate-500 text-[15px]" />
                <span className="font-medium text-[12px] text-slate-800">
                  {t.insights.pickupSlot}
                </span>
              </div>
              <span className="text-[12px] text-emerald-700 font-medium">
                {t.insights.onTime}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-2.5 mt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[12px] text-slate-500">
            {t.insights.riderLabel}
          </span>
          <button
            type="button"
            onClick={onCallRider}
            className="text-slate-700 hover:text-slate-900 font-medium text-[12px] hover:underline cursor-pointer"
          >
            {t.insights.callRider}
          </button>
        </div>
      </div>
    </div>
  );
}
