'use client';

import AppIcon from '@/components/ui/AppIcon';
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
      className={`min-h-screen bg-slate-50/70 text-slate-900 antialiased ${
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
            <div className="pt-1">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {lang === 'BN' ? 'সেটিংস' : 'Settings'}
              </h1>
              <p className="text-sm text-slate-500 mt-0.5">
                {lang === 'BN'
                  ? 'কুরিয়ার কী, স্টোর প্রোফাইল ও ডিফল্ট সেটিংস পরিচালনা করুন।'
                  : 'Manage courier keys, store profile, and defaults.'}
              </p>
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
                  onTestResult={(msg) => showToast(msg)}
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

            {/* Bottom Save Footer Bar */}
            <div className="bg-white rounded-xl p-4 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    hasUnsavedChanges ? 'bg-amber-500' : 'bg-emerald-600'
                  }`}
                />
                <span className="text-[13px] text-slate-600">
                  {hasUnsavedChanges ? t.unsavedText : t.syncedText}{' '}
                  <span className="text-slate-900 font-medium">
                    {t.gatewayTitle}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-2.5 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={handleDiscard}
                  className="h-9 px-4 rounded-lg text-slate-600 hover:text-rose-700 hover:bg-rose-50 font-medium text-[13px] transition-colors cursor-pointer"
                >
                  {t.discard}
                </button>
                <button
                  type="button"
                  onClick={handleSaveAll}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[13px] transition-colors cursor-pointer"
                >
                  <AppIcon name="check" className="text-[17px]" />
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
          <AppIcon name="check_circle" className="text-[#64ff92] text-[20px]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
