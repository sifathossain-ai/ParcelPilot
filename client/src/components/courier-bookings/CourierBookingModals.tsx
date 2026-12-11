'use client';

import AppIcon from '@/components/ui/AppIcon';
import React, { useState } from 'react';
import { ConsignmentRecord, formatBdt } from '@/data/courierBookingsMock';

interface DraftOrderItem {
  id: string;
  recipientName?: string;
  phone?: string;
  fullAddress?: string;
  district?: string;
  codAmount?: number;
}

function readSavedDrafts(): DraftOrderItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('parcelpilot_draft_orders');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
  } catch {
    return [];
  }
}

interface BookConsignmentModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (input: {
    recipientName: string;
    phone: string;
    destination: string;
    partner: ConsignmentRecord['partner'];
    codAmount: number;
  }) => void;
}

export function BookConsignmentModal({
  open,
  onClose,
  onCreate,
}: BookConsignmentModalProps) {
  const [drafts] = useState<DraftOrderItem[]>(() => readSavedDrafts());
  const [recipientName, setRecipientName] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [partner, setPartner] = useState<ConsignmentRecord['partner']>('Steadfast');
  const [cod, setCod] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleApplyDraft = (draft: DraftOrderItem) => {
    if (draft.recipientName) setRecipientName(draft.recipientName);
    if (draft.phone) setPhone(draft.phone);
    if (draft.fullAddress || draft.district) {
      setDestination(draft.fullAddress || draft.district || '');
    }
    if (draft.codAmount) setCod(String(draft.codAmount));
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    const codNum = Number(cod.replace(/[^\d]/g, ''));

    if (recipientName.trim().length < 2) {
      setError('Enter recipient full name.');
      return;
    }
    if (!/^01[3-9]\d{8}$/.test(digits)) {
      setError('Enter a valid 11-digit BD phone number (e.g. 01712345678).');
      return;
    }
    if (destination.trim().length < 3) {
      setError('Enter delivery area and district.');
      return;
    }
    if (!codNum || codNum < 0) {
      setError('Enter a valid COD amount.');
      return;
    }

    onCreate({
      recipientName: recipientName.trim(),
      phone: `${digits.slice(0, 5)}-${digits.slice(5)}`,
      destination: destination.trim(),
      partner,
      codAmount: codNum,
    });
    setRecipientName('');
    setPhone('');
    setDestination('');
    setCod('');
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white shadow-xl border border-slate-200/80 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <AppIcon name="add_task" className="text-[18px]" />
            </div>
            <div>
              <h2 className="text-[16px] font-semibold text-slate-900">
                Book Consignment
              </h2>
              <p className="text-[12px] text-slate-500">
                Dispatch parcel via courier API
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <AppIcon name="close" className="text-[18px]" />
          </button>
        </div>

        {drafts.length > 0 && (
          <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-1.5">
              Quick-fill from saved drafts:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {drafts.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleApplyDraft(d)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[12px] font-medium text-slate-700 hover:border-emerald-500 cursor-pointer"
                >
                  {d.recipientName || d.id}
                </button>
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="mt-3 px-3 py-2 rounded-lg bg-rose-50 text-rose-700 text-[12px] font-medium border border-rose-200/60">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-medium text-slate-700">
                Recipient Name
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="e.g. Tariqul Islam"
                className="h-9 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-medium text-slate-700">
                Phone Number
              </label>
              <input
                type="tel"
                maxLength={11}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ''))}
                placeholder="01712345678"
                className="h-9 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] text-slate-900 tabular-nums focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[12px] font-medium text-slate-700">
              Delivery Area &amp; District
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Banani Road 11, Dhaka"
              className="h-9 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-medium text-slate-700">
                Courier Partner
              </label>
              <select
                value={partner}
                onChange={(e) =>
                  setPartner(e.target.value as ConsignmentRecord['partner'])
                }
                className="h-9 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600"
              >
                <option value="Steadfast">Steadfast Courier</option>
                <option value="Pathao">Pathao Logistics</option>
                <option value="RedX">RedX Express</option>
                <option value="Paperfly">Paperfly</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-medium text-slate-700">
                COD Amount (৳)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={cod}
                onChange={(e) => setCod(e.target.value.replace(/[^\d]/g, ''))}
                placeholder="1850"
                className="h-9 px-3 rounded-lg bg-slate-50 border border-slate-200 text-[13px] font-semibold text-slate-900 tabular-nums focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>
          </div>

          <div className="mt-2 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-lg text-[13px] font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <AppIcon name="send" className="text-[16px]" />
              <span>Dispatch Parcel</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface LabelManifestModalProps {
  mode: 'stickers' | 'manifest' | null;
  items: ConsignmentRecord[];
  onClose: () => void;
  onPrintDone: () => void;
}

export function LabelManifestModal({
  mode,
  items,
  onClose,
  onPrintDone,
}: LabelManifestModalProps) {
  if (!mode || items.length === 0) return null;

  const totalCod = items.reduce((sum, item) => sum + item.codAmount, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white shadow-xl border border-slate-200/80 p-6 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-[16px] font-semibold text-slate-900">
              {mode === 'manifest'
                ? 'Pickup Manifest (#MF-2046)'
                : `4x6 Thermal Stickers (${items.length})`}
            </h2>
            <p className="text-[12px] text-slate-500">
              {items.length} parcel{items.length > 1 ? 's' : ''} • Total COD{' '}
              {formatBdt(totalCod)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <AppIcon name="close" className="text-[18px]" />
          </button>
        </div>

        <div className="my-4 overflow-y-auto space-y-3 pr-1">
          {mode === 'stickers' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {items.map((item) => (
                <div
                  key={item.trackingCode}
                  className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="text-[12px] font-semibold text-slate-900">
                      ParcelPilot × {item.partner}
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-900 text-white">
                      {item.orderId}
                    </span>
                  </div>
                  <div className="text-[15px] font-bold tracking-wider text-slate-900">
                    {item.trackingCode}
                  </div>
                  <div className="h-6 w-full rounded bg-[repeating-linear-gradient(90deg,#0f172a_0_2px,transparent_2px_5px)] opacity-80" />
                  <div className="text-[12px] text-slate-900 leading-snug">
                    <p className="font-semibold">{item.recipientName}</p>
                    <p className="text-slate-500">{item.phone}</p>
                    <p className="text-slate-500">{item.fullDestination}</p>
                  </div>
                  <div className="mt-1 pt-2 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-500">
                      CASH ON DELIVERY
                    </span>
                    <span className="text-[14px] font-bold text-emerald-700 tabular-nums">
                      {formatBdt(item.codAmount)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-slate-50 text-slate-500 uppercase border-b border-slate-200">
                  <tr>
                    <th className="py-2 px-3 font-medium">Tracking</th>
                    <th className="py-2 px-3 font-medium">Recipient</th>
                    <th className="py-2 px-3 font-medium">Destination</th>
                    <th className="py-2 px-3 font-medium text-right">COD</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {items.map((item) => (
                    <tr key={item.trackingCode}>
                      <td className="py-2 px-3 font-semibold text-slate-900">
                        {item.trackingCode}
                      </td>
                      <td className="py-2 px-3 font-medium text-slate-900">
                        {item.recipientName}
                      </td>
                      <td className="py-2 px-3 text-slate-500">{item.destination}</td>
                      <td className="py-2 px-3 text-right font-semibold tabular-nums">
                        {formatBdt(item.codAmount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-4 rounded-lg text-[13px] font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              window.print();
              onPrintDone();
            }}
            className="h-9 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <AppIcon name="print" className="text-[16px]" />
            <span>{mode === 'manifest' ? 'Print Manifest' : 'Print Stickers'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
