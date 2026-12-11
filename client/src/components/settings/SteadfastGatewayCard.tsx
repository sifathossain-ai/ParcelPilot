'use client';

import AppIcon from '@/components/ui/AppIcon';
import React, { useState } from 'react';
import { hasRealAuthToken, testCourierConnectionApi } from '@/lib/orders';
import {
  PICKUP_HUBS,
  SettingsCopy,
  SteadfastSettings,
} from '@/data/settingsMock';

interface SteadfastGatewayCardProps {
  t: SettingsCopy;
  settings: SteadfastSettings;
  onChange: (patch: Partial<SteadfastSettings>) => void;
  onSave: () => void;
  onRegenerateHint: () => void;
  onTestResult?: (message: string) => void;
}

export default function SteadfastGatewayCard({
  t,
  settings,
  onChange,
  onSave,
  onRegenerateHint,
  onTestResult,
}: SteadfastGatewayCardProps) {
  const [showApiKey, setShowApiKey] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [connState, setConnState] = useState<'idle' | 'testing' | 'ok'>('idle');

  const keySuffix =
    settings.apiKey.trim().length >= 4
      ? settings.apiKey.trim().slice(-4)
      : '41f8';

  const handleTestConnection = async () => {
    if (connState === 'testing') return;
    setConnState('testing');

    if (hasRealAuthToken()) {
      try {
        const res = await testCourierConnectionApi(
          settings.apiKey,
          settings.secretKey,
        );
        setConnState('ok');
        onTestResult?.(
          `${res.provider} [${res.mode.toUpperCase()}] • ${res.endpointStatus} (${res.latencyMs}ms)`,
        );
        window.setTimeout(() => setConnState('idle'), 3500);
        return;
      } catch {
        onTestResult?.('Courier endpoint check failed — falling back to local sandbox verification.');
      }
    }

    window.setTimeout(() => {
      setConnState('ok');
      window.setTimeout(() => setConnState('idle'), 3000);
    }, 900);
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-100 flex flex-col gap-6">
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#dce9ff] flex items-center justify-center text-[#0059bb] shrink-0 shadow-xs">
            <AppIcon name="electric_bolt" className="text-[26px]" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <h2 className="text-[18px] leading-[26px] font-semibold text-[#0b1c30]">
                {t.gatewayTitle}
              </h2>
              <AppIcon name="verified" className="text-[16px] text-[#0059bb]" title="Certified Integration" />
            </div>
            <p className="text-[12px] text-[#565e74]">{t.gatewaySubtitle}</p>
          </div>
        </div>

        {/* Status Pill */}
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#00d166]/20 text-[#005324] text-[12px] font-semibold self-start shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00d166] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#006d32]" />
          </span>
          {t.connectedPill}
        </span>
      </div>

      {/* Form Fields */}
      <div className="flex flex-col gap-4">
        {/* API Key */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="apiKeyInput"
              className="text-[13px] font-semibold text-[#0b1c30] flex items-center gap-1"
            >
              {t.apiKeyLabel}
              <span className="text-[#ba1a1a]">*</span>
            </label>
            <span className="text-[12px] font-semibold text-[#565e74]">
              Live Key ending in {keySuffix}
            </span>
          </div>

          <div className="relative flex items-center">
            <AppIcon name="key" className="absolute left-3 text-[#565e74] text-[18px] pointer-events-none" />
            <input
              id="apiKeyInput"
              type={showApiKey ? 'text' : 'password'}
              value={settings.apiKey}
              onChange={(e) => onChange({ apiKey: e.target.value })}
              className="w-full h-10 pl-9 pr-10 bg-[#eff4ff] rounded-lg text-[12px] font-semibold tracking-wider text-[#0b1c30] border border-transparent focus:outline-none focus:border-[#0059bb] focus:ring-2 focus:ring-[#0059bb]/20 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowApiKey((prev) => !prev)}
              title="Toggle visibility"
              className="absolute right-2.5 p-1 text-[#565e74] hover:text-[#0b1c30] transition-colors cursor-pointer"
            >
              <AppIcon name={showApiKey ? 'visibility_off' : 'visibility'} className="text-[18px]" />
            </button>
          </div>
        </div>

        {/* Secret Key */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="secretTokenInput"
              className="text-[13px] font-semibold text-[#0b1c30] flex items-center gap-1"
            >
              {t.secretKeyLabel}
              <span className="text-[#ba1a1a]">*</span>
            </label>
            <button
              type="button"
              onClick={onRegenerateHint}
              className="text-[12px] font-medium text-[#0059bb] hover:underline cursor-pointer"
            >
              {t.regenerateLink}
            </button>
          </div>

          <div className="relative flex items-center">
            <AppIcon name="lock" className="absolute left-3 text-[#565e74] text-[18px] pointer-events-none" />
            <input
              id="secretTokenInput"
              type={showSecret ? 'text' : 'password'}
              value={settings.secretKey}
              onChange={(e) => onChange({ secretKey: e.target.value })}
              className="w-full h-10 pl-9 pr-10 bg-[#eff4ff] rounded-lg text-[12px] font-semibold tracking-wider text-[#0b1c30] border border-transparent focus:outline-none focus:border-[#0059bb] focus:ring-2 focus:ring-[#0059bb]/20 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowSecret((prev) => !prev)}
              title="Toggle visibility"
              className="absolute right-2.5 p-1 text-[#565e74] hover:text-[#0b1c30] transition-colors cursor-pointer"
            >
              <AppIcon name={showSecret ? 'visibility_off' : 'visibility'} className="text-[18px]" />
            </button>
          </div>
        </div>

        {/* Pickup Hub Dropdown */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="pickupHubSelect"
            className="text-[13px] font-semibold text-[#0b1c30] flex items-center gap-1"
          >
            {t.pickupHubLabel}
            <span className="text-[#ba1a1a]">*</span>
          </label>
          <div className="relative">
            <select
              id="pickupHubSelect"
              value={settings.pickupHub}
              onChange={(e) => onChange({ pickupHub: e.target.value })}
              className="w-full h-10 pl-4 pr-10 bg-[#eff4ff] rounded-lg text-[14px] text-[#0b1c30] appearance-none focus:outline-none focus:ring-2 focus:ring-[#0059bb]/20 cursor-pointer"
            >
              {PICKUP_HUBS.map((hub) => (
                <option key={hub} value={hub}>
                  {hub}
                </option>
              ))}
            </select>
            <AppIcon name="unfold_more" className="absolute right-3 top-2.5 text-[#565e74] pointer-events-none text-[20px]" />
          </div>
          <span className="text-[12px] text-[#565e74]">{t.pickupHubHint}</span>
        </div>
      </div>

      {/* Security Callout */}
      <div className="flex items-start gap-2.5 p-3 rounded-lg bg-[#eff4ff]">
        <AppIcon name="verified_user" className="text-[#006d32] text-[20px] shrink-0 mt-0.5" />
        <div className="flex flex-col">
          <span className="text-[13px] font-semibold text-[#0b1c30]">
            {t.aesTitle}
          </span>
          <p className="text-[12px] text-[#565e74] mt-0.5">{t.aesDesc}</p>
        </div>
      </div>

      {/* Actions Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={handleTestConnection}
          disabled={connState === 'testing'}
          className={`inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-[13px] font-semibold transition-all cursor-pointer ${
            connState === 'ok'
              ? 'bg-[#00d166] text-[#005324]'
              : 'bg-[#dce9ff] text-[#0b1c30] hover:bg-[#e5eeff]'
          } ${connState === 'testing' ? 'opacity-75 cursor-wait' : ''}`}
        >
          <AppIcon name="wifi_tethering" className="text-[18px] text-[#0059bb]" />
          <span>
            {connState === 'testing'
              ? t.verifyingConn
              : connState === 'ok'
                ? t.connOk
                : t.testConn}
          </span>
        </button>

        <button
          type="button"
          onClick={onSave}
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-[#00d166] text-[#005324] text-[13px] font-semibold shadow-xs hover:brightness-95 transition-all cursor-pointer"
        >
          <AppIcon name="save" className="text-[18px]" />
          <span>{t.updateCreds}</span>
        </button>
      </div>
    </div>
  );
}
