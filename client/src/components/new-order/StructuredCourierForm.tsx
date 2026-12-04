'use client';

import React from 'react';
import {
  CourierFields,
  DISTRICT_HUBS,
  NewOrderCopy,
  detectOperator,
} from '@/data/newOrderMock';

export type FieldErrors = Partial<Record<keyof CourierFields, string>>;

interface StructuredCourierFormProps {
  t: NewOrderCopy;
  fields: CourierFields;
  errors: FieldErrors;
  onChange: (key: keyof CourierFields, value: string) => void;
}

const inputBase =
  'w-full h-10 rounded-lg bg-[#eff4ff] border text-[#0b1c30] text-[14px] placeholder:text-[#565e74] focus:outline-none focus:bg-white focus:ring-2 transition-all';

function inputState(hasError: boolean) {
  return hasError
    ? 'border-[#ba1a1a] bg-[#fff8f7] focus:border-[#ba1a1a] focus:ring-[#ba1a1a]/20'
    : 'border-[#bbcbb9]/40 focus:border-[#0059bb] focus:ring-[#0059bb]/20';
}

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-[11px] font-medium text-[#ba1a1a]">{message}</p>;
}

export default function StructuredCourierForm({ t, fields, errors, onChange }: StructuredCourierFormProps) {
  const operator = detectOperator(fields.phone);
  const altOperator = fields.altPhone ? detectOperator(fields.altPhone) : null;
  const nameOk = fields.recipientName.trim().length >= 2;

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-[#bbcbb9]/20 flex flex-col gap-4">
      <div className="flex items-center justify-between pb-2 border-b border-[#bbcbb9]/30">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-[#00d166] text-[#005324] text-[12px] font-bold flex items-center justify-center">
            2
          </span>
          <h3 className="text-[18px] font-semibold text-[#0b1c30] tracking-tight">{t.structuredFields}</h3>
        </div>
        <span className="text-[12px] font-medium text-[#565e74]">{t.editablePayload}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recipient name */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label htmlFor="recipientName" className="text-[13px] font-semibold text-[#0b1c30]">
              {t.recipientName}
            </label>
            {nameOk && (
              <span className="text-[12px] font-medium text-[#006d32] flex items-center gap-0.5">
                <span className="material-symbols-outlined text-[14px]">check</span>
                {t.validated}
              </span>
            )}
          </div>
          <input
            id="recipientName"
            type="text"
            value={fields.recipientName}
            onChange={(e) => onChange('recipientName', e.target.value)}
            className={`${inputBase} px-4 font-bangla ${inputState(!!errors.recipientName)}`}
          />
          <ErrorText message={errors.recipientName} />
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label htmlFor="phone" className="text-[13px] font-semibold text-[#0b1c30]">
              {t.phone}
            </label>
            {fields.phone && (
              <span
                className={`text-[11px] font-semibold flex items-center gap-1 ${
                  operator ? 'text-[#006d32]' : 'text-[#ba1a1a]'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${operator ? 'bg-[#00d166]' : 'bg-[#ba1a1a]'}`} />
                {operator ? `${operator} • ${t.valid}` : t.invalid}
              </span>
            )}
          </div>
          <div className="relative flex items-center">
            <span className="absolute left-3 text-[12px] font-semibold text-[#565e74]">+88</span>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              maxLength={11}
              value={fields.phone}
              onChange={(e) => onChange('phone', e.target.value.replace(/[^\d]/g, ''))}
              className={`${inputBase} pl-11 pr-4 font-medium tracking-wide tabular-nums ${inputState(!!errors.phone)}`}
            />
          </div>
          <ErrorText message={errors.phone} />
        </div>

        {/* Alt phone */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label htmlFor="altPhone" className="text-[13px] font-semibold text-[#0b1c30]">
              {t.altPhone}
            </label>
            {fields.altPhone && (
              <span
                className={`text-[11px] font-semibold flex items-center gap-1 ${
                  altOperator ? 'text-[#006d32]' : 'text-[#ba1a1a]'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${altOperator ? 'bg-[#00d166]' : 'bg-[#ba1a1a]'}`} />
                {altOperator ? `${altOperator} • ${t.valid}` : t.invalid}
              </span>
            )}
          </div>
          <div className="relative flex items-center">
            <span className="absolute left-3 text-[12px] font-semibold text-[#565e74]">+88</span>
            <input
              id="altPhone"
              type="tel"
              inputMode="numeric"
              maxLength={11}
              value={fields.altPhone}
              placeholder={t.altPhonePlaceholder}
              onChange={(e) => onChange('altPhone', e.target.value.replace(/[^\d]/g, ''))}
              className={`${inputBase} pl-11 pr-4 font-medium tracking-wide tabular-nums ${inputState(!!errors.altPhone)}`}
            />
          </div>
          <ErrorText message={errors.altPhone} />
        </div>

        {/* Landmark */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label htmlFor="landmark" className="text-[13px] font-semibold text-[#0b1c30]">
              {t.landmark}
            </label>
            {fields.landmark.trim() && (
              <span className="text-[12px] font-medium text-[#006d32] flex items-center gap-0.5">
                <span className="material-symbols-outlined text-[14px]">check</span>
                {t.noteDetected}
              </span>
            )}
          </div>
          <input
            id="landmark"
            type="text"
            value={fields.landmark}
            onChange={(e) => onChange('landmark', e.target.value)}
            className={`${inputBase} px-4 font-bangla ${inputState(false)}`}
          />
        </div>

        {/* Full address */}
        <div className="md:col-span-2 flex flex-col gap-1">
          <label htmlFor="fullAddress" className="text-[13px] font-semibold text-[#0b1c30]">
            {t.fullAddress}
          </label>
          <input
            id="fullAddress"
            type="text"
            value={fields.fullAddress}
            onChange={(e) => onChange('fullAddress', e.target.value)}
            className={`${inputBase} px-4 font-bangla ${inputState(!!errors.fullAddress)}`}
          />
          <ErrorText message={errors.fullAddress} />
        </div>

        {/* Area */}
        <div className="flex flex-col gap-1">
          <label htmlFor="area" className="text-[13px] font-semibold text-[#0b1c30]">
            {t.area}
          </label>
          <input
            id="area"
            type="text"
            value={fields.area}
            onChange={(e) => onChange('area', e.target.value)}
            className={`${inputBase} px-4 ${inputState(false)}`}
          />
        </div>

        {/* Thana */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label htmlFor="thana" className="text-[13px] font-semibold text-[#0b1c30]">
              {t.thana}
            </label>
            {fields.thana.trim() && (
              <span className="text-[12px] font-medium text-[#006d32]">{t.postMatch}</span>
            )}
          </div>
          <input
            id="thana"
            type="text"
            value={fields.thana}
            onChange={(e) => onChange('thana', e.target.value)}
            className={`${inputBase} px-4 ${inputState(!!errors.thana)}`}
          />
          <ErrorText message={errors.thana} />
        </div>

        {/* District */}
        <div className="flex flex-col gap-1">
          <label htmlFor="district" className="text-[13px] font-semibold text-[#0b1c30]">
            {t.district}
          </label>
          <div className="relative">
            <select
              id="district"
              value={fields.district}
              onChange={(e) => onChange('district', e.target.value)}
              className={`${inputBase} px-4 pr-8 appearance-none cursor-pointer ${inputState(false)}`}
            >
              {DISTRICT_HUBS.map((hub) => (
                <option key={hub} value={hub}>
                  {hub}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-[#565e74] pointer-events-none text-[18px]">
              expand_more
            </span>
          </div>
        </div>

        {/* COD */}
        <div className="flex flex-col gap-1">
          <label htmlFor="cod" className="text-[13px] font-semibold text-[#0b1c30]">
            {t.cod}
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-3 text-[14px] font-semibold text-[#565e74]">৳</span>
            <input
              id="cod"
              type="text"
              inputMode="numeric"
              value={fields.cod}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^\d]/g, '').slice(0, 7);
                onChange('cod', digits ? Number(digits).toLocaleString('en-US') : '');
              }}
              className={`${inputBase} pl-8 pr-4 text-[16px] font-bold tabular-nums ${inputState(!!errors.cod)}`}
            />
          </div>
          <ErrorText message={errors.cod} />
        </div>
      </div>
    </div>
  );
}
