'use client';

import AppIcon from '@/components/ui/AppIcon';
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
  }[] = [
    { key: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { key: 'new-order', label: 'New Order', icon: 'add_circle' },
    { key: 'orders', label: 'Orders', icon: 'inventory_2' },
    { key: 'courier-bookings', label: 'Courier Bookings', icon: 'local_shipping' },
    { key: 'settings', label: 'Settings', icon: 'settings' },
  ];

  const shopInitials = shopName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'PP';

  const sidebarContent = (
    <aside className="h-full w-[260px] bg-slate-950 flex flex-col justify-between border-r border-slate-800/80 select-none">
      <div className="flex flex-col">
        {/* Top Brand Bar */}
        <div className="h-14 px-4 flex items-center border-b border-slate-800/80">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-brand-green text-brand-dark flex items-center justify-center shadow-md shadow-brand-green/20 group-hover:scale-105 transition-transform">
              <AppIcon name="local_shipping" className="text-[18px] font-bold" />
            </div>
            <div className="flex flex-col">
              <span className="text-[17px] font-extrabold tracking-tight text-white leading-none font-sans">
                Parcel<span className="text-brand-green">Pilot</span>
              </span>
              <span className="text-[9.5px] font-semibold tracking-wider text-slate-400 uppercase mt-0.5">
                Logistics AI BD
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1 px-2.5 pt-4">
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
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13.5px] transition-colors cursor-pointer text-left ${
                  isActive
                    ? 'bg-white/10 text-white font-medium'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-100 font-normal'
                }`}
              >
                <AppIcon
                  name={item.icon}
                  className={`text-[18px] ${
                    isActive ? 'text-emerald-400' : 'text-slate-400'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Shop Profile Card */}
      <div className="p-3 border-t border-slate-800/80">
        <div className="bg-white/5 rounded-xl p-2.5 flex items-center justify-between border border-slate-800/80 gap-2">
          <div className="flex items-center gap-2.5 overflow-hidden min-w-0">
            <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700/80 flex items-center justify-center shrink-0 text-[12px] font-semibold text-slate-200">
              {shopInitials}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-slate-100 font-medium text-[13px] truncate leading-tight">
                {shopName}
              </span>
              <span className="text-[11px] text-slate-400 truncate mt-0.5">
                {email}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            title="Logout"
            className="text-slate-400 hover:text-rose-400 hover:bg-white/5 p-1.5 rounded-lg transition-colors cursor-pointer shrink-0"
          >
            <AppIcon name="logout" className="text-[17px]" />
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
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative h-full z-10">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
