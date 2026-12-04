'use client';

import React from 'react';
import { formatBdtAmount, OrderRecord } from '@/data/ordersMock';

interface OrderDetailsModalProps {
  order: OrderRecord | null;
  onClose: () => void;
  onBookOrder: (id: string) => void;
  onCopyText: (value: string, label: string) => void;
}

export default function OrderDetailsModal({
  order,
  onClose,
  onBookOrder,
  onCopyText,
}: OrderDetailsModalProps) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1c30]/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#bbcbb9]/30 overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#e5eeff] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#eff4ff] text-[#0059bb] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                inventory_2
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[16px] font-bold text-[#0b1c30]">
                  Order {order.id}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-[#e5eeff] text-[#0b1c30] text-[10px] font-bold">
                  {order.status}
                </span>
              </div>
              <p className="text-[12px] text-[#565e74]">
                {order.dateLabel} • {order.courier} Courier
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[#565e74] hover:text-[#0b1c30] hover:bg-[#eff4ff] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-5 flex flex-col gap-4 text-[13px]">
          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#eff4ff] border border-[#bbcbb9]/30">
            <div>
              <span className="text-[11px] uppercase tracking-wider font-semibold text-[#565e74]">
                Customer
              </span>
              <p className="font-semibold text-[#0b1c30] mt-0.5">
                {order.customerName}
              </p>
              <button
                type="button"
                onClick={() => onCopyText(order.phone, 'Phone number')}
                className="text-[12px] text-[#0059bb] font-medium hover:underline inline-flex items-center gap-1 mt-0.5 cursor-pointer"
              >
                <span>{order.phone}</span>
                <span className="material-symbols-outlined text-[13px]">
                  content_copy
                </span>
              </button>
            </div>

            <div className="text-right">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-[#565e74]">
                COD Amount
              </span>
              <p className="text-[18px] font-bold text-[#0b1c30] mt-0.5 tabular-nums">
                ৳ {formatBdtAmount(order.codAmount, true)}
              </p>
              <span className="text-[11px] text-[#006d32] font-semibold">
                AI Confidence: {order.confidence}%
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#565e74]">
              Verified Address & Thana
            </span>
            <p className="text-[#0b1c30] font-medium">{order.address}</p>
            <p className="text-[12px] text-[#565e74]">
              Thana: <strong className="text-[#0b1c30]">{order.thana}</strong> •
              District:{' '}
              <strong className="text-[#0b1c30]">{order.district}</strong>
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#565e74]">
              Parcel Summary
            </span>
            <p className="text-[#0b1c30]">{order.productSummary}</p>
          </div>

          {order.rawMessage && (
            <div className="p-3 rounded-xl bg-[#f8f9ff] border border-[#bbcbb9]/40">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-[#565e74]">
                Original Customer Message
              </span>
              <p className="text-[12px] text-[#3c4a3d] mt-1 leading-relaxed font-bangla">
                {order.rawMessage}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between p-3 rounded-xl bg-[#f8f9ff] border border-[#bbcbb9]/40">
            <div>
              <span className="text-[11px] uppercase tracking-wider font-semibold text-[#565e74]">
                Tracking AWB
              </span>
              <p className="font-bold text-[#0059bb] mt-0.5">
                {order.trackingAwb || 'Not booked on Steadfast yet'}
              </p>
            </div>
            {order.trackingAwb && (
              <button
                type="button"
                onClick={() =>
                  onCopyText(order.trackingAwb!, 'Steadfast AWB code')
                }
                className="px-3 py-1.5 rounded-lg bg-[#d8e2ff] text-[#0059bb] font-semibold text-[12px] hover:brightness-95 cursor-pointer"
              >
                Copy AWB
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-[#e5eeff] bg-[#f8f9ff] flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-white border border-[#bbcbb9]/40 text-[#0b1c30] font-medium text-[12px] hover:bg-[#eff4ff] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">print</span>
            <span>Print Label</span>
          </button>

          {(order.status === 'READY_TO_BOOK' || order.status === 'PENDING') && (
            <button
              type="button"
              onClick={() => {
                onBookOrder(order.id);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#00d166] text-[#005324] font-semibold text-[12px] hover:brightness-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">send</span>
              <span>Book Steadfast</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="h-9 px-4 rounded-lg bg-[#0b1c30] text-white font-semibold text-[12px] hover:opacity-95 cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
