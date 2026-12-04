'use client';

import React, { useState, useRef, useEffect } from 'react';
import { AuthUser } from '@/lib/auth';
import {
  DashboardNavKey,
  MOCK_NOTIFICATIONS,
  DASHBOARD_COPY,
} from '@/data/dashboardMock';

interface DashboardTopbarProps {
  lang: 'EN' | 'BN';
  onChangeLang: (lang: 'EN' | 'BN') => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenNewOrder: () => void;
  onOpenMobileMenu: () => void;
  onSelectNav: (nav: DashboardNavKey) => void;
  user: AuthUser | null;
  onLogout: () => void;
}

export default function DashboardTopbar({
  lang,
  onChangeLang,
  searchQuery,
  onSearchChange,
  onOpenNewOrder,
  onOpenMobileMenu,
  onSelectNav,
  user,
  onLogout,
}: DashboardTopbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const t = DASHBOARD_COPY[lang];

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="fixed top-0 left-0 lg:left-[260px] right-0 h-16 bg-white border-b border-[#bbcbb9]/30 z-40 px-4 sm:px-6">
      <div className="h-full w-full flex items-center justify-between gap-3 sm:gap-4">
        {/* Left: Mobile Menu + Brand Mark + Breadcrumb */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 -ml-1 rounded-lg text-[#0b1c30] hover:bg-[#eff4ff] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]">menu</span>
          </button>

          <div className="hidden sm:flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-[#006d32] text-white flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-[16px]">
                local_shipping
              </span>
            </div>
            <nav className="flex items-center gap-1 text-[#3c4a3d] text-[12px]">
              <button
                type="button"
                onClick={() => onSelectNav('dashboard')}
                className="text-[#3c4a3d] hover:text-[#0b1c30] transition-colors font-medium cursor-pointer"
              >
                Portal
              </button>
              <span className="material-symbols-outlined text-[14px]">
                chevron_right
              </span>
              <button
                type="button"
                onClick={() => onSelectNav('orders')}
                className="text-[#3c4a3d] hover:text-[#0b1c30] transition-colors font-medium cursor-pointer hidden md:inline"
              >
                Logistics Roster
              </button>
              <span className="material-symbols-outlined text-[14px] hidden md:inline">
                chevron_right
              </span>
              <span className="text-[#0b1c30] font-semibold">Dhaka North Hub</span>
            </nav>
          </div>
        </div>

        {/* Center: Search Input */}
        <div className="flex-1 max-w-lg mx-1 sm:mx-4">
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-3 text-[#565e74] text-[18px] pointer-events-none">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full h-10 pl-9 pr-8 bg-[#eff4ff] border border-[#bbcbb9]/50 rounded-lg text-[13px] text-[#0b1c30] placeholder:text-[#565e74] focus:outline-none focus:border-[#0059bb] focus:ring-2 focus:ring-[#0059bb]/20 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 text-[#565e74] hover:text-[#0b1c30] cursor-pointer"
                title="Clear search"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Language + New Order CTA + Notifications + Avatar */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Bilingual Switcher */}
          <div className="hidden sm:flex items-center bg-[#e5eeff] p-0.5 rounded-lg border border-[#bbcbb9]/40">
            <button
              type="button"
              onClick={() => onChangeLang('EN')}
              className={`px-2.5 py-1 rounded text-[12px] font-semibold transition-all cursor-pointer ${
                lang === 'EN'
                  ? 'bg-white text-[#0b1c30] shadow-xs'
                  : 'text-[#565e74] hover:text-[#0b1c30]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('BN')}
              className={`px-2.5 py-1 rounded text-[12px] font-semibold transition-all cursor-pointer font-bangla ${
                lang === 'BN'
                  ? 'bg-white text-[#0b1c30] shadow-xs'
                  : 'text-[#565e74] hover:text-[#0b1c30]'
              }`}
            >
              বাংলা
            </button>
          </div>

          {/* Primary + New Order Button */}
          <button
            type="button"
            onClick={onOpenNewOrder}
            className="inline-flex items-center gap-1.5 h-10 px-3 sm:px-4 bg-[#00d166] text-[#005324] font-semibold text-[13px] rounded-lg shadow-xs hover:brightness-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span className="hidden sm:inline">{t.newOrderShort}</span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              className="relative p-2 text-[#3c4a3d] hover:text-[#0b1c30] hover:bg-[#eff4ff] rounded-lg transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]">
                notifications
              </span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#00d166] rounded-full ring-2 ring-white" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-[#bbcbb9]/40 p-3 z-50">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="text-[13px] font-bold text-[#0b1c30]">
                    Courier Webhook Alerts
                  </span>
                  <span className="text-[11px] font-semibold text-[#006d32] bg-[#64ff92]/25 px-2 py-0.5 rounded-full">
                    Live
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  {MOCK_NOTIFICATIONS.map((item) => (
                    <div
                      key={item.id}
                      className="p-2 rounded-lg bg-[#eff4ff]/60 hover:bg-[#eff4ff] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold text-[#0b1c30]">
                          {item.title}
                        </span>
                        <span className="text-[10px] text-[#565e74]">
                          {item.time}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#3c4a3d] mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile Menu */}
          <div
            className="relative flex items-center gap-1 pl-2 border-l border-[#bbcbb9]/40"
            ref={profileRef}
          >
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="flex items-center gap-1 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-[#006d32] flex items-center justify-center text-white shadow-xs">
                <span className="material-symbols-outlined text-[18px]">person</span>
              </div>
              <span className="material-symbols-outlined text-[#3c4a3d] text-[18px] group-hover:text-[#0b1c30]">
                expand_more
              </span>
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-11 w-56 bg-white rounded-xl shadow-xl border border-[#bbcbb9]/40 p-2 z-50">
                <div className="px-2.5 py-2 border-b border-slate-100 mb-1">
                  <p className="text-[13px] font-bold text-[#0b1c30] truncate">
                    {user?.fullName || 'Sifat Hossain'}
                  </p>
                  <p className="text-[11px] text-[#565e74] truncate">
                    {user?.shopName || 'Dhaka Trends & Co.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectNav('settings');
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 text-[12px] font-medium text-[#0b1c30] hover:bg-[#eff4ff] rounded-lg cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    settings
                  </span>
                  <span>Courier & Account Settings</span>
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full flex items-center gap-2 px-2.5 py-2 text-[12px] font-medium text-[#ba1a1a] hover:bg-[#ffdad6]/50 rounded-lg cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    logout
                  </span>
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
