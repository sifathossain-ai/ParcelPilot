'use client';

import AppIcon from '@/components/ui/AppIcon';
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
    <header className="fixed top-0 left-0 lg:left-[260px] right-0 h-14 bg-white/[0.98] backdrop-blur-2xl border-b border-slate-200/90 shadow-[0_4px_16px_-6px_rgba(15,23,42,0.05)] z-40 px-4 sm:px-6">
      <div className="h-full w-full flex items-center justify-between gap-3 sm:gap-4">
        {/* Left: Mobile Menu + Subtle Context Label */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 -ml-1 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <AppIcon name="menu" className="text-[20px]" />
          </button>

          <button
            type="button"
            onClick={() => onSelectNav('dashboard')}
            className="hidden sm:inline-flex items-center gap-2 text-[13px] font-semibold text-slate-600 hover:text-brand-dark transition-colors cursor-pointer"
          >
            <span className="w-7 h-7 rounded-lg bg-brand-green text-brand-dark flex items-center justify-center shadow-xs">
              <AppIcon name="local_shipping" className="text-[16px] font-bold" />
            </span>
            <span>Merchant Portal</span>
          </button>
        </div>

        {/* Center: Search Input */}
        <div className="flex-1 max-w-md mx-1 sm:mx-4">
          <div className="relative flex items-center">
            <AppIcon name="search" className="absolute left-3 text-slate-400 text-[16px] pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full h-9 pl-9 pr-8 bg-slate-50 border border-slate-200 rounded-lg text-[13px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                title="Clear search"
              >
                <AppIcon name="close" className="text-[15px]" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Language + New Order CTA + Notifications + Avatar */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Bilingual Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="hidden sm:inline-flex items-center h-9 p-1 rounded-xl bg-slate-100 border border-slate-200/90 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)]"
          >
            <button
              type="button"
              onClick={() => onChangeLang('EN')}
              className={`h-7 px-2.5 rounded-lg inline-flex items-center justify-center text-xs font-semibold leading-none whitespace-nowrap transition-all duration-200 cursor-pointer font-sans ${
                lang === 'EN'
                  ? 'bg-white text-brand-dark font-bold shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12),inset_0_1px_0_#fff] ring-1 ring-slate-200/80'
                  : 'text-slate-500 hover:text-brand-dark hover:bg-white/70'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('BN')}
              className={`h-7 px-2.5 rounded-lg inline-flex items-center justify-center text-xs font-semibold leading-none whitespace-nowrap transition-all duration-200 cursor-pointer font-bangla ${
                lang === 'BN'
                  ? 'bg-white text-brand-dark font-bold shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12),inset_0_1px_0_#fff] ring-1 ring-slate-200/80'
                  : 'text-slate-500 hover:text-brand-dark hover:bg-white/70'
              }`}
            >
              বাংলা
            </button>
          </div>

          {/* Primary + New Order Button */}
          <button
            type="button"
            onClick={onOpenNewOrder}
            className="nav-glass-cta h-9 px-3.5 sm:px-4 rounded-xl inline-flex items-center justify-center gap-1.5 font-bold text-[13px] text-brand-dark leading-none whitespace-nowrap cursor-pointer"
          >
            <AppIcon name="add" className="text-[16px]" />
            <span className="hidden sm:inline">{t.newOrderShort}</span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              className="relative p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <AppIcon name="notifications" className="text-[20px]" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-emerald-500 rounded-full ring-2 ring-white" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-76 bg-white rounded-xl shadow-lg border border-slate-200/80 p-3 z-50">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="text-[13px] font-semibold text-slate-900">
                    Notifications
                  </span>
                  <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    Live
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {MOCK_NOTIFICATIONS.map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-lg bg-slate-50/70 hover:bg-slate-100/80 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-medium text-slate-900">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {item.time}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-slate-500 mt-0.5">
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
            className="relative flex items-center gap-1 pl-2 border-l border-slate-200"
            ref={profileRef}
          >
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="flex items-center gap-1 cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white">
                <AppIcon name="person" className="text-[16px]" />
              </div>
              <AppIcon name="expand_more" className="text-slate-400 text-[16px] group-hover:text-slate-700" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-10 w-56 bg-white rounded-xl shadow-lg border border-slate-200/80 p-1.5 z-50">
                <div className="px-2.5 py-2 border-b border-slate-100 mb-1">
                  <p className="text-[13px] font-semibold text-slate-900 truncate">
                    {user?.fullName || 'Sifat Hossain'}
                  </p>
                  <p className="text-[11.5px] text-slate-500 truncate">
                    {user?.shopName || 'Dhaka Trends & Co.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectNav('settings');
                    setProfileOpen(false);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-2 text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 rounded-lg cursor-pointer"
                >
                  <AppIcon name="settings" className="text-[15px] text-slate-500" />
                  <span>Settings</span>
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full flex items-center gap-2 px-2.5 py-2 text-[12.5px] font-medium text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                >
                  <AppIcon name="logout" className="text-[15px]" />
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
