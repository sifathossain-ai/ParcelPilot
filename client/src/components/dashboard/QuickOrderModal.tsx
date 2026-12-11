'use client';

import React, { useState } from 'react';
import {
  AttentionItem,
  ConsignmentOrder,
} from '@/data/dashboardMock';

interface AttentionFixModalProps {
  item: AttentionItem | null;
  onClose: () => void;
  onSaveFix: (id: string, updatedValue: string) => void;
}

export function AttentionFixModal({
  item,
  onClose,
  onSaveFix,
}: AttentionFixModalProps) {
  const [value, setValue] = useState(
    item
      ? item.actionLabel === 'Edit Phone'
        ? `${item.phone}0`
        : `${item.detail}, Uttara West Thana`
      : '',
  );

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1c30]/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[16px] font-bold text-[#0b1c30]">
            {item.actionLabel} — {item.customerName}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-[#565e74] hover:text-[#0b1c30] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <p className="text-[12px] text-[#565e74] mb-3">
          Issue: <strong className="text-[#0b1c30]">{item.issueType}</strong> ({item.detail})
        </p>

        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full h-10 px-3 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/60 text-[13px] text-[#0b1c30] focus:outline-none focus:border-[#0059bb]"
        />

        <div className="flex justify-end gap-2 mt-5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-[12px] font-semibold text-[#565e74] hover:bg-slate-100 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onSaveFix(item.id, value)}
            className="px-4 py-2 rounded-lg bg-[#00d166] text-[#005324] text-[12px] font-bold hover:brightness-95 cursor-pointer"
          >
            Verify &amp; Resolve
          </button>
        </div>
      </div>
    </div>
  );
}

interface OrderInspectorModalProps {
  inspection: { order: ConsignmentOrder; mode: 'track' | 'receipt' } | null;
  onClose: () => void;
}

export function OrderInspectorModal({
  inspection,
  onClose,
}: OrderInspectorModalProps) {
  if (!inspection) return null;
  const { order, mode } = inspection;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1c30]/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#006d32]">
              {mode === 'track' ? 'near_me' : 'receipt'}
            </span>
            <h3 className="text-[16px] font-bold text-[#0b1c30]">
              {mode === 'track'
                ? `Steadfast Tracking (${order.id})`
                : `COD Receipt (${order.id})`}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#565e74] hover:text-[#0b1c30] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="bg-[#eff4ff] rounded-xl p-4 flex flex-col gap-2 text-[13px]">
          <div className="flex justify-between">
            <span className="text-[#565e74]">Customer</span>
            <span className="font-semibold text-[#0b1c30]">
              {order.customerName}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#565e74]">Phone</span>
            <span className="font-semibold text-[#0b1c30]">{order.phone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#565e74]">Location</span>
            <span className="font-semibold text-[#0b1c30] text-right">
              {order.deliveryLocation}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#565e74]">Steadfast ID</span>
            <span className="font-bold text-[#0059bb]">
              {order.steadfastId || 'Pending'}
            </span>
          </div>
          <div className="flex justify-between border-t border-[#bbcbb9]/40 pt-2 mt-1">
            <span className="text-[#565e74]">COD Amount</span>
            <span className="font-bold text-[#006d32]">
              ৳ {order.codAmount.toLocaleString('en-US')}
            </span>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#0b1c30] text-white text-[12px] font-semibold cursor-pointer hover:opacity-90"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
