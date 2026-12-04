'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthUser } from '@/lib/auth';
import { DashboardNavKey } from '@/data/dashboardMock';

interface DashboardSidebarProps {
  activeNav: DashboardNavKey;
  onSelectNav: (nav: DashboardNavKey) => void;
  user: AuthUser | null;
  onLogout: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function DashboardSidebar({
  activeNav,
  onSelectNav,
  user,
  onLogout,
  mobileOpen,
  onCloseMobile,
}: DashboardSidebarProps) {
  const router = useRouter();
  const shopName = user?.shopName || 'Dhaka Trends & Co.';
  const email = user?.email || 'dhakatrends@gmail.com';

  const navItems: {
    key: DashboardNavKey;
    label: string;
    icon: string;
    badge?: string;
  }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { key: 'new-order', label: 'New Order', icon: 'add_circle', badge: 'AI' },
    { key: 'orders', label: 'Orders', icon: 'inventory_2' },
    { key: 'courier-bookings', label: 'Courier Bookings', icon: 'local_shipping' },
    { key: 'settings', label: 'Settings', icon: 'settings' },
  ];

  const sidebarContent = (
    <aside className="h-full w-[260px] bg-[#0b1c30] flex flex-col justify-between border-r border-slate-800 shadow-xl select-none">
      <div className="flex flex-col">
        {/* Top Brand Bar */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/80">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[#00d166] text-[#00210b] flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
              <span className="material-symbols-outlined text-[20px] font-bold">
                local_shipping
              </span>
            </div>
            <span className="text-[18px] font-bold text-white tracking-tight leading-none">
              ParcelPilot
            </span>
          </Link>
          <span className="material-symbols-outlined text-[#00d166] text-[18px]">
            send
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1 px-2 pt-4">
          {navItems.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  onCloseMobile();
                  if (item.key === 'new-order' && activeNav !== 'new-order') {
                    router.push('/dashboard/new-order');
                    return;
                  }
                  if (item.key === 'orders' && activeNav !== 'orders') {
                    router.push('/dashboard/orders');
                    return;
                  }
                  if (item.key === 'courier-bookings' && activeNav !== 'courier-bookings') {
                    router.push('/dashboard/courier-bookings');
                    return;
                  }
                  if (item.key === 'settings' && activeNav !== 'settings') {
                    router.push('/dashboard/settings');
                    return;
                  }
                  onSelectNav(item.key);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[14px] transition-all cursor-pointer text-left ${
                  isActive
                    ? 'bg-white/10 text-white font-medium border-l-4 border-[#00d166] pl-3'
                    : 'text-[#bec6e0] hover:bg-white/5 hover:text-white font-normal'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[20px]">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#00d166]/20 text-[#00d166] text-[11px] font-semibold tracking-wider uppercase border border-[#00d166]/40">
                    <span className="material-symbols-outlined text-[12px]">
                      auto_awesome
                    </span>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Shop Profile Card */}
      <div className="p-2.5 border-t border-slate-800">
        <div className="bg-white/5 rounded-xl p-2.5 flex items-center justify-between border border-slate-800/80 gap-2">
          <div className="flex items-center gap-2.5 overflow-hidden min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#dce9ff]/15 border border-slate-700 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[#64ff92] text-[20px]">
                store
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-white font-medium text-[13px] truncate leading-tight">
                {shopName}
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[11px] text-slate-400 truncate">
                  {email}
                </span>
                <span className="px-1.5 py-0.5 bg-[#00d166] text-[#005324] text-[10px] font-bold rounded leading-none shrink-0">
                  Pro
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            title="Logout"
            className="text-slate-400 hover:text-[#ffdad6] hover:bg-white/10 p-1.5 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
          </button>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <div className="hidden lg:block fixed left-0 top-0 h-screen z-50">
        {sidebarContent}
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#0b1c30]/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative h-full z-10">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
