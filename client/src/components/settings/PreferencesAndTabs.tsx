'use client';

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
    <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-100 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-[#0059bb] text-[22px]">
          tune
        </span>
        <h2 className="text-[18px] leading-[26px] font-semibold text-[#0b1c30]">
          {t.prefsTitle}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
        {/* Default Courier Selection */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] font-semibold uppercase tracking-wider text-[#565e74]">
            {t.defaultCourier}
          </span>
          <div className="flex flex-col gap-1 p-3 rounded-lg bg-[#eff4ff]">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-[14px] font-medium text-[#0b1c30]">
                Steadfast Express
              </span>
              <input
                type="radio"
                name="default_courier"
                checked={settings.defaultCourier === 'steadfast'}
                onChange={() => onChange({ defaultCourier: 'steadfast' })}
                className="accent-[#006d32] w-4 h-4 cursor-pointer"
              />
            </label>
            <span className="text-[12px] text-[#565e74]">{t.courierSub}</span>
          </div>
        </div>

        {/* Currency Display */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] font-semibold uppercase tracking-wider text-[#565e74]">
            {t.currencyDisplay}
          </span>
          <div className="flex flex-col gap-1 p-3 rounded-lg bg-[#eff4ff]">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-medium text-[#0b1c30]">
                {settings.currency}
              </span>
              <span className="material-symbols-outlined text-[#006d32] text-[18px]">
                check_circle
              </span>
            </div>
            <span className="text-[12px] text-[#565e74]">{t.currencySub}</span>
          </div>
        </div>

        {/* Language / AI Mode */}
        <div className="flex flex-col gap-1.5">
          <span className="text-[12px] font-semibold uppercase tracking-wider text-[#565e74]">
            {t.languageMode}
          </span>
          <div className="flex flex-col gap-1 p-3 rounded-lg bg-[#eff4ff]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-medium text-[#0b1c30]">
                {settings.languageMode}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-[#dce9ff] text-[#0059bb] text-[11px] font-bold shrink-0">
                Bangla + EN
              </span>
            </div>
            <span className="text-[12px] text-[#565e74]">{t.languageSub}</span>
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
    <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-100 flex flex-col gap-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#dce9ff] flex items-center justify-center text-[#0059bb]">
            <span className="material-symbols-outlined text-[24px]">
              storefront
            </span>
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-[#0b1c30]">
              Shop Profile &amp; Merchant KYC
            </h2>
            <p className="text-[12px] text-[#565e74]">
              Details shown on Steadfast thermal shipping labels and COD receipts
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#00d166]/20 text-[#005324] text-[12px] font-semibold">
          <span className="material-symbols-outlined text-[15px]">verified</span>
          {profile.kycStatus}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-[13px] font-semibold text-[#0b1c30]">
            Shop / Brand Name
          </label>
          <input
            type="text"
            value={profile.shopName}
            onChange={(e) => onChange({ shopName: e.target.value })}
            className="w-full h-10 px-3.5 bg-[#eff4ff] rounded-lg text-[14px] text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#0059bb]/20"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[13px] font-semibold text-[#0b1c30]">
            Owner / Authorized Contact
          </label>
          <input
            type="text"
            value={profile.ownerName}
            onChange={(e) => onChange({ ownerName: e.target.value })}
            className="w-full h-10 px-3.5 bg-[#eff4ff] rounded-lg text-[14px] text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#0059bb]/20"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[13px] font-semibold text-[#0b1c30]">
            Merchant Hotline
          </label>
          <input
            type="text"
            value={profile.businessPhone}
            onChange={(e) => onChange({ businessPhone: e.target.value })}
            className="w-full h-10 px-3.5 bg-[#eff4ff] rounded-lg text-[14px] text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#0059bb]/20"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[13px] font-semibold text-[#0b1c30]">
            Trade License / NID Ref
          </label>
          <input
            type="text"
            value={profile.tradeLicenseNo}
            onChange={(e) => onChange({ tradeLicenseNo: e.target.value })}
            className="w-full h-10 px-3.5 bg-[#eff4ff] rounded-lg text-[13px] font-medium text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#0059bb]/20"
          />
        </div>

        <div className="md:col-span-2 flex flex-col gap-1">
          <label className="text-[13px] font-semibold text-[#0b1c30]">
            Return Hub Address
          </label>
          <input
            type="text"
            value={profile.returnAddress}
            onChange={(e) => onChange({ returnAddress: e.target.value })}
            className="w-full h-10 px-3.5 bg-[#eff4ff] rounded-lg text-[14px] text-[#0b1c30] focus:outline-none focus:ring-2 focus:ring-[#0059bb]/20"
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
    <div className="bg-white rounded-xl p-6 shadow-xs border border-slate-100 flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#dce9ff] flex items-center justify-center text-[#0059bb]">
            <span className="material-symbols-outlined text-[24px]">
              admin_panel_settings
            </span>
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-[#0b1c30]">
              Team Operators &amp; Access Security
            </h2>
            <p className="text-[12px] text-[#565e74]">
              Authorized operators who can parse chats and book Steadfast parcels
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleTwoFactor}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer transition-colors ${
            twoFactorEnabled
              ? 'bg-[#00d166]/20 text-[#005324]'
              : 'bg-[#eff4ff] text-[#565e74]'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">
            {twoFactorEnabled ? 'verified_user' : 'shield'}
          </span>
          <span>2FA Protection: {twoFactorEnabled ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      <div className="divide-y divide-[#eff4ff] border border-slate-100 rounded-xl overflow-hidden">
        {members.map((member) => (
          <div
            key={member.id}
            className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 px-4 py-3 bg-white hover:bg-[#eff4ff]/50 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#0b1c30] text-white text-[12px] font-bold flex items-center justify-center shrink-0">
                {member.name
                  .split(' ')
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join('')}
              </div>
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-[#0b1c30] truncate">
                  {member.name}
                </p>
                <p className="text-[12px] text-[#565e74] truncate">
                  {member.email}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="px-2.5 py-0.5 rounded-full bg-[#dce9ff] text-[#0059bb] text-[11px] font-semibold">
                {member.role}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#64ff92]/30 text-[#005224] text-[11px] font-bold">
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
    <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto bg-[#eff4ff] px-4 py-1.5 rounded-xl shadow-xs">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onSelectTab(tab.key)}
            className={`flex items-center gap-2 py-2 px-3 rounded-lg text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
              isActive
                ? 'bg-white text-[#0b1c30] shadow-xs'
                : 'text-[#565e74] hover:text-[#0b1c30] hover:bg-white/60'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[18px] ${
                isActive ? 'text-[#0059bb]' : ''
              }`}
            >
              {tab.icon}
            </span>
            <span>{tab.label}</span>
            {tab.hasDot && isActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d166]" />
            )}
          </button>
        );
      })}
    </div>
  );
}
