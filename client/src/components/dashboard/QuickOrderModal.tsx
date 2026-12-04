'use client';

import React, { useState } from 'react';
import {
  AttentionItem,
  ConsignmentOrder,
  parseMockChatOrder,
} from '@/data/dashboardMock';

interface NewOrderModalProps {
  open: boolean;
  onClose: () => void;
  onCreateOrder: (order: ConsignmentOrder) => void;
  nextOrderNum: number;
}

export function NewOrderModal({
  open,
  onClose,
  onCreateOrder,
  nextOrderNum,
}: NewOrderModalProps) {
  const [rawText, setRawText] = useState(
    'ভাইয়া আমার নাম রিফাত আহমেদ। মিরপুর ১১, এভিনিউ ৫, বাসা ১৮, ঢাকা। ফোন 01715889900। ২টা পাঞ্জাবি, টোটাল ১৯৫০ টাকা।',
  );
  const [extracting, setExtracting] = useState(false);

  if (!open) return null;

  const handleExtract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawText.trim()) return;
    setExtracting(true);
    setTimeout(() => {
      const order = parseMockChatOrder(rawText, nextOrderNum);
      onCreateOrder(order);
      setExtracting(false);
      onClose();
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1c30]/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-[#00d166]/20 text-[#006d32] flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">
                auto_awesome
              </span>
            </span>
            <div>
              <h3 className="text-[16px] font-bold text-[#0b1c30]">
                Paste Customer Message (AI Extract)
              </h3>
              <p className="text-[11px] text-[#565e74]">
                Demo mode: Instant local extraction before live server connection
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#565e74] hover:text-[#0b1c30] p-1 rounded-lg cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleExtract} className="p-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[#0b1c30]">
              Facebook / WhatsApp Raw Chat
            </label>
            <textarea
              rows={4}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste customer message in Bangla, Banglish, or English..."
              className="w-full p-3 rounded-xl bg-[#eff4ff] border border-[#bbcbb9]/50 text-[13px] text-[#0b1c30] focus:outline-none focus:border-[#0059bb] focus:ring-2 focus:ring-[#0059bb]/20"
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-[13px] font-semibold text-[#565e74] hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={extracting || !rawText.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00d166] text-[#005324] text-[13px] font-bold hover:brightness-95 transition-all cursor-pointer disabled:opacity-60"
            >
              <span
                className={`material-symbols-outlined text-[16px] ${
                  extracting ? 'animate-spin' : ''
                }`}
              >
                {extracting ? 'sync' : 'auto_awesome'}
              </span>
              <span>
                {extracting ? 'Extracting...' : 'Extract & Add to Roster'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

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
