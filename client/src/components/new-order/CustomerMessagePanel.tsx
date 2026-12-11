'use client';

import AppIcon from '@/components/ui/AppIcon';
import React from 'react';
import { NewOrderCopy, PRESET_MESSAGES, PresetKey } from '@/data/newOrderMock';

interface CustomerMessagePanelProps {
  t: NewOrderCopy;
  message: string;
  activePreset: PresetKey | null;
  isParsing: boolean;
  onChange: (value: string) => void;
  onPreset: (key: PresetKey) => void;
  onClear: () => void;
  onParse: () => void;
  textareaRef?: React.RefObject<HTMLTextAreaElement | null>;
}

export default function CustomerMessagePanel({
  t,
  message,
  activePreset,
  isParsing,
  onChange,
  onPreset,
  onClear,
  onParse,
  textareaRef,
}: CustomerMessagePanelProps) {
  const chars = message.length;
  const words = message.trim() ? message.trim().split(/\s+/).length : 0;
  const hasText = message.trim().length > 0;

  return (
    <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 flex flex-col gap-3.5">
      {/* Header */}
      <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold flex items-center justify-center">
            1
          </span>
          <h2 className="text-base font-semibold text-slate-900 tracking-tight">
            {t.customerMessage}
          </h2>
        </div>
        <div className="flex items-center gap-1 text-slate-500 text-xs font-medium">
          <AppIcon name="chat" className="text-[15px]" />
          <span>{t.rawText}</span>
        </div>
      </div>

      {/* Presets */}
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-xs font-medium text-slate-500 mr-1">{t.presets}</span>
        {(Object.keys(PRESET_MESSAGES) as PresetKey[]).map((key) => (
          <button
            key={key}
            type="button"
            disabled={isParsing}
            onClick={() => onPreset(key)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
              activePreset === key
                ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-600/25 font-semibold'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            {PRESET_MESSAGES[key].label}
          </button>
        ))}
      </div>

      {/* Textarea */}
      <div className="flex flex-col">
        <textarea
          ref={textareaRef}
          rows={10}
          value={message}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t.placeholder}
          className="w-full p-3.5 bg-slate-50 rounded-lg text-sm text-slate-900 border border-slate-200 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 transition-all resize-none leading-relaxed font-bangla"
        />
        <div className="flex items-center justify-between pt-1.5 px-0.5 text-slate-500">
          <span className="text-xs font-medium tabular-nums">
            {chars} {t.characters} | {words} {t.words}
          </span>
          <span
            className={`text-xs font-medium flex items-center gap-1.5 ${
              hasText ? 'text-emerald-700' : 'text-slate-400'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${hasText ? 'bg-emerald-600' : 'bg-slate-300'}`}
            />
            {hasText ? t.readyToParse : t.emptyInput}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={onClear}
          disabled={!hasText || isParsing}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-medium text-slate-600 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-slate-600"
        >
          <AppIcon name="delete_sweep" className="text-[17px]" />
          <span>{t.clear}</span>
        </button>
        <button
          type="button"
          onClick={onParse}
          disabled={!hasText || isParsing}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-semibold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <AppIcon name={isParsing ? 'sync' : 'auto_awesome'} className={`text-[17px] ${isParsing ? 'animate-spin' : ''}`} />
          <span>{isParsing ? t.parsing : t.reparse}</span>
        </button>
      </div>
    </div>
  );
}
