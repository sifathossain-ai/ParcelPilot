'use client';

import AppIcon from '@/components/ui/AppIcon';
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
  'w-full h-10 rounded-lg bg-slate-50 border text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 transition-all';

function inputState(hasError: boolean) {
  return hasError
    ? 'border-rose-500 bg-rose-50/40 focus:border-rose-600 focus:ring-rose-500/15'
    : 'border-slate-200 focus:border-emerald-600 focus:ring-emerald-600/15';
}

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-[11px] font-medium text-rose-600">{message}</p>;
}

export default function StructuredCourierForm({ t, fields, errors, onChange }: StructuredCourierFormProps) {
  const operator = detectOperator(fields.phone);
  const altOperator = fields.altPhone ? detectOperator(fields.altPhone) : null;
  const nameOk = fields.recipientName.trim().length >= 2;

  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 flex flex-col gap-4">
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center">
            2
          </span>
          <h3 className="text-base font-semibold text-slate-900 tracking-tight">{t.structuredFields}</h3>
        </div>
        <span className="text-xs font-medium text-slate-500">{t.editablePayload}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recipient name */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label htmlFor="recipientName" className="text-[13px] font-medium text-slate-700">
              {t.recipientName}
            </label>
            {nameOk && (
              <span className="text-xs font-medium text-emerald-700 flex items-center gap-0.5">
                <AppIcon name="check" className="text-[14px]" />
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
            <label htmlFor="phone" className="text-[13px] font-medium text-slate-700">
              {t.phone}
            </label>
            {fields.phone && (
              <span
                className={`text-[11px] font-semibold flex items-center gap-1 ${
                  operator ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${operator ? 'bg-emerald-600' : 'bg-rose-500'}`} />
                {operator ? `${operator} • ${t.valid}` : t.invalid}
              </span>
            )}
          </div>
          <div className="relative flex items-center">
            <span className="absolute left-3 text-xs font-semibold text-slate-500">+88</span>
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
            <label htmlFor="altPhone" className="text-[13px] font-medium text-slate-700">
              {t.altPhone}
            </label>
            {fields.altPhone && (
              <span
                className={`text-[11px] font-semibold flex items-center gap-1 ${
                  altOperator ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${altOperator ? 'bg-emerald-600' : 'bg-rose-500'}`} />
                {altOperator ? `${altOperator} • ${t.valid}` : t.invalid}
              </span>
            )}
          </div>
          <div className="relative flex items-center">
            <span className="absolute left-3 text-xs font-semibold text-slate-500">+88</span>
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
            <label htmlFor="landmark" className="text-[13px] font-medium text-slate-700">
              {t.landmark}
            </label>
            {fields.landmark.trim() && (
              <span className="text-xs font-medium text-emerald-700 flex items-center gap-0.5">
                <AppIcon name="check" className="text-[14px]" />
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
          <label htmlFor="fullAddress" className="text-[13px] font-medium text-slate-700">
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
          <label htmlFor="area" className="text-[13px] font-medium text-slate-700">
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
            <label htmlFor="thana" className="text-[13px] font-medium text-slate-700">
              {t.thana}
            </label>
            {fields.thana.trim() && (
              <span className="text-xs font-medium text-emerald-700">{t.postMatch}</span>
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
          <label htmlFor="district" className="text-[13px] font-medium text-slate-700">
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
            <AppIcon name="expand_more" className="absolute right-2.5 top-2.5 text-[#565e74] pointer-events-none text-[18px]" />
          </div>
        </div>

        {/* COD */}
        <div className="flex flex-col gap-1">
          <label htmlFor="cod" className="text-[13px] font-medium text-slate-700">
            {t.cod}
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-3 text-sm font-semibold text-slate-500">৳</span>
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
