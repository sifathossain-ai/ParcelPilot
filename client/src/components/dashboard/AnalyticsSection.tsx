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

const CALM_STATUS_COLORS = ['#1e293b', '#10b981', '#64748b', '#f43f5e'];
const DONUT_CIRCUMFERENCE = 2 * Math.PI * 68;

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
          color: CALM_STATUS_COLORS[0],
        },
        {
          label: 'In Transit',
          labelBn: 'ট্রানজিটে আছে',
          count: inTransitCount,
          percent: totalOrdersCount > 0 ? Math.round((inTransitCount / totalOrdersCount) * 100) : 0,
          color: CALM_STATUS_COLORS[1],
        },
        {
          label: 'Ready to Book',
          labelBn: 'বুকিংয়ের জন্য প্রস্তুত',
          count: readyToBookCount,
          percent: totalOrdersCount > 0 ? Math.round((readyToBookCount / totalOrdersCount) * 100) : 0,
          color: CALM_STATUS_COLORS[2],
        },
        {
          label: 'Returned / Exception',
          labelBn: 'রিটার্ন / সমস্যা',
          count: returnedCount,
          percent: totalOrdersCount > 0 ? Math.round((returnedCount / totalOrdersCount) * 100) : 0,
          color: CALM_STATUS_COLORS[3],
          isError: true,
        },
      ]
    : STATUS_BREAKDOWN_ITEMS.map((item, idx) => ({
        ...item,
        color: CALM_STATUS_COLORS[idx] ?? item.color,
      }));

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
  const deliveredRate =
    isLiveBackend && totalOrdersCount > 0
      ? `${Math.round((deliveredCount / totalOrdersCount) * 100)}%`
      : '94.2%';

  const donutSegments = breakdownItems.reduce<
    { label: string; color: string; length: number; offset: number }[]
  >((acc, item) => {
    const prevLength = acc.reduce((sum, seg) => sum + seg.length, 0);
    const length = (item.percent / 100) * DONUT_CIRCUMFERENCE;
    acc.push({
      label: item.label,
      color: item.color,
      length,
      offset: -prevLength,
    });
    return acc;
  }, []);

  return (
    <>
      {/* Top Row KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Total Orders */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-slate-500">
              {t.kpiTotal}
            </span>
            <AppIcon name="package_2" className="text-[18px] text-slate-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="tabular-nums text-[28px] leading-none font-semibold tracking-tight text-slate-900">
              {totalOrdersCount}
            </span>
            <span className="text-[11.5px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
              +14%
            </span>
          </div>
        </div>

        {/* KPI 2: Ready to Book */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-slate-500">
              {t.kpiReady}
            </span>
            <AppIcon name="schedule_send" className="text-[18px] text-slate-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="tabular-nums text-[28px] leading-none font-semibold tracking-tight text-slate-900">
              {readyToBookCount}
            </span>
            <span className="text-[11.5px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
              Pending
            </span>
          </div>
        </div>

        {/* KPI 3: In Transit */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-slate-500">
              {t.kpiTransit}
            </span>
            <AppIcon name="local_shipping" className="text-[18px] text-slate-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="tabular-nums text-[28px] leading-none font-semibold tracking-tight text-slate-900">
              {inTransitCount}
            </span>
            <span className="text-[11.5px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
              Steadfast
            </span>
          </div>
        </div>

        {/* KPI 4: Delivered */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-slate-500">
              {t.kpiDelivered}
            </span>
            <AppIcon name="done_all" className="text-[18px] text-slate-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="tabular-nums text-[28px] leading-none font-semibold tracking-tight text-slate-900">
              {deliveredCount}
            </span>
            <span className="tabular-nums text-[11.5px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
              {deliveredRate}
            </span>
          </div>
        </div>
      </div>

      {/* Main Analytics & Visuals Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2/3 width): Orders & Deliveries Trend */}
        <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-xl border border-slate-200/80 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-[15.5px] font-semibold text-slate-900">
                {t.trendTitle}
              </h2>
              <span className="text-[12px] text-slate-500">
                {currentSeries.subtitle}
              </span>
            </div>

            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/70 self-start sm:self-auto">
              {(['Daily', 'Weekly', 'Monthly'] as TrendRange[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setRange(item);
                    setHoveredIdx(null);
                  }}
                  className={`px-3 py-1 text-[12px] font-medium rounded-md transition-all cursor-pointer ${
                    range === item
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900'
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
              className="absolute top-2 -translate-x-1/2 bg-slate-900 text-white px-3 py-1.5 rounded-lg shadow-md text-[11.5px] z-10 pointer-events-none transition-all duration-150 whitespace-nowrap"
            >
              <div className="text-[11px] font-medium text-slate-300">
                {activePoint.dateLabel}
              </div>
              <div className="tabular-nums font-semibold">
                {activePoint.delivered} Delivered · ৳
                {activePoint.codTotal.toLocaleString('en-US')} COD
              </div>
              <div className="text-[10.5px] text-slate-400">
                Steadfast: {activePoint.onTimeRate} on-time
              </div>
            </div>

            <svg
              className="w-full h-56 overflow-visible"
              fill="none"
              viewBox="0 0 760 220"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="ppChartGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid Lines */}
              <line stroke="#f1f5f9" strokeWidth="1" x1="0" x2="760" y1="40" y2="40" />
              <line stroke="#f1f5f9" strokeWidth="1" x1="0" x2="760" y1="90" y2="90" />
              <line stroke="#f1f5f9" strokeWidth="1" x1="0" x2="760" y1="140" y2="140" />
              <line stroke="#f1f5f9" strokeWidth="1" x1="0" x2="760" y1="190" y2="190" />

              {/* Area Fill */}
              <path d={areaPath} fill="url(#ppChartGradient)" />

              {/* Reference Dashed Line (Gross Bookings) */}
              <path
                d={refLinePath}
                stroke="#cbd5e1"
                strokeDasharray="4 4"
                strokeWidth="1.75"
              />

              {/* Primary Smooth Line (Deliveries) */}
              <path
                d={mainLinePath}
                stroke="#10b981"
                strokeLinecap="round"
                strokeWidth="2.25"
              />

              {/* Active Vertical Guide & Dot */}
              <line
                stroke="#cbd5e1"
                strokeDasharray="2 2"
                strokeWidth="1.25"
                x1={activePoint.x}
                x2={activePoint.x}
                y1="20"
                y2="190"
              />
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                fill="#10b981"
                r="5"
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
            <div className="flex justify-between text-[11.5px] text-slate-400 px-1 pt-2 font-medium">
              {currentSeries.xAxis.map((label, idx) => (
                <span
                  key={label}
                  className={
                    idx === currentSeries.xAxis.length - 1
                      ? 'font-semibold text-slate-700'
                      : ''
                  }
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Clean Legend Footer */}
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[12px] text-slate-500">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {t.deliveredLegend}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-slate-300" />
                {t.grossLegend}
              </span>
            </div>
            <span className="text-slate-600 font-medium">
              {currentSeries.turnaround}
            </span>
          </div>
        </div>

        {/* Right Column (1/3 width): Status Breakdown */}
        <div className="bg-white p-5 sm:p-6 rounded-xl border border-slate-200/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-[15.5px] font-semibold text-slate-900">
                {t.statusTitle}
              </h2>
              <AppIcon name="pie_chart" className="text-slate-400 text-[18px]" />
            </div>
            <p className="text-[12px] text-slate-500 mt-0.5">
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
                strokeWidth="18"
              />
              {donutSegments.map((seg) => (
                <circle
                  key={seg.label}
                  cx="90"
                  cy="90"
                  fill="transparent"
                  r="68"
                  stroke={seg.color}
                  strokeDasharray={`${seg.length.toFixed(1)} ${DONUT_CIRCUMFERENCE.toFixed(1)}`}
                  strokeDashoffset={seg.offset.toFixed(1)}
                  strokeWidth="18"
                />
              ))}
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="tabular-nums text-[24px] leading-tight font-semibold text-slate-900">
                {totalOrdersCount}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                {t.active}
              </span>
            </div>
          </div>

          {/* Breakdown Legend */}
          <div className="flex flex-col gap-2.5 pt-2">
            {breakdownItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between text-[13px]"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-xs shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-slate-600">
                    {lang === 'BN' ? item.labelBn : item.label}
                  </span>
                </div>
                <div className="flex items-center gap-2 tabular-nums">
                  <span
                    className={`font-medium text-[13px] ${
                      item.isError && item.count > 0 ? 'text-rose-600' : 'text-slate-900'
                    }`}
                  >
                    {item.count}
                  </span>
                  <span className="text-[12px] text-slate-400 w-9 text-right">
                    {item.percent}%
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
