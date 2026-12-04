'use client';

import React from 'react';
import { NewOrderCopy } from '@/data/newOrderMock';

export type ResultView = 'result' | 'scanning';

interface ResultTabsProps {
  t: NewOrderCopy;
  view: ResultView;
  onChangeView: (view: ResultView) => void;
  confidence: number | null;
}

export function ResultTabs({ t, view, onChangeView, confidence }: ResultTabsProps) {
  const tabClass = (active: boolean) =>
    `px-4 py-1.5 rounded-md text-[13px] font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
      active ? 'bg-white text-[#0b1c30] shadow-sm' : 'text-[#565e74] hover:text-[#0b1c30]'
    }`;

  let level = t.low;
  let tone = 'bg-[#ffdad6]/60 text-[#93000a]';
  let icon = 'gpp_maybe';
  if (confidence !== null && confidence >= 85) {
    level = t.high;
    tone = 'bg-[#00d166]/20 text-[#0b1c30]';
    icon = 'verified_user';
  } else if (confidence !== null && confidence >= 60) {
    level = t.medium;
    tone = 'bg-amber-100 text-amber-900';
    icon = 'shield';
  }

  return (
    <div className="bg-white rounded-xl p-2 shadow-sm border border-[#bbcbb9]/20 flex items-center justify-between flex-wrap gap-2">
      <div className="flex items-center bg-[#eff4ff] p-1 rounded-lg">
        <button type="button" onClick={() => onChangeView('result')} className={tabClass(view === 'result')}>
          <span className="material-symbols-outlined text-[16px] text-[#006d32]">done_all</span>
          <span>{t.extractedResult}</span>
        </button>
        <button type="button" onClick={() => onChangeView('scanning')} className={tabClass(view === 'scanning')}>
          <span className="material-symbols-outlined text-[16px]">sensors</span>
          <span>{t.loadingPreview}</span>
        </button>
      </div>

      {confidence !== null && (
        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${tone}`}>
          <span className="material-symbols-outlined text-[18px] text-[#006d32]">{icon}</span>
          <span className="text-[13px] font-bold">
            {level} {t.confidence} ({confidence}%)
          </span>
        </div>
      )}
    </div>
  );
}

export function ScanningPreview({ t }: { t: NewOrderCopy }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-[#bbcbb9]/20 flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#00d166]/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-[#00d166] text-[24px] animate-spin">sync</span>
          </div>
          <div>
            <h3 className="text-[18px] font-semibold text-[#0b1c30] flex items-center gap-2">
              <span>{t.scanningTitle}</span>
              <span className="material-symbols-outlined text-[#00d166] text-[18px] animate-bounce">
                auto_awesome
              </span>
            </h3>
            <p className="text-[12px] text-[#565e74]">{t.scanningDesc}</p>
          </div>
        </div>
        <span className="text-[12px] font-semibold text-[#006d32] bg-[#dce9ff] px-2.5 py-1 rounded-full">
          Processing ~420ms
        </span>
      </div>

      <div className="space-y-3 pt-2">
        <div className="h-10 bg-[#eff4ff] rounded-lg w-full animate-pulse" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-12 bg-[#eff4ff] rounded-lg animate-pulse" />
          <div className="h-12 bg-[#eff4ff] rounded-lg animate-pulse" />
        </div>
        <div className="h-20 bg-[#eff4ff] rounded-lg animate-pulse" />
        <div className="grid grid-cols-3 gap-3">
          <div className="h-10 bg-[#eff4ff] rounded-lg animate-pulse" />
          <div className="h-10 bg-[#eff4ff] rounded-lg animate-pulse" />
          <div className="h-10 bg-[#eff4ff] rounded-lg animate-pulse" />
        </div>
      </div>

      <div className="p-3 bg-[#e5eeff] rounded-lg flex items-center gap-2 text-[#565e74] text-[12px]">
        <span className="material-symbols-outlined text-[18px] text-[#006d32]">model_training</span>
        <span>Matched NLP intent: &quot;Delivery_Order_COD&quot; with named entity tokens detected.</span>
      </div>
    </div>
  );
}
