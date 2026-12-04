'use client';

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1c30]/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-[#bbcbb9]/40 p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#eff4ff]">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#00d166]/20 text-[#006d32] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">add_task</span>
            </div>
            <div>
              <h2 className="text-[18px] font-bold text-[#0b1c30]">
                Book New Consignment
              </h2>
              <p className="text-[12px] text-[#565e74]">
                Dispatch immediately via Steadfast / Courier API
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#565e74] hover:bg-[#eff4ff] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {drafts.length > 0 && (
          <div className="mt-3 p-2.5 rounded-xl bg-[#eff4ff] border border-[#dce9ff]">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#565e74] mb-1.5">
              Quick-fill from saved New Order drafts:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {drafts.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleApplyDraft(d)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#bbcbb9]/40 text-[12px] font-medium text-[#0b1c30] hover:border-[#0059bb] cursor-pointer"
                >
                  {d.recipientName || d.id}
                </button>
              ))}
            </div>
          </div>
        )}

        {error && (
          <div className="mt-3 px-3 py-2 rounded-lg bg-[#ffdad6] text-[#93000a] text-[12px] font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-[#0b1c30]">
                Recipient Name
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="e.g. Tariqul Islam"
                className="h-10 px-3 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/40 text-[13px] text-[#0b1c30] focus:outline-none focus:bg-white focus:border-[#0059bb]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-[#0b1c30]">
                Phone Number
              </label>
              <input
                type="tel"
                maxLength={11}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ''))}
                placeholder="01712345678"
                className="h-10 px-3 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/40 text-[13px] text-[#0b1c30] tabular-nums focus:outline-none focus:bg-white focus:border-[#0059bb]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[12px] font-semibold text-[#0b1c30]">
              Delivery Area &amp; District
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Banani Road 11, Dhaka"
              className="h-10 px-3 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/40 text-[13px] text-[#0b1c30] focus:outline-none focus:bg-white focus:border-[#0059bb]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-[#0b1c30]">
                Courier Partner
              </label>
              <select
                value={partner}
                onChange={(e) =>
                  setPartner(e.target.value as ConsignmentRecord['partner'])
                }
                className="h-10 px-3 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/40 text-[13px] text-[#0b1c30] focus:outline-none focus:bg-white focus:border-[#0059bb]"
              >
                <option value="Steadfast">Steadfast Courier</option>
                <option value="Pathao">Pathao Logistics</option>
                <option value="RedX">RedX Express</option>
                <option value="Paperfly">Paperfly</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] font-semibold text-[#0b1c30]">
                COD Amount (৳)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={cod}
                onChange={(e) => setCod(e.target.value.replace(/[^\d]/g, ''))}
                placeholder="1850"
                className="h-10 px-3 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/40 text-[13px] font-bold text-[#0b1c30] tabular-nums focus:outline-none focus:bg-white focus:border-[#0059bb]"
              />
            </div>
          </div>

          <div className="mt-2 pt-3 border-t border-[#eff4ff] flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-[13px] font-semibold text-[#565e74] hover:bg-[#eff4ff] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#00d166] hover:brightness-95 text-[#005324] text-[13px] font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
              <span>Dispatch Consignment</span>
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1c30]/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-[#bbcbb9]/40 p-6 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-[#eff4ff]">
          <div>
            <h2 className="text-[18px] font-bold text-[#0b1c30]">
              {mode === 'manifest'
                ? 'Bulk Pickup Manifest (#MF-2046)'
                : `4x6 Thermal Stickers (${items.length})`}
            </h2>
            <p className="text-[12px] text-[#565e74]">
              {items.length} consignment{items.length > 1 ? 's' : ''} • Total COD{' '}
              {formatBdt(totalCod)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#565e74] hover:bg-[#eff4ff] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="my-4 overflow-y-auto space-y-3 pr-1">
          {mode === 'stickers' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {items.map((item) => (
                <div
                  key={item.trackingCode}
                  className="p-4 rounded-xl border-2 border-dashed border-[#0b1c30]/30 bg-[#f8f9ff] flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between border-b border-[#bbcbb9]/40 pb-2">
                    <span className="text-[12px] font-bold text-[#0b1c30]">
                      ParcelPilot × {item.partner}
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#0b1c30] text-white">
                      {item.orderId}
                    </span>
                  </div>
                  <div className="text-[16px] font-extrabold tracking-wider text-[#0059bb]">
                    {item.trackingCode}
                  </div>
                  <div className="h-6 w-full rounded bg-[repeating-linear-gradient(90deg,#0b1c30_0_2px,transparent_2px_5px)] opacity-80" />
                  <div className="text-[12px] text-[#0b1c30] leading-snug">
                    <p className="font-bold">{item.recipientName}</p>
                    <p className="text-[#565e74]">{item.phone}</p>
                    <p className="text-[#565e74]">{item.fullDestination}</p>
                  </div>
                  <div className="mt-1 pt-2 border-t border-[#bbcbb9]/40 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#565e74]">
                      CASH ON DELIVERY
                    </span>
                    <span className="text-[15px] font-extrabold text-[#006d32] tabular-nums">
                      {formatBdt(item.codAmount)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="border border-[#e5eeff] rounded-xl overflow-hidden">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-[#eff4ff] text-[#565e74] uppercase">
                  <tr>
                    <th className="py-2 px-3">Tracking</th>
                    <th className="py-2 px-3">Recipient</th>
                    <th className="py-2 px-3">Destination</th>
                    <th className="py-2 px-3 text-right">COD</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eff4ff]">
                  {items.map((item) => (
                    <tr key={item.trackingCode}>
                      <td className="py-2 px-3 font-bold text-[#0059bb]">
                        {item.trackingCode}
                      </td>
                      <td className="py-2 px-3 font-medium text-[#0b1c30]">
                        {item.recipientName}
                      </td>
                      <td className="py-2 px-3 text-[#565e74]">{item.destination}</td>
                      <td className="py-2 px-3 text-right font-bold tabular-nums">
                        {formatBdt(item.codAmount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-[#eff4ff] flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold text-[#565e74] hover:bg-[#eff4ff] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              window.print();
              onPrintDone();
            }}
            className="px-5 py-2 rounded-lg bg-[#0059bb] hover:brightness-105 text-white text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">print</span>
            <span>{mode === 'manifest' ? 'Print Manifest' : 'Print Stickers'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
