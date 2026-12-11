'use client';

import AppIcon from '@/components/ui/AppIcon';
import React, { useState } from 'react';
import {
  TrendRange,
  TREND_DATA,
  STATUS_BREAKDOWN_ITEMS,
  DASHBOARD_COPY,
} from '@/data/dashboardMock';

interface AnalyticsSectionProps {
  lang: 'EN' | 'BN';
  totalOrdersCount: number;
  readyToBookCount: number;
  inTransitCount: number;
  deliveredCount: number;
  returnedCount?: number;
  isLiveBackend?: boolean;
}

function buildSmoothPath(coords: { x: number; y: number }[]): string {
  if (coords.length === 0) return '';
  let d = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 1; i < coords.length; i++) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const midX = (prev.x + curr.x) / 2;
    d += ` C ${midX} ${prev.y}, ${midX} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  return d;
}

export default function AnalyticsSection({
  lang,
  totalOrdersCount,
  readyToBookCount,
  inTransitCount,
  deliveredCount,
  returnedCount = 0,
  isLiveBackend = false,
}: AnalyticsSectionProps) {
  const breakdownItems = isLiveBackend
    ? [
        {
          label: 'Delivered',
          labelBn: 'ডেলিভার্ড',
          count: deliveredCount,
          percent: totalOrdersCount > 0 ? Math.round((deliveredCount / totalOrdersCount) * 100) : 0,
          color: '#213145',
        },
        {
          label: 'In Transit',
          labelBn: 'ট্রানজিটে আছে',
          count: inTransitCount,
          percent: totalOrdersCount > 0 ? Math.round((inTransitCount / totalOrdersCount) * 100) : 0,
          color: '#00d166',
        },
        {
          label: 'Ready to Book',
          labelBn: 'বুকিংয়ের জন্য প্রস্তুত',
          count: readyToBookCount,
          percent: totalOrdersCount > 0 ? Math.round((readyToBookCount / totalOrdersCount) * 100) : 0,
          color: '#0070ea',
        },
        {
          label: 'Returned / Exception',
          labelBn: 'রিটার্ন / সমস্যা',
          count: returnedCount,
          percent: totalOrdersCount > 0 ? Math.round((returnedCount / totalOrdersCount) * 100) : 0,
          color: '#ba1a1a',
          isError: true,
        },
      ]
    : STATUS_BREAKDOWN_ITEMS;
  const [range, setRange] = useState<TrendRange>('Daily');
  const currentSeries = TREND_DATA[range];
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeIdx = hoveredIdx ?? currentSeries.activeDefaultIndex;
  const activePoint = currentSeries.points[activeIdx] || currentSeries.points[4];

  const mainLinePath = buildSmoothPath(
    currentSeries.points.map((p) => ({ x: p.x, y: p.y })),
  );
  const areaPath = `${mainLinePath} L 760 200 L 0 200 Z`;
  const refLinePath = buildSmoothPath(
    currentSeries.points.map((p) => ({ x: p.x, y: p.refY })),
  );

  const tooltipLeftPercent = Math.min(82, Math.max(18, (activePoint.x / 760) * 100));
  const t = DASHBOARD_COPY[lang];

  return (
    <>
      {/* Top Row KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Total Orders */}
        <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-100 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="text-[12px] text-[#565e74] uppercase tracking-wider font-medium">
              {t.kpiTotal}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#e5eeff] flex items-center justify-center text-[#0b1c30]">
              <AppIcon name="package_2" className="text-[18px]" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-[32px] leading-[40px] tracking-tight font-bold text-[#0b1c30]">
              {totalOrdersCount}
            </span>
            <span className="inline-flex items-center gap-0.5 text-[#006d32] text-[12px] font-semibold bg-[#64ff92]/25 px-2 py-0.5 rounded-full">
              <AppIcon name="trending_up" className="text-[14px]" />
              +14%
            </span>
          </div>
        </div>

        {/* KPI 2: Ready to Book */}
        <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-100 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="text-[12px] text-[#565e74] uppercase tracking-wider font-medium">
              {t.kpiReady}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#dce9ff] flex items-center justify-center text-[#0059bb]">
              <AppIcon name="schedule_send" className="text-[18px]" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-[32px] leading-[40px] tracking-tight font-bold text-[#0b1c30]">
              {readyToBookCount}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#d8e2ff] text-[#0059bb] text-[12px] font-semibold">
              Pending
            </span>
          </div>
        </div>

        {/* KPI 3: In Transit */}
        <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-100 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="text-[12px] text-[#565e74] uppercase tracking-wider font-medium">
              {t.kpiTransit}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#64ff92]/30 flex items-center justify-center text-[#006d32]">
              <AppIcon name="local_shipping" className="text-[18px]" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-[32px] leading-[40px] tracking-tight font-bold text-[#0b1c30]">
              {inTransitCount}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#00d166]/20 text-[#006d32] text-[12px] font-bold">
              Steadfast
            </span>
          </div>
        </div>

        {/* KPI 4: Delivered */}
        <div className="bg-white p-4 rounded-xl shadow-xs border border-slate-100 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="text-[12px] text-[#565e74] uppercase tracking-wider font-medium">
              {t.kpiDelivered}
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#213145] flex items-center justify-center text-[#eaf1ff]">
              <AppIcon name="done_all" className="text-[18px]" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-[32px] leading-[40px] tracking-tight font-bold text-[#0b1c30]">
              {deliveredCount}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#dce9ff] text-[#0b1c30] text-[12px] font-semibold">
              94.2% Rate
            </span>
          </div>
        </div>
      </div>

      {/* Main Analytics & Visuals Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2/3 width): Orders & Deliveries Trend */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-xs border border-slate-100 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-[18px] leading-[26px] font-semibold text-[#0b1c30]">
                {t.trendTitle}
              </h2>
              <span className="text-[12px] text-[#565e74]">
                {currentSeries.subtitle}
              </span>
            </div>

            <div className="flex items-center bg-[#e5eeff] p-1 rounded-lg self-start sm:self-auto">
              {(['Daily', 'Weekly', 'Monthly'] as TrendRange[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setRange(item);
                    setHoveredIdx(null);
                  }}
                  className={`px-3 py-1 text-[12px] font-semibold rounded transition-all cursor-pointer ${
                    range === item
                      ? 'bg-white text-[#0b1c30] shadow-xs'
                      : 'text-[#565e74] hover:text-[#0b1c30]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Trend Area Chart */}
          <div className="relative w-full mt-4">
            {/* Floating Tooltip */}
            <div
              style={{ left: `${tooltipLeftPercent}%` }}
              className="absolute top-3 -translate-x-1/2 bg-[#213145] text-[#eaf1ff] px-3 py-1.5 rounded-lg shadow-xl text-[12px] z-10 pointer-events-none transition-all duration-150 whitespace-nowrap"
            >
              <div className="font-bold text-[#64ff92]">
                {activePoint.dateLabel}
              </div>
              <div>
                {activePoint.delivered} Delivered · ৳
                {activePoint.codTotal.toLocaleString('en-US')} COD
              </div>
              <div className="text-[10px] text-[#bec6e0]">
                Steadfast: {activePoint.onTimeRate} on-time
              </div>
            </div>

            <svg
              className="w-full h-56 text-[#006d32] overflow-visible"
              fill="none"
              viewBox="0 0 760 220"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="ppChartGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#00D166" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#00D166" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid Lines */}
              <line stroke="#eff4ff" strokeWidth="1" x1="0" x2="760" y1="40" y2="40" />
              <line stroke="#eff4ff" strokeWidth="1" x1="0" x2="760" y1="90" y2="90" />
              <line stroke="#eff4ff" strokeWidth="1" x1="0" x2="760" y1="140" y2="140" />
              <line stroke="#eff4ff" strokeWidth="1" x1="0" x2="760" y1="190" y2="190" />

              {/* Area Fill */}
              <path d={areaPath} fill="url(#ppChartGradient)" />

              {/* Reference Dashed Line (Gross Bookings) */}
              <path
                d={refLinePath}
                stroke="#adc7ff"
                strokeDasharray="4 4"
                strokeWidth="2"
              />

              {/* Primary Smooth Line (Deliveries) */}
              <path
                d={mainLinePath}
                stroke="#00D166"
                strokeLinecap="round"
                strokeWidth="3"
              />

              {/* Active Vertical Guide & Dot */}
              <line
                stroke="#00D166"
                strokeDasharray="2 2"
                strokeWidth="1.5"
                x1={activePoint.x}
                x2={activePoint.x}
                y1="20"
                y2="190"
              />
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                fill="#00D166"
                r="5.5"
                stroke="#ffffff"
                strokeWidth="2"
              />

              {/* Invisible Hit Areas for Smooth Hover Interaction */}
              {currentSeries.points.map((pt, idx) => (
                <circle
                  key={pt.label}
                  cx={pt.x}
                  cy={pt.y}
                  r="22"
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                />
              ))}
            </svg>

            {/* X Axis Labels */}
            <div className="flex justify-between text-[12px] text-[#565e74] px-1 pt-2 font-medium">
              {currentSeries.xAxis.map((label, idx) => (
                <span
                  key={label}
                  className={
                    idx === currentSeries.xAxis.length - 1
                      ? 'font-bold text-[#0b1c30]'
                      : ''
                  }
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Insight Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#565e74] bg-[#eff4ff] px-4 py-2 rounded-lg">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00d166]" />
                {t.deliveredLegend}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#adc7ff]" />
                {t.grossLegend}
              </span>
            </div>
            <span className="text-[#0b1c30] font-semibold">
              {currentSeries.turnaround}
            </span>
          </div>
        </div>

        {/* Right Column (1/3 width): Status Breakdown */}
        <div className="bg-white p-6 rounded-xl shadow-xs border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] leading-[26px] font-semibold text-[#0b1c30]">
                {t.statusTitle}
              </h2>
              <AppIcon name="pie_chart" className="text-[#565e74] text-[20px]" />
            </div>
            <p className="text-[12px] text-[#565e74] mt-0.5">
              {t.statusSubtitle}
            </p>
          </div>

          {/* Donut Chart */}
          <div className="relative flex items-center justify-center my-4">
            <svg className="w-44 h-44 -rotate-90" viewBox="0 0 180 180">
              <circle
                cx="90"
                cy="90"
                fill="transparent"
                r="68"
                stroke="#f1f5f9"
                strokeWidth="20"
              />
              {/* Delivered 68% */}
              <circle
                cx="90"
                cy="90"
                fill="transparent"
                r="68"
                stroke="#213145"
                strokeDasharray="290.5 427.2"
                strokeDashoffset="0"
                strokeWidth="20"
              />
              {/* In Transit 22% */}
              <circle
                cx="90"
                cy="90"
                fill="transparent"
                r="68"
                stroke="#00D166"
                strokeDasharray="94 427.2"
                strokeDashoffset="-290.5"
                strokeWidth="20"
              />
              {/* Ready to Book 7% */}
              <circle
                cx="90"
                cy="90"
                fill="transparent"
                r="68"
                stroke="#0070ea"
                strokeDasharray="29.9 427.2"
                strokeDashoffset="-384.5"
                strokeWidth="20"
              />
              {/* Returned / Exception 3% */}
              <circle
                cx="90"
                cy="90"
                fill="transparent"
                r="68"
                stroke="#ba1a1a"
                strokeDasharray="12.8 427.2"
                strokeDashoffset="-414.4"
                strokeWidth="20"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[24px] leading-[32px] font-bold text-[#0b1c30]">
                {totalOrdersCount}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#565e74]">
                {t.active}
              </span>
            </div>
          </div>

          {/* Breakdown Legend */}
          <div className="flex flex-col gap-2 pt-2">
            {breakdownItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between text-[14px]"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-[#0b1c30]">
                    {lang === 'BN' ? item.labelBn : item.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`font-semibold text-[13px] ${
                      item.isError ? 'text-[#ba1a1a]' : 'text-[#0b1c30]'
                    }`}
                  >
                    {item.count}
                  </span>
                  <span className="text-[12px] text-[#565e74]">
                    ({item.percent}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
