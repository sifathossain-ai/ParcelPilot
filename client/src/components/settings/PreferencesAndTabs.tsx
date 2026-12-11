'use client';

import AppIcon from '@/components/ui/AppIcon';
import React from 'react';
import {
  SettingsCopy,
  SettingsTabKey,
  ShopProfileSettings,
  SteadfastSettings,
  TeamMember,
} from '@/data/settingsMock';

interface PreferencesCardProps {
  t: SettingsCopy;
  settings: SteadfastSettings;
  onChange: (patch: Partial<SteadfastSettings>) => void;
}

export function RegionalPreferencesCard({
  t,
  settings,
  onChange,
}: PreferencesCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-slate-200/80 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <AppIcon name="tune" className="text-slate-500 text-[20px]" />
        <h2 className="text-base font-semibold text-slate-900">
          {t.prefsTitle}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
        {/* Default Courier Selection */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {t.defaultCourier}
          </span>
          <div className="flex flex-col gap-1 p-3 rounded-lg bg-slate-50 border border-slate-200">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm font-medium text-slate-900">
                Steadfast Express
              </span>
              <input
                type="radio"
                name="default_courier"
                checked={settings.defaultCourier === 'steadfast'}
                onChange={() => onChange({ defaultCourier: 'steadfast' })}
                className="accent-emerald-600 w-4 h-4 cursor-pointer"
              />
            </label>
            <span className="text-xs text-slate-500">{t.courierSub}</span>
          </div>
        </div>

        {/* Currency Display */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {t.currencyDisplay}
          </span>
          <div className="flex flex-col gap-1 p-3 rounded-lg bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-900">
                {settings.currency}
              </span>
              <AppIcon name="check_circle" className="text-emerald-600 text-[18px]" />
            </div>
            <span className="text-xs text-slate-500">{t.currencySub}</span>
          </div>
        </div>

        {/* Language / AI Mode */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {t.languageMode}
          </span>
          <div className="flex flex-col gap-1 p-3 rounded-lg bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-slate-900">
                {settings.languageMode}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-700 text-[11px] font-semibold shrink-0">
                Bangla + EN
              </span>
            </div>
            <span className="text-xs text-slate-500">{t.languageSub}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ShopProfileTabProps {
  profile: ShopProfileSettings;
  onChange: (patch: Partial<ShopProfileSettings>) => void;
}

export function ShopProfileTab({ profile, onChange }: ShopProfileTabProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-slate-200/80 flex flex-col gap-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
            <AppIcon name="storefront" className="text-[22px]" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Shop Profile &amp; Merchant KYC
            </h2>
            <p className="text-xs text-slate-500">
              Details shown on Steadfast thermal shipping labels and COD receipts
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-xs font-medium">
          <AppIcon name="verified" className="text-[14px]" />
          {profile.kycStatus}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-[13px] font-medium text-slate-700">
            Shop / Brand Name
          </label>
          <input
            type="text"
            value={profile.shopName}
            onChange={(e) => onChange({ shopName: e.target.value })}
            className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[13px] font-medium text-slate-700">
            Owner / Authorized Contact
          </label>
          <input
            type="text"
            value={profile.ownerName}
            onChange={(e) => onChange({ ownerName: e.target.value })}
            className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[13px] font-medium text-slate-700">
            Merchant Hotline
          </label>
          <input
            type="text"
            value={profile.businessPhone}
            onChange={(e) => onChange({ businessPhone: e.target.value })}
            className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[13px] font-medium text-slate-700">
            Trade License / NID Ref
          </label>
          <input
            type="text"
            value={profile.tradeLicenseNo}
            onChange={(e) => onChange({ tradeLicenseNo: e.target.value })}
            className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-medium text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 transition-all"
          />
        </div>

        <div className="md:col-span-2 flex flex-col gap-1">
          <label className="text-[13px] font-medium text-slate-700">
            Return Hub Address
          </label>
          <input
            type="text"
            value={profile.returnAddress}
            onChange={(e) => onChange({ returnAddress: e.target.value })}
            className="w-full h-10 px-3.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 transition-all"
          />
        </div>
      </div>
    </div>
  );
}

interface TeamSecurityTabProps {
  members: TeamMember[];
  twoFactorEnabled: boolean;
  onToggleTwoFactor: () => void;
}

export function TeamSecurityTab({
  members,
  twoFactorEnabled,
  onToggleTwoFactor,
}: TeamSecurityTabProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-slate-200/80 flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
            <AppIcon name="admin_panel_settings" className="text-[22px]" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Team Operators &amp; Access Security
            </h2>
            <p className="text-xs text-slate-500">
              Authorized operators who can parse chats and book Steadfast parcels
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleTwoFactor}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
            twoFactorEnabled
              ? 'bg-emerald-50 border-emerald-200/70 text-emerald-700'
              : 'bg-slate-50 border-slate-200 text-slate-600'
          }`}
        >
          <AppIcon name={twoFactorEnabled ? 'verified_user' : 'shield'} className="text-[15px]" />
          <span>2FA Protection: {twoFactorEnabled ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
        {members.map((member) => (
          <div
            key={member.id}
            className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 px-4 py-3 bg-white hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-slate-800 text-white text-xs font-semibold flex items-center justify-center shrink-0">
                {member.name
                  .split(' ')
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join('')}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">
                  {member.name}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {member.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-medium">
                {member.role}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-medium">
                {member.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface SettingsTabBarProps {
  t: SettingsCopy;
  activeTab: SettingsTabKey;
  onSelectTab: (tab: SettingsTabKey) => void;
}

export function SettingsTabBar({
  t,
  activeTab,
  onSelectTab,
}: SettingsTabBarProps) {
  const tabs: {
    key: SettingsTabKey;
    label: string;
    icon: string;
    hasDot?: boolean;
  }[] = [
    { key: 'courier', label: t.tabCourier, icon: 'local_shipping', hasDot: true },
    { key: 'shop', label: t.tabShop, icon: 'storefront' },
    { key: 'team', label: t.tabTeam, icon: 'admin_panel_settings' },
  ];

  return (
    <div className="inline-flex items-center gap-1.5 overflow-x-auto bg-slate-100 border border-slate-200/80 p-1 rounded-xl">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onSelectTab(tab.key)}
            className={`flex items-center gap-2 py-2 px-3 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer ${
              isActive
                ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <AppIcon
              name={tab.icon}
              className={`text-[17px] ${isActive ? 'text-emerald-600' : 'text-slate-400'}`}
            />
            <span>{tab.label}</span>
            {tab.hasDot && isActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            )}
          </button>
        );
      })}
    </div>
  );
}
