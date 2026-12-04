'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import DashboardTopbar from '@/components/dashboard/DashboardTopbar';
import SteadfastGatewayCard from '@/components/settings/SteadfastGatewayCard';
import {
  RegionalPreferencesCard,
  SettingsTabBar,
  ShopProfileTab,
  TeamSecurityTab,
} from '@/components/settings/PreferencesAndTabs';
import { AuthUser, clearAuthSession, getStoredUser } from '@/lib/auth';
import { DashboardNavKey } from '@/data/dashboardMock';
import {
  DEFAULT_SHOP_PROFILE,
  DEFAULT_STEADFAST_SETTINGS,
  INITIAL_TEAM_MEMBERS,
  SETTINGS_COPY,
  SettingsTabKey,
  ShopProfileSettings,
  SteadfastSettings,
} from '@/data/settingsMock';

const SETTINGS_STORAGE_KEY = 'parcelpilot_settings_v1';

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [lang, setLang] = useState<'EN' | 'BN'>('EN');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SettingsTabKey>('courier');

  const [steadfast, setSteadfast] = useState<SteadfastSettings>(
    DEFAULT_STEADFAST_SETTINGS,
  );
  const [savedSteadfast, setSavedSteadfast] = useState<SteadfastSettings>(
    DEFAULT_STEADFAST_SETTINGS,
  );
  const [shopProfile, setShopProfile] = useState<ShopProfileSettings>(
    DEFAULT_SHOP_PROFILE,
  );
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = SETTINGS_COPY[lang];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(null), 3200);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const currentUser = getStoredUser();
      if (currentUser) {
        setUser(currentUser);
        setShopProfile((prev) => ({
          ...prev,
          shopName: currentUser.shopName || prev.shopName,
          ownerName: currentUser.fullName || prev.ownerName,
        }));
      }
      try {
        const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as {
            steadfast?: SteadfastSettings;
            shopProfile?: ShopProfileSettings;
            twoFactorEnabled?: boolean;
          };
          if (parsed.steadfast) {
            setSteadfast(parsed.steadfast);
            setSavedSteadfast(parsed.steadfast);
          }
          if (parsed.shopProfile) setShopProfile(parsed.shopProfile);
          if (typeof parsed.twoFactorEnabled === 'boolean') {
            setTwoFactorEnabled(parsed.twoFactorEnabled);
          }
        }
      } catch {
        // Ignore storage errors in demo mode
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const hasUnsavedChanges =
    JSON.stringify(steadfast) !== JSON.stringify(savedSteadfast);

  const handleSaveAll = () => {
    setSavedSteadfast(steadfast);
    try {
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify({ steadfast, shopProfile, twoFactorEnabled }),
      );
    } catch {
      // Ignore storage errors
    }
    showToast(t.toastSaved);
  };

  const handleDiscard = () => {
    setSteadfast(savedSteadfast);
    showToast(t.toastDiscarded);
  };

  const handleNav = (nav: DashboardNavKey) => {
    if (nav === 'settings') return;
    if (nav === 'new-order') {
      router.push('/dashboard/new-order');
      return;
    }
    if (nav === 'orders') {
      router.push('/dashboard/orders');
      return;
    }
    if (nav === 'courier-bookings') {
      router.push('/dashboard/courier-bookings');
      return;
    }
    router.push('/dashboard');
  };

  const handleLogout = () => {
    clearAuthSession();
    router.push('/login');
  };

  return (
    <div
      className={`min-h-screen bg-[#f8f9ff] text-[#0b1c30] antialiased ${
        lang === 'BN' ? 'font-bangla' : ''
      }`}
    >
      <DashboardSidebar
        activeNav="settings"
        onSelectNav={handleNav}
        user={user}
        onLogout={handleLogout}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="lg:pl-[260px]">
        <DashboardTopbar
          lang={lang}
          onChangeLang={setLang}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenNewOrder={() => router.push('/dashboard/new-order')}
          onOpenMobileMenu={() => setMobileNavOpen(true)}
          onSelectNav={handleNav}
          user={user}
          onLogout={handleLogout}
        />

        <main className="w-full pt-20 px-4 sm:px-6 lg:px-8 pb-10">
          <div className="flex flex-col gap-6 max-w-6xl mx-auto w-full">
            {/* Header Block */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-1">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded-full bg-[#dce9ff] text-[#0059bb] text-[12px] font-semibold tracking-wider uppercase">
                    {t.systemConfig}
                  </span>
                  <span className="text-[#565e74] text-[12px]">•</span>
                  <span className="text-[#3c4a3d] text-[12px] font-medium">
                    {t.buildVersion}
                  </span>
                </div>
                <h1 className="text-[28px] sm:text-[32px] leading-[40px] font-bold tracking-tight text-[#0b1c30]">
                  {t.title}
                </h1>
                <p className="text-[14px] text-[#565e74] max-w-2xl">
                  {t.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00d166]/15 text-[#006d32] text-[12px] font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#00d166] animate-pulse" />
                  {t.operational}
                </span>
              </div>
            </div>

            {/* Navigation Tabs */}
            <SettingsTabBar
              t={t}
              activeTab={activeTab}
              onSelectTab={setActiveTab}
            />

            {/* Main Content */}
            {activeTab === 'courier' && (
              <section className="flex flex-col gap-6">
                <SteadfastGatewayCard
                  t={t}
                  settings={steadfast}
                  onChange={(patch) =>
                    setSteadfast((prev) => ({ ...prev, ...patch }))
                  }
                  onSave={handleSaveAll}
                  onRegenerateHint={() => showToast(t.toastRegenerate)}
                />
                <RegionalPreferencesCard
                  t={t}
                  settings={steadfast}
                  onChange={(patch) =>
                    setSteadfast((prev) => ({ ...prev, ...patch }))
                  }
                />
              </section>
            )}

            {activeTab === 'shop' && (
              <ShopProfileTab
                profile={shopProfile}
                onChange={(patch) =>
                  setShopProfile((prev) => ({ ...prev, ...patch }))
                }
              />
            )}

            {activeTab === 'team' && (
              <TeamSecurityTab
                members={INITIAL_TEAM_MEMBERS}
                twoFactorEnabled={twoFactorEnabled}
                onToggleTwoFactor={() => setTwoFactorEnabled((prev) => !prev)}
              />
            )}

            {/* Bottom Sticky Save Footer Bar */}
            <div className="sticky bottom-4 z-30 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    hasUnsavedChanges ? 'bg-[#0059bb]' : 'bg-[#00d166]'
                  }`}
                />
                <span className="text-[14px] text-[#565e74]">
                  {hasUnsavedChanges ? t.unsavedText : t.syncedText}{' '}
                  <span className="text-[#0b1c30] font-medium">
                    {t.gatewayTitle}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-2.5 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={handleDiscard}
                  className="h-10 px-4 rounded-lg text-[#565e74] hover:text-[#ba1a1a] hover:bg-[#ffdad6]/30 font-semibold text-[13px] transition-colors cursor-pointer"
                >
                  {t.discard}
                </button>
                <button
                  type="button"
                  onClick={handleSaveAll}
                  className="inline-flex items-center gap-1.5 h-10 px-5 rounded-lg bg-[#00d166] text-[#005324] font-semibold text-[13px] shadow-md hover:brightness-95 transition-all cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                  <span>{t.save}</span>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 right-6 z-50 bg-[#213145] text-[#eaf1ff] px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2 text-[13px] font-medium">
          <span className="material-symbols-outlined text-[#64ff92] text-[20px]">
            check_circle
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
