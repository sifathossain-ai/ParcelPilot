'use client';

import React from 'react';
import { COURIER_SPLIT_MOCK, OrdersCopy } from '@/data/ordersMock';

interface OrdersInsightsStripProps {
  t: OrdersCopy;
  reviewQueueCount: number;
  aiParsingAvg: string;
  onConfigureRouting: () => void;
  onBatchResolveThanas: () => void;
  onReviewQueue: () => void;
  onCallRider: () => void;
}

export default function OrdersInsightsStrip({
  t,
  reviewQueueCount,
  aiParsingAvg,
  onConfigureRouting,
  onBatchResolveThanas,
  onReviewQueue,
  onCallRider,
}: OrdersInsightsStripProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
      {/* Card 1: Courier Split */}
      <div className="p-4 rounded-xl bg-white shadow-2xs border border-[#bbcbb9]/30 flex flex-col justify-between">
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[14px] text-[#0b1c30] font-semibold">
              {t.insights.courierSplit}
            </h3>
            <span className="text-[12px] font-semibold text-[#565e74]">
              Oct 2025
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#dce9ff] overflow-hidden flex my-2">
            {COURIER_SPLIT_MOCK.map((item) => (
              <div
                key={item.name}
                style={{ width: `${item.percent}%`, backgroundColor: item.color }}
              />
            ))}
          </div>

          <div className="flex flex-col gap-1.5 text-[12px] mt-1">
            {COURIER_SPLIT_MOCK.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between"
              >
                <span className="flex items-center gap-1.5 text-[#0b1c30]">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </span>
                <span className="font-bold text-[#0b1c30] tabular-nums">
                  {item.count} ({item.percent}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2.5 mt-3 border-t border-[#e5eeff] flex items-center justify-between">
          <span className="text-[12px] text-[#565e74]">
            {t.insights.autoRoutingOn}
          </span>
          <button
            type="button"
            onClick={onConfigureRouting}
            className="text-[#0059bb] font-semibold text-[12px] hover:underline cursor-pointer"
          >
            {t.insights.configure}
          </button>
        </div>
      </div>

      {/* Card 2: AI Parsing Queue */}
      <div className="p-4 rounded-xl bg-white shadow-2xs border border-[#bbcbb9]/30 flex flex-col justify-between">
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#006d32] text-[18px]">
                auto_awesome
              </span>
              <h3 className="text-[14px] text-[#0b1c30] font-semibold">
                {t.insights.aiQueue}
              </h3>
            </div>
            <span className="text-[12px] text-[#006d32] font-medium tabular-nums">
              {aiParsingAvg}% {t.insights.avgSuffix}
            </span>
          </div>

          <p className="text-[12px] text-[#3c4a3d] mb-2.5 leading-relaxed">
            {reviewQueueCount} {t.insights.aiQueueDesc}
          </p>

          <div className="p-2 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/30 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#0059bb] text-[16px]">
                bolt
              </span>
              <span className="font-medium text-[12px] text-[#0b1c30]">
                {t.insights.batchResolve}
              </span>
            </div>
            <button
              type="button"
              onClick={onBatchResolveThanas}
              className="px-2.5 py-1 rounded bg-[#0070ea] text-white font-semibold text-[12px] shadow-2xs hover:brightness-105 transition-all cursor-pointer"
            >
              {t.insights.apply}
            </button>
          </div>
        </div>

        <div className="pt-2.5 mt-3 border-t border-[#e5eeff] flex items-center justify-between">
          <span className="text-[12px] text-[#565e74]">
            {t.insights.mappedAreas}
          </span>
          <button
            type="button"
            onClick={onReviewQueue}
            className="text-[#0059bb] font-semibold text-[12px] hover:underline cursor-pointer"
          >
            {t.insights.reviewAll}
          </button>
        </div>
      </div>

      {/* Card 3: Fulfillment Hub */}
      <div className="p-4 rounded-xl bg-white shadow-2xs border border-[#bbcbb9]/30 flex flex-col justify-between">
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[14px] text-[#0b1c30] font-semibold">
              {t.insights.fulfillmentHub}
            </h3>
            <span className="material-symbols-outlined text-[#565e74] text-[18px]">
              hub
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#eff4ff]">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#006d32] text-[16px]">
                  done_all
                </span>
                <span className="font-medium text-[12px] text-[#0b1c30]">
                  {t.insights.bulkManifest}
                </span>
              </div>
              <span className="text-[12px] font-semibold text-[#565e74]">
                {t.insights.parcelsCount}
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-[#eff4ff]">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#0059bb] text-[16px]">
                  schedule
                </span>
                <span className="font-medium text-[12px] text-[#0b1c30]">
                  {t.insights.pickupSlot}
                </span>
              </div>
              <span className="text-[12px] text-[#006d32] font-semibold">
                {t.insights.onTime}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-2.5 mt-3 border-t border-[#e5eeff] flex items-center justify-between">
          <span className="text-[12px] text-[#565e74]">
            {t.insights.riderLabel}
          </span>
          <button
            type="button"
            onClick={onCallRider}
            className="text-[#0059bb] font-semibold text-[12px] hover:underline cursor-pointer"
          >
            {t.insights.callRider}
          </button>
        </div>
      </div>
    </div>
  );
}
