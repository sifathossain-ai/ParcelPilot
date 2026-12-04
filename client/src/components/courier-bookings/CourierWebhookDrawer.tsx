'use client';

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
  IN_REVIEW: { label: 'In Review', className: 'bg-[#e5eeff] text-[#0b1c30]' },
  PICKED_UP: { label: 'Picked Up', className: 'bg-[#0059bb]/15 text-[#0059bb]' },
  IN_TRANSIT: { label: 'In Transit', className: 'bg-[#e5eeff] text-[#0b1c30]' },
  OUT_FOR_DELIVERY: {
    label: 'Out for Delivery',
    className: 'bg-[#0070ea]/15 text-[#0070ea]',
  },
  DELIVERED: { label: 'Delivered', className: 'bg-[#00d166] text-[#005324]' },
  RETURN_RTO: { label: 'Return RTO', className: 'bg-[#ffdad6] text-[#93000a]' },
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
    <div className="w-full xl:w-[380px] shrink-0 flex flex-col gap-4">
      {/* Live Consignment Inspector */}
      <div className="bg-white rounded-xl shadow-sm border border-[#bbcbb9]/20 p-4 flex flex-col gap-4">
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-2 border-b border-[#eff4ff]">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#0059bb] text-[20px]">
              rss_feed
            </span>
            <span className="text-[18px] font-semibold text-[#0b1c30] tracking-tight">
              {t.liveWebhookLog}
            </span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#006d32]/10 text-[#006d32] text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#006d32] animate-ping" />
            {t.syncActive}
          </span>
        </div>

        {/* Selected Consignment Meta Card */}
        <div className="bg-[#eff4ff] p-4 rounded-lg flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-[#0059bb] tracking-wide">
              {consignment.trackingCode}
            </span>
            <span
              className={`text-[11px] font-bold px-2 py-0.5 rounded ${statusPill.className}`}
            >
              {statusPill.label}
            </span>
          </div>
          <div className="flex items-center justify-between text-[14px] font-medium text-[#0b1c30] mt-1">
            <span>{consignment.recipientName}</span>
            <span className="font-bold text-[#006d32] tabular-nums">
              {formatBdt(consignment.codAmount)} {t.codLabel}
            </span>
          </div>
          <div className="text-[12px] text-[#565e74] flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">pin_drop</span>
            <span>
              {t.destinationLabel} {consignment.fullDestination}
            </span>
          </div>
        </div>

        {/* Carrier Info Pill */}
        <div className="flex items-center justify-between py-2 px-3 bg-white rounded-lg border border-[#eff4ff] text-[12px]">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[#0059bb] text-[16px]">
              hub
            </span>
            <span className="font-medium text-[#0b1c30]">{consignment.hubNode}</span>
          </div>
          <span className="font-semibold text-[#565e74] tabular-nums">
            RID: {consignment.riderId}
          </span>
        </div>

        {/* Chronological Webhook Scan Timeline */}
        <div className="flex flex-col mt-1">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#565e74] mb-3">
            {t.dispatchHistory}
          </div>
          <div className="relative pl-6 flex flex-col gap-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-[#e5eeff]">
            {consignment.timeline.map((evt, idx) => {
              const isLatest = evt.active || idx === 0;
              return (
                <div key={`${evt.title}-${idx}`} className="relative flex flex-col gap-0.5">
                  <span
                    className={`absolute -left-[23px] top-1 w-3.5 h-3.5 rounded-full ring-4 ring-white ${
                      isLatest
                        ? 'bg-[#0059bb]'
                        : idx === consignment.timeline.length - 1
                          ? 'bg-[#d3e4fe]'
                          : 'bg-[#cbdbf5]'
                    }`}
                  />
                  <span
                    className={`text-[14px] font-medium leading-tight ${
                      idx === consignment.timeline.length - 1 && !isLatest
                        ? 'text-[#565e74]'
                        : 'text-[#0b1c30]'
                    }`}
                  >
                    {evt.title}
                  </span>
                  <span className="text-[12px] text-[#565e74]">{evt.subtitle}</span>
                  <span
                    className={`text-[10px] font-semibold mt-0.5 ${
                      isLatest ? 'text-[#0059bb]' : 'text-[#565e74]'
                    }`}
                  >
                    {evt.timestamp}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="pt-3 border-t border-[#eff4ff] flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onPrintLabel(consignment)}
            className="w-full h-10 px-4 bg-[#0059bb] hover:brightness-105 text-white text-[13px] font-semibold rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">print</span>
            <span>{t.printThermalLabel}</span>
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onNotifySms(consignment)}
              className="h-9 px-3 bg-[#eff4ff] hover:bg-[#e5eeff] text-[#0b1c30] text-[12px] font-bold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">sms</span>
              <span>{t.notifySms}</span>
            </button>
            <button
              type="button"
              onClick={() => onCallRider(consignment)}
              className="h-9 px-3 bg-[#eff4ff] hover:bg-[#e5eeff] text-[#0b1c30] text-[12px] font-bold rounded-lg flex items-center justify-center gap-1 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">phone</span>
              <span>{t.callRider}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Courier SLA Performance Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-[#bbcbb9]/20 p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-[18px] font-semibold text-[#0b1c30] tracking-tight">
            {t.slaTitle}
          </span>
          <span className="text-[12px] text-[#006d32] font-semibold">{t.onTime}</span>
        </div>

        <div className="flex flex-col gap-2 mt-0.5">
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-[#565e74]">{t.insideDhaka}</span>
            <span className="font-bold text-[#0b1c30] tabular-nums">96.4%</span>
          </div>
          <div className="w-full bg-[#eff4ff] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#00d166] h-full rounded-full w-[96.4%]" />
          </div>

          <div className="flex items-center justify-between text-[12px] mt-1">
            <span className="text-[#565e74]">{t.outsideDhaka}</span>
            <span className="font-bold text-[#0b1c30] tabular-nums">91.8%</span>
          </div>
          <div className="w-full bg-[#eff4ff] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#0070ea] h-full rounded-full w-[91.8%]" />
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-[#eff4ff]/80 flex items-center gap-2 text-[12px] text-[#565e74] mt-1">
          <span className="material-symbols-outlined text-[16px] text-[#0059bb] shrink-0">
            info
          </span>
          <span>{t.nextPickupNote}</span>
        </div>
      </div>
    </div>
  );
}
