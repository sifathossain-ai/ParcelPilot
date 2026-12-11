'use client';

import AppIcon from '@/components/ui/AppIcon';
import React from 'react';
import {
  ConsignmentRecord,
  ConsignmentStatus,
  CourierBookingsCopy,
  formatBdt,
} from '@/data/courierBookingsMock';

const DRAWER_STATUS_STYLE: Record<
  ConsignmentStatus,
  { label: string; className: string }
> = {
  IN_REVIEW: { label: 'In Review', className: 'bg-slate-100 text-slate-700' },
  PICKED_UP: { label: 'Picked Up', className: 'bg-sky-50 text-sky-700' },
  IN_TRANSIT: { label: 'In Transit', className: 'bg-blue-50 text-blue-700' },
  OUT_FOR_DELIVERY: {
    label: 'Out for Delivery',
    className: 'bg-amber-50 text-amber-700',
  },
  DELIVERED: { label: 'Delivered', className: 'bg-emerald-50 text-emerald-700' },
  RETURN_RTO: { label: 'Returned', className: 'bg-rose-50 text-rose-700' },
};

interface CourierWebhookDrawerProps {
  t: CourierBookingsCopy;
  consignment: ConsignmentRecord;
  onPrintLabel: (row: ConsignmentRecord) => void;
  onNotifySms: (row: ConsignmentRecord) => void;
  onCallRider: (row: ConsignmentRecord) => void;
}

export default function CourierWebhookDrawer({
  t,
  consignment,
  onPrintLabel,
  onNotifySms,
  onCallRider,
}: CourierWebhookDrawerProps) {
  const statusPill = DRAWER_STATUS_STYLE[consignment.status];

  return (
    <div className="w-full xl:w-[340px] shrink-0 flex flex-col gap-4">
      {/* Tracking Inspector */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 flex flex-col gap-4">
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
          <span className="text-[15px] font-semibold text-slate-900 tracking-tight">
            {t.liveWebhookLog}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-emerald-700">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {t.syncActive}
          </span>
        </div>

        {/* Selected Consignment Meta Card */}
        <div className="bg-slate-50/80 border border-slate-200/70 p-3.5 rounded-lg flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[12.5px] font-semibold text-slate-900 tabular-nums">
              {consignment.trackingCode}
            </span>
            <span
              className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${statusPill.className}`}
            >
              {statusPill.label}
            </span>
          </div>
          <div className="flex items-center justify-between text-[13.5px] font-medium text-slate-900 mt-1">
            <span>{consignment.recipientName}</span>
            <span className="font-semibold text-emerald-700 tabular-nums">
              {formatBdt(consignment.codAmount)} {t.codLabel}
            </span>
          </div>
          <div className="text-[12px] text-slate-500 flex items-start gap-1.5">
            <AppIcon name="pin_drop" className="text-[14px] text-slate-400 shrink-0 mt-0.5" />
            <span>{consignment.fullDestination}</span>
          </div>
          <div className="text-[11.5px] text-slate-400 pt-1 border-t border-slate-200/60 flex items-center justify-between">
            <span>{consignment.hubNode}</span>
            <span className="tabular-nums">{consignment.partner}</span>
          </div>
        </div>

        {/* Chronological Scan Timeline */}
        <div className="flex flex-col">
          <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400 mb-3">
            {t.dispatchHistory}
          </div>
          <div className="relative pl-5 flex flex-col gap-4 before:absolute before:left-[5px] before:top-1.5 before:bottom-1.5 before:w-[1.5px] before:bg-slate-200">
            {consignment.timeline.map((evt, idx) => {
              const isLatest = evt.active || idx === 0;
              return (
                <div key={`${evt.title}-${idx}`} className="relative flex flex-col gap-0.5">
                  <span
                    className={`absolute -left-[20px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-white ${
                      isLatest ? 'bg-emerald-600' : 'bg-slate-300'
                    }`}
                  />
                  <span
                    className={`text-[13px] font-medium leading-snug ${
                      isLatest ? 'text-slate-900' : 'text-slate-600'
                    }`}
                  >
                    {evt.title}
                  </span>
                  <span className="text-[12px] text-slate-500">{evt.subtitle}</span>
                  <span className="text-[11px] text-slate-400 mt-0.5">
                    {evt.timestamp}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onPrintLabel(consignment)}
            className="w-full h-9 px-4 bg-slate-900 hover:bg-slate-800 text-white text-[12.5px] font-medium rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <AppIcon name="print" className="text-[16px]" />
            <span>{t.printThermalLabel}</span>
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onNotifySms(consignment)}
              className="h-9 px-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[12px] font-medium rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <AppIcon name="sms" className="text-[14px] text-slate-500" />
              <span>{t.notifySms}</span>
            </button>
            <button
              type="button"
              onClick={() => onCallRider(consignment)}
              className="h-9 px-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[12px] font-medium rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <AppIcon name="phone" className="text-[14px] text-slate-500" />
              <span>{t.callRider}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Courier SLA Performance Summary */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold text-slate-900">
            {t.slaTitle}
          </span>
          <span className="text-[12px] text-emerald-700 font-medium">{t.onTime}</span>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-slate-500">{t.insideDhaka}</span>
            <span className="font-semibold text-slate-900 tabular-nums">96.4%</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-600 h-full rounded-full w-[96.4%]" />
          </div>

          <div className="flex items-center justify-between text-[12px] mt-1">
            <span className="text-slate-500">{t.outsideDhaka}</span>
            <span className="font-semibold text-slate-900 tabular-nums">91.8%</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-slate-700 h-full rounded-full w-[91.8%]" />
          </div>
        </div>

        <p className="text-[11.5px] text-slate-500 pt-2 border-t border-slate-100">
          {t.nextPickupNote}
        </p>
      </div>
    </div>
  );
}
