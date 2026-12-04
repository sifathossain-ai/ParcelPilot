'use client';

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
    <div className="bg-white rounded-xl p-4 shadow-sm border border-[#bbcbb9]/30 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 border-b border-[#bbcbb9]/30">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-[#e5eeff] text-[#0b1c30] text-[12px] font-bold flex items-center justify-center">
            1
          </span>
          <h2 className="text-[18px] font-semibold text-[#0b1c30] tracking-tight">
            {t.customerMessage}
          </h2>
        </div>
        <div className="flex items-center gap-1 text-[#565e74] text-[12px] font-medium">
          <span className="material-symbols-outlined text-[16px]">chat</span>
          <span>{t.rawText}</span>
        </div>
      </div>

      {/* Presets */}
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-[12px] font-medium text-[#565e74] mr-1">{t.presets}</span>
        {(Object.keys(PRESET_MESSAGES) as PresetKey[]).map((key) => (
          <button
            key={key}
            type="button"
            disabled={isParsing}
            onClick={() => onPreset(key)}
            className={`px-2.5 py-1 rounded text-[12px] font-medium transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
              activePreset === key
                ? 'bg-[#dce9ff] text-[#0059bb] ring-1 ring-[#0059bb]/30 font-semibold'
                : 'bg-[#e5eeff] text-[#0b1c30] hover:bg-[#dce9ff]'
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
          className="w-full p-4 bg-[#eff4ff] rounded-lg text-[14px] text-[#0b1c30] border border-[#bbcbb9]/40 placeholder:text-[#565e74] focus:outline-none focus:bg-white focus:border-[#0059bb] focus:ring-2 focus:ring-[#0059bb]/20 transition-all resize-none leading-relaxed font-bangla"
        />
        <div className="flex items-center justify-between pt-1.5 px-1 text-[#565e74]">
          <span className="text-[12px] font-semibold tracking-wide tabular-nums">
            {chars} {t.characters} | {words} {t.words}
          </span>
          <span
            className={`text-[12px] font-medium flex items-center gap-1 ${
              hasText ? 'text-[#006d32]' : 'text-[#565e74]'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${hasText ? 'bg-[#00d166]' : 'bg-[#bbcbb9]'}`}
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
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13px] font-semibold text-[#565e74] hover:text-[#ba1a1a] hover:bg-[#ffdad6]/40 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[#565e74]"
        >
          <span className="material-symbols-outlined text-[18px]">delete_sweep</span>
          <span>{t.clear}</span>
        </button>
        <button
          type="button"
          onClick={onParse}
          disabled={!hasText || isParsing}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00d166] text-[#005324] text-[13px] font-semibold shadow-sm hover:brightness-95 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
        >
          <span
            className={`material-symbols-outlined text-[18px] ${isParsing ? 'animate-spin' : ''}`}
          >
            {isParsing ? 'sync' : 'auto_awesome'}
          </span>
          <span>{isParsing ? t.parsing : t.reparse}</span>
        </button>
      </div>
    </div>
  );
}
