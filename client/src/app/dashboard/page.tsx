'use client';

import AppIcon from '@/components/ui/AppIcon';
import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { getStoredUser, clearAuthSession, AuthUser } from '@/lib/auth';
import {
  dispatchOrderApi,
  fetchOrdersApi,
  hasRealAuthToken,
  mapBackendOrderToConsignmentOrder,
  seedSampleOrdersApi,
  updateOrderApi,
} from '@/lib/orders';
import {
  DASHBOARD_COPY,
  DashboardNavKey,
  ConsignmentOrder,
  AttentionItem,
} from '@/data/dashboardMock';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import DashboardTopbar from '@/components/dashboard/DashboardTopbar';
import AnalyticsSection from '@/components/dashboard/AnalyticsSection';
import AttentionAndRoster from '@/components/dashboard/AttentionAndRoster';
import {
  AttentionFixModal,
  OrderInspectorModal,
} from '@/components/dashboard/QuickOrderModal';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [lang, setLang] = useState<'EN' | 'BN'>('EN');
  const [activeNav, setActiveNav] = useState<DashboardNavKey>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [orders, setOrders] = useState<ConsignmentOrder[]>([]);
  const [attentionItems, setAttentionItems] = useState<AttentionItem[]>([]);
  const [isLiveBackend, setIsLiveBackend] = useState(false);
  const [loadingDashboard, setLoadingDashboard] = useState(true);
  const [seedingDemo, setSeedingDemo] = useState(false);
  const [totalOrdersCount, setTotalOrdersCount] = useState(0);
  const [readyToBookCount, setReadyToBookCount] = useState(0);
  const [inTransitCount, setInTransitCount] = useState(0);
  const [deliveredCount, setDeliveredCount] = useState(0);
  const [returnedCount, setReturnedCount] = useState(0);

  const [editingAttention, setEditingAttention] =
    useState<AttentionItem | null>(null);
  const [inspectingOrder, setInspectingOrder] = useState<{
    order: ConsignmentOrder;
    mode: 'track' | 'receipt';
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  }, []);

  const applyLiveOrders = useCallback((mapped: ConsignmentOrder[]) => {
    setOrders(mapped);
    setTotalOrdersCount(mapped.length);
    setReadyToBookCount(
      mapped.filter((o) => o.status === 'READY_TO_BOOK').length,
    );
    setInTransitCount(
      mapped.filter((o) => o.status === 'BOOKED' || o.status === 'IN_TRANSIT')
        .length,
    );
    setDeliveredCount(mapped.filter((o) => o.status === 'DELIVERED').length);
    setReturnedCount(mapped.filter((o) => o.status === 'RETURNED').length);

    const flagged: AttentionItem[] = mapped
      .filter((o) => {
        const digits = o.phone.replace(/\D/g, '');
        return o.aiConfidence < 90 || digits.length !== 11;
      })
      .slice(0, 4)
      .map((o) => {
        const digits = o.phone.replace(/\D/g, '');
        const invalidPhone = digits.length !== 11;
        return {
          id: o.id,
          customerName: o.customerName,
          phone: o.phone,
          issueType: invalidPhone ? 'Invalid Phone' : 'Ambiguous Thana',
          detail: invalidPhone
            ? 'Phone number needs 11 BD digits (+880)'
            : o.deliveryLocation,
          severity: invalidPhone ? 'error' : 'warning',
          actionLabel: invalidPhone ? 'Edit Phone' : 'Fix Address',
        };
      });
    setAttentionItems(flagged);
  }, []);

  const loadDashboardOrders = useCallback(async () => {
    if (!hasRealAuthToken()) {
      setLoadingDashboard(false);
      return;
    }
    setIsLiveBackend(true);
    try {
      const backendOrders = await fetchOrdersApi();
      const active = backendOrders
        .filter((o) => o.status !== 'CANCELLED')
        .map(mapBackendOrderToConsignmentOrder);
      applyLiveOrders(active);
    } catch {
      // Leave empty state if server unreachable instead of showing fake orders
    } finally {
      setLoadingDashboard(false);
    }
  }, [applyLiveOrders]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const currentUser = getStoredUser();
      if (currentUser) {
        setUser(currentUser);
      }
      void loadDashboardOrders();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadDashboardOrders]);

  // Keyboard shortcut Cmd/Ctrl + N for + New Order
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        router.push('/dashboard/new-order');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router]);

  const handleLogout = () => {
    clearAuthSession();
    router.push('/login');
  };

  const handleSelectNav = (nav: DashboardNavKey) => {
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
    if (nav === 'settings') {
      router.push('/dashboard/settings');
      return;
    }
    setActiveNav(nav);
  };

  const handleExportCsv = () => {
    const headers = [
      'Order ID',
      'Customer',
      'Phone',
      'Delivery Location',
      'COD Amount',
      'AI Confidence',
      'Status',
      'Steadfast ID',
    ];
    const rows = orders.map((o) => [
      o.id,
      `"${o.customerName}"`,
      o.phone,
      `"${o.deliveryLocation}"`,
      o.codAmount,
      `${o.aiConfidence}%`,
      o.status,
      o.steadfastId || 'Unassigned',
    ]);
    const csvContent =
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'parcelpilot_daily_dispatch.csv';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Exported parcelpilot_daily_dispatch.csv');
  };

  const handleBookOrder = async (orderId: string) => {
    if (isLiveBackend) {
      try {
        const updated = await dispatchOrderApi(orderId, 'Steadfast Courier');
        const mapped = mapBackendOrderToConsignmentOrder(updated);
        const nextOrders = orders.map((o) => (o.id === orderId ? mapped : o));
        applyLiveOrders(nextOrders);
        showToast(
          `Booked ${mapped.displayId || orderId} to Steadfast Courier (${mapped.steadfastId || 'STDF'})`,
        );
        return;
      } catch {
        showToast('Failed to dispatch order to Steadfast.');
        return;
      }
    }

    const generatedSf = `SF-${Math.floor(70000000 + Math.random() * 29000000)}`;
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'BOOKED',
              steadfastId: o.steadfastId || generatedSf,
            }
          : o,
      ),
    );
    setReadyToBookCount((prev) => Math.max(0, prev - 1));
    setInTransitCount((prev) => prev + 1);
    showToast(`Booked ${orderId} to Steadfast Courier (${generatedSf})`);
  };

  const handleBatchVerify = async () => {
    if (isLiveBackend && attentionItems.length > 0) {
      try {
        const updatedRows = await Promise.all(
          attentionItems.map((item) =>
            updateOrderApi(item.id, {
              status: 'READY_TO_BOOK',
              aiConfidence: 'HIGH',
            }),
          ),
        );
        const byId = new Map(
          updatedRows.map((row) => [
            row.id,
            mapBackendOrderToConsignmentOrder(row),
          ]),
        );
        applyLiveOrders(orders.map((o) => byId.get(o.id) || o));
        showToast('All flagged consignments verified in PostgreSQL.');
        return;
      } catch {
        showToast('Failed to verify flagged consignments.');
        return;
      }
    }

    setAttentionItems([]);
    showToast('All flagged consignments verified and cleared.');
  };

  const handleSaveAttentionFix = async (id: string, updatedValue: string) => {
    if (isLiveBackend) {
      const targetItem = attentionItems.find((item) => item.id === id);
      const isPhoneFix = targetItem?.issueType === 'Invalid Phone';
      try {
        const updated = await updateOrderApi(
          id,
          isPhoneFix
            ? {
                customerPhone: updatedValue.replace(/\D/g, ''),
                status: 'READY_TO_BOOK',
                aiConfidence: 'HIGH',
              }
            : {
                thana: updatedValue,
                fullAddress: updatedValue,
                status: 'READY_TO_BOOK',
                aiConfidence: 'HIGH',
              },
        );
        const mapped = mapBackendOrderToConsignmentOrder(updated);
        applyLiveOrders(orders.map((o) => (o.id === id ? mapped : o)));
        setEditingAttention(null);
        showToast(`Verified consignment details: ${updatedValue}`);
        return;
      } catch {
        showToast('Failed to save verification update.');
        return;
      }
    }

    setAttentionItems((prev) => prev.filter((item) => item.id !== id));
    setEditingAttention(null);
    showToast(`Verified consignment details: ${updatedValue}`);
  };

  const handleSeedSampleOrders = async () => {
    if (seedingDemo) return;
    setSeedingDemo(true);
    try {
      const res = await seedSampleOrdersApi();
      const mapped = res.orders
        .filter((o) => o.status !== 'CANCELLED')
        .map(mapBackendOrderToConsignmentOrder);
      applyLiveOrders(mapped);
      showToast(`Loaded ${res.seeded} sample consignments into PostgreSQL.`);
    } catch {
      showToast('Failed to seed sample consignments.');
    } finally {
      setSeedingDemo(false);
    }
  };

  const shopDisplayName = user?.shopName || 'Dhaka Trends & Co.';
  const t = DASHBOARD_COPY[lang];

  return (
    <div
      className={`min-h-screen bg-slate-50/70 text-slate-900 font-sans ${
        lang === 'BN' ? 'font-bangla' : ''
      }`}
    >
      <DashboardSidebar
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        user={user}
        onLogout={handleLogout}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="lg:pl-[260px]">
        <DashboardTopbar
          lang={lang}
          onChangeLang={setLang}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenNewOrder={() => router.push('/dashboard/new-order')}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onSelectNav={handleSelectNav}
          user={user}
          onLogout={handleLogout}
        />

        <main className="w-full pt-20 sm:pt-22 px-4 sm:px-6 lg:px-8 pb-8">
          <div className="flex flex-col w-full gap-6">
            {/* Sub-tab Banner when viewing Orders / Courier Bookings / Settings */}
            {activeNav !== 'dashboard' && (
              <div className="bg-white rounded-xl p-4 border border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AppIcon
                    name={
                      activeNav === 'orders'
                        ? 'inventory_2'
                        : activeNav === 'courier-bookings'
                          ? 'local_shipping'
                          : 'settings'
                    }
                    className="text-emerald-600"
                  />
                  <span className="font-semibold text-[14px] text-slate-900 capitalize">
                    {activeNav.replace('-', ' ')} View (Mock Preview)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveNav('dashboard')}
                  className="text-[12px] font-medium text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
                >
                  Back to Overview
                </button>
              </div>
            )}

            {/* 1. Header & Welcome Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                  {t.welcomeBack}, {shopDisplayName}
                </h1>
                <p className="text-[13.5px] text-slate-500">
                  {t.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 h-9 px-3.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer"
                >
                  <AppIcon name="download" className="text-[16px] text-slate-500" />
                  <span>{t.exportCsv}</span>
                </button>

                <button
                  type="button"
                  onClick={() => router.push('/dashboard/new-order')}
                  className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white h-9 px-3.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer"
                >
                  <span>{t.newOrderPaste}</span>
                  <kbd className="hidden sm:inline-block ml-1 px-1.5 py-0.5 text-[10.5px] font-medium bg-white/15 text-emerald-50 rounded">
                    ⌘N
                  </kbd>
                </button>
              </div>
            </div>

            {activeNav === 'settings' ? (
              <div className="bg-white rounded-xl p-6 border border-slate-200/80 max-w-2xl">
                <h2 className="text-[16px] font-semibold text-slate-900 mb-1">
                  Merchant &amp; Steadfast API Settings
                </h2>
                <p className="text-[13px] text-slate-500 mb-4">
                  Connect live Steadfast Courier API keys once backend server deployment is active.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">
                      Store Name
                    </label>
                    <input
                      readOnly
                      value={shopDisplayName}
                      className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">
                      Merchant Email
                    </label>
                    <input
                      readOnly
                      value={user?.email || 'dhakatrends@gmail.com'}
                      className="w-full h-10 px-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-900"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <>
                {loadingDashboard ? (
                  <div className="bg-white rounded-xl border border-slate-200/80 p-8 flex items-center justify-center gap-3 text-[13px] text-slate-500">
                    <div className="w-5 h-5 rounded-full border-2 border-slate-200 border-t-emerald-600 animate-spin" />
                    <span>Loading orders from database...</span>
                  </div>
                ) : (
                  <>
                    {isLiveBackend && totalOrdersCount === 0 && (
                      <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="text-[13px] text-slate-700">
                          <span className="font-semibold text-slate-900">PostgreSQL Connected:</span> No orders saved yet. Create a parcel via Gemini AI or load 5 sample orders to explore live stats.
                        </div>
                        <button
                          type="button"
                          onClick={handleSeedSampleOrders}
                          disabled={seedingDemo}
                          className="shrink-0 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[12px] font-medium transition-colors cursor-pointer disabled:opacity-60"
                        >
                          {seedingDemo ? 'Seeding...' : 'Load 5 Sample Orders'}
                        </button>
                      </div>
                    )}

                    {activeNav === 'dashboard' && (
                      <AnalyticsSection
                        lang={lang}
                        totalOrdersCount={totalOrdersCount}
                        readyToBookCount={readyToBookCount}
                        inTransitCount={inTransitCount}
                        deliveredCount={deliveredCount}
                        returnedCount={returnedCount}
                        orders={orders}
                      />
                    )}

                    <AttentionAndRoster
                      lang={lang}
                      attentionItems={attentionItems}
                      onBatchVerify={handleBatchVerify}
                      onResolveAttention={(item) => setEditingAttention(item)}
                      orders={orders}
                      totalOrdersCount={totalOrdersCount}
                      searchQuery={searchQuery}
                      onBookOrder={handleBookOrder}
                      onInspectOrder={(order, mode) =>
                        setInspectingOrder({ order, mode })
                      }
                      onViewAllOrders={() => router.push('/dashboard/orders')}
                      onRefresh={loadDashboardOrders}
                    />
                  </>
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      <AttentionFixModal
        key={editingAttention?.id || 'closed'}
        item={editingAttention}
        onClose={() => setEditingAttention(null)}
        onSaveFix={handleSaveAttentionFix}
      />

      <OrderInspectorModal
        inspection={inspectingOrder}
        onClose={() => setInspectingOrder(null)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg border border-slate-800 text-[13px] font-medium flex items-center gap-2">
          <AppIcon name="check_circle" className="text-emerald-400 text-[18px]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
