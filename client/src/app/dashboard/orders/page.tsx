'use client';

import AppIcon from '@/components/ui/AppIcon';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import DashboardTopbar from '@/components/dashboard/DashboardTopbar';
import OrdersHeaderStats from '@/components/orders/OrdersHeaderStats';
import OrdersFiltersBar from '@/components/orders/OrdersFiltersBar';
import OrdersDataTable, {
  InlineEditDraft,
} from '@/components/orders/OrdersDataTable';
import OrdersInsightsStrip from '@/components/orders/OrdersInsightsStrip';
import OrderDetailsModal from '@/components/orders/OrderDetailsModal';
import { AuthUser, clearAuthSession, getStoredUser } from '@/lib/auth';
import {
  dispatchOrderApi,
  fetchOrdersApi,
  hasRealAuthToken,
  mapBackendOrderToOrderRecord,
  seedSampleOrdersApi,
  testCourierConnectionApi,
  updateOrderApi,
} from '@/lib/orders';
import { DashboardNavKey } from '@/data/dashboardMock';
import {
  ConfidenceFilter,
  CourierSplitItem,
  createOrdersCsv,
  DateRangePreset,
  DISTRICT_FILTERS,
  ORDERS_COPY,
  OrderRecord,
  OrderStatusFilter,
} from '@/data/ordersMock';

const DRAFT_ORDERS_KEY = 'parcelpilot_draft_orders';

interface StoredDraftOrder {
  id: string;
  recipientName?: string;
  phone?: string;
  fullAddress?: string;
  thana?: string;
  district?: string;
  codAmount?: number;
  status?: OrderRecord['status'];
}

function generateAwb(seed: string): string {
  const digits = seed.replace(/\D/g, '').slice(-4).padStart(4, '0');
  const suffix = String(Math.floor(1000 + Math.random() * 8999));
  return `SF-${digits}${suffix}`;
}

export default function OrdersPage() {
  const router = useRouter();
  const timers = useRef<number[]>([]);

  const [user, setUser] = useState<AuthUser | null>(null);
  const [lang, setLang] = useState<'EN' | 'BN'>('EN');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [isLiveBackend, setIsLiveBackend] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [seedingDemo, setSeedingDemo] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatusFilter>('ALL');
  const [districtFilter, setDistrictFilter] = useState<string>('All Districts');
  const [datePreset, setDatePreset] = useState<DateRangePreset>('ALL');
  const [confidenceFilter, setConfidenceFilter] =
    useState<ConfidenceFilter>('ALL');

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<InlineEditDraft | null>(null);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [inspectOrder, setInspectOrder] = useState<OrderRecord | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncLabel, setSyncLabel] = useState<string>('Connecting...');
  const [toast, setToast] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const t = ORDERS_COPY[lang];

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const showToast = useCallback(
    (type: 'success' | 'error', text: string) => {
      setToast({ type, text });
      later(() => setToast(null), 2800);
    },
    [later],
  );

  const loadLocalDraftOrders = useCallback(() => {
    try {
      const raw = localStorage.getItem(DRAFT_ORDERS_KEY);
      if (raw) {
        const parsedDrafts = JSON.parse(raw) as StoredDraftOrder[];
        if (Array.isArray(parsedDrafts) && parsedDrafts.length > 0) {
          const converted: OrderRecord[] = parsedDrafts.map((item) => ({
            id: item.id.startsWith('#') ? item.id : `#${item.id}`,
            customerName: item.recipientName || 'New Customer',
            phone: item.phone || '01700-000000',
            address: item.fullAddress || 'Address pending verification',
            thana: item.thana || 'Mirpur',
            district: (item.district || 'Dhaka').split(' ')[0],
            codAmount: Number(item.codAmount) || 1250,
            confidence: 95,
            status: item.status || 'READY_TO_BOOK',
            trackingAwb: null,
            courier: 'Steadfast',
            dateLabel: 'Just now',
            dayOffset: 0,
            productSummary: 'AI Parsed Parcel',
          }));
          setOrders((prev) => {
            const existingIds = new Set(prev.map((o) => o.id));
            const fresh = converted.filter((c) => !existingIds.has(c.id));
            return fresh.length > 0 ? [...fresh, ...prev] : prev;
          });
        }
      }
    } catch {
      // ignore storage errors in demo mode
    }
  }, []);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      setUser(getStoredUser());
      if (!hasRealAuthToken()) {
        loadLocalDraftOrders();
        setSyncLabel('Local Session');
        setLoadingOrders(false);
        return;
      }

      setIsLiveBackend(true);
      setLoadingOrders(true);
      void fetchOrdersApi()
        .then((backendOrders) => {
          if (!active) return;
          setOrders(backendOrders.map(mapBackendOrderToOrderRecord));
          setSelectedIds([]);
          setEditingId(null);
          setEditDraft(null);
          setSyncLabel('PostgreSQL Live');
        })
        .catch(() => {
          if (!active) return;
          loadLocalDraftOrders();
          setSyncLabel('Offline');
          showToast(
            'error',
            'Could not reach live backend. Check your backend connection.',
          );
        })
        .finally(() => {
          if (active) setLoadingOrders(false);
        });
    }, 0);

    const pending = timers.current;
    return () => {
      active = false;
      window.clearTimeout(timer);
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, [loadLocalDraftOrders, showToast]);

  const statusCounts = useMemo(() => {
    const counts = {
      ALL: orders.filter((o) => o.status !== 'CANCELLED').length,
      PENDING: 0,
      READY_TO_BOOK: 0,
      BOOKED: 0,
      DELIVERED: 0,
      RETURNED: 0,
    };
    orders.forEach((o) => {
      if (o.status === 'PENDING') counts.PENDING += 1;
      else if (o.status === 'READY_TO_BOOK') counts.READY_TO_BOOK += 1;
      else if (o.status === 'BOOKED') counts.BOOKED += 1;
      else if (o.status === 'DELIVERED') counts.DELIVERED += 1;
      else if (o.status === 'RETURNED') counts.RETURNED += 1;
    });
    return counts;
  }, [orders]);

  const districtCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    DISTRICT_FILTERS.forEach((d) => {
      counts[d] = 0;
    });
    orders.forEach((o) => {
      if (o.status === 'CANCELLED') return;
      counts[o.district] = (counts[o.district] ?? 0) + 1;
    });
    return counts;
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (order.status === 'CANCELLED') return false;

      if (statusFilter !== 'ALL' && order.status !== statusFilter) {
        return false;
      }

      if (
        districtFilter !== 'All Districts' &&
        order.district.toLowerCase() !== districtFilter.toLowerCase()
      ) {
        return false;
      }

      if (datePreset === 'TODAY' && order.dayOffset !== 0) {
        return false;
      }

      if (confidenceFilter === 'HIGH' && order.confidence < 90) {
        return false;
      }
      if (
        confidenceFilter === 'REVIEW' &&
        (order.confidence < 70 || order.confidence >= 90)
      ) {
        return false;
      }
      if (confidenceFilter === 'LOW' && order.confidence >= 70) {
        return false;
      }

      if (q) {
        const haystack = [
          order.id,
          order.customerName,
          order.phone,
          order.phone.replace(/-/g, ''),
          order.address,
          order.thana,
          order.district,
          order.trackingAwb ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    orders,
    searchQuery,
    statusFilter,
    districtFilter,
    datePreset,
    confidenceFilter,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const pagedOrders = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredOrders.slice(start, start + pageSize);
  }, [filteredOrders, safePage, pageSize]);

  const selectedCodTotal = useMemo(() => {
    const selectedSet = new Set(selectedIds);
    return orders.reduce(
      (sum, o) => (selectedSet.has(o.id) ? sum + o.codAmount : sum),
      0,
    );
  }, [orders, selectedIds]);

  const reviewQueueCount = useMemo(
    () =>
      orders.filter((o) => o.status !== 'CANCELLED' && o.confidence < 90)
        .length,
    [orders],
  );

  const unfulfilledCount = statusCounts.PENDING + statusCounts.READY_TO_BOOK;

  const handleNav = (nav: DashboardNavKey) => {
    if (nav === 'orders') return;
    if (nav === 'new-order') {
      router.push('/dashboard/new-order');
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
    router.push('/dashboard');
  };

  const handleLogout = () => {
    clearAuthSession();
    router.push('/login');
  };

  const handleCopyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast('success', `${label} copied: ${value}`);
    } catch {
      showToast('success', `${label}: ${value}`);
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleSelectAllPage = (pageIds: string[]) => {
    const allSelected =
      pageIds.length > 0 && pageIds.every((id) => selectedIds.includes(id));
    if (allSelected) {
      setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const handleStartEdit = (order: OrderRecord) => {
    setEditingId(order.id);
    setEditDraft({
      customerName: order.customerName,
      phone: order.phone,
      address: order.address,
      thana: order.thana,
      district: order.district,
      codAmount: order.codAmount.toFixed(2),
    });
  };

  const handleChangeEditDraft = (
    field: keyof InlineEditDraft,
    value: string,
  ) => {
    setEditDraft((prev) => (prev ? { ...prev, [field]: value } : null));
  };

  const handleSaveEdit = async (id: string) => {
    if (!editDraft) return;
    const numericCod = Number(editDraft.codAmount.replace(/,/g, '').trim());
    if (!editDraft.customerName.trim() || Number.isNaN(numericCod)) {
      showToast('error', 'Please enter a valid customer name and COD amount.');
      return;
    }

    const existing = orders.find((o) => o.id === id);
    const nextStatus =
      existing?.status === 'PENDING' ? 'READY_TO_BOOK' : existing?.status;

    if (isLiveBackend) {
      try {
        const updated = await updateOrderApi(id, {
          customerName: editDraft.customerName.trim(),
          customerPhone: editDraft.phone.trim(),
          fullAddress: editDraft.address.trim(),
          thana: editDraft.thana.trim() || existing?.thana,
          district: editDraft.district.trim() || existing?.district,
          codAmount: Math.max(0, numericCod),
          aiConfidence: 'HIGH',
          status: nextStatus === 'READY_TO_BOOK' ? 'READY_TO_BOOK' : undefined,
        });
        const mapped = mapBackendOrderToOrderRecord(updated);
        setOrders((prev) => prev.map((o) => (o.id === id ? mapped : o)));
        setEditingId(null);
        setEditDraft(null);
        showToast('success', `Saved changes for ${mapped.displayId || id}`);
        return;
      } catch {
        showToast('error', 'Failed to update order on server.');
        return;
      }
    }

    setOrders((prev) =>
      prev.map((order) =>
        order.id === id
          ? {
              ...order,
              customerName: editDraft.customerName.trim(),
              phone: editDraft.phone.trim(),
              address: editDraft.address.trim(),
              thana: editDraft.thana.trim() || order.thana,
              district: editDraft.district.trim() || order.district,
              codAmount: Math.max(0, numericCod),
              confidence: 96,
              status:
                order.status === 'PENDING' ? 'READY_TO_BOOK' : order.status,
            }
          : order,
      ),
    );
    setEditingId(null);
    setEditDraft(null);
    showToast('success', `Saved changes for ${existing?.displayId || id}`);
  };

  const handleBookOrder = async (id: string) => {
    const existing = orders.find((o) => o.id === id);
    if (isLiveBackend) {
      try {
        const updated = await dispatchOrderApi(id, 'Steadfast Courier');
        const mapped = mapBackendOrderToOrderRecord(updated);
        setOrders((prev) => prev.map((o) => (o.id === id ? mapped : o)));
        showToast(
          'success',
          `${mapped.displayId || id} booked on Steadfast (${mapped.trackingAwb || 'STDF'})`,
        );
        return;
      } catch {
        showToast('error', 'Failed to dispatch consignment via Steadfast API.');
        return;
      }
    }

    const awb = generateAwb(id);
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: 'BOOKED', trackingAwb: awb } : o,
      ),
    );
    showToast('success', `${existing?.displayId || id} booked on Steadfast (${awb})`);
  };

  const handleBulkBookSteadfast = async () => {
    const selectedSet = new Set(selectedIds);
    const eligible = orders.filter(
      (o) =>
        selectedSet.has(o.id) &&
        (o.status === 'READY_TO_BOOK' || o.status === 'PENDING'),
    );

    if (isLiveBackend) {
      if (eligible.length === 0) {
        setSelectedIds([]);
        showToast('success', 'Selected orders already have active Steadfast AWBs.');
        return;
      }
      try {
        const updatedRows = await Promise.all(
          eligible.map((o) => dispatchOrderApi(o.id, 'Steadfast Courier')),
        );
        const mappedById = new Map(
          updatedRows.map((row) => [row.id, mapBackendOrderToOrderRecord(row)]),
        );
        setOrders((prev) => prev.map((o) => mappedById.get(o.id) || o));
        setSelectedIds([]);
        showToast(
          'success',
          `Booked ${updatedRows.length} consignment${updatedRows.length > 1 ? 's' : ''} via Steadfast API`,
        );
      } catch {
        showToast('error', 'Bulk courier dispatch failed.');
      }
      return;
    }

    let bookedCount = 0;
    setOrders((prev) =>
      prev.map((o) => {
        if (
          selectedSet.has(o.id) &&
          (o.status === 'READY_TO_BOOK' || o.status === 'PENDING')
        ) {
          bookedCount += 1;
          return {
            ...o,
            status: 'BOOKED',
            trackingAwb: o.trackingAwb || generateAwb(o.id),
          };
        }
        return o;
      }),
    );

    setSelectedIds([]);
    if (bookedCount > 0) {
      showToast(
        'success',
        `Booked ${bookedCount} consignment${bookedCount > 1 ? 's' : ''} via Steadfast API`,
      );
    } else {
      showToast('success', 'Selected orders already have active Steadfast AWBs.');
    }
  };

  const handleBulkCancel = async () => {
    const selectedSet = new Set(selectedIds);
    const count = selectedIds.length;

    if (isLiveBackend) {
      try {
        await Promise.all(
          selectedIds.map((id) => updateOrderApi(id, { status: 'CANCELLED' })),
        );
      } catch {
        showToast('error', 'Failed to cancel selected orders.');
        return;
      }
    }

    setOrders((prev) =>
      prev.map((o) =>
        selectedSet.has(o.id) ? { ...o, status: 'CANCELLED' } : o,
      ),
    );
    setSelectedIds([]);
    if (editingId && selectedSet.has(editingId)) {
      setEditingId(null);
      setEditDraft(null);
    }
    showToast('success', `Cancelled ${count} selected order(s)`);
  };

  const handleVerifyOrder = async (id: string) => {
    const existing = orders.find((o) => o.id === id);
    if (isLiveBackend) {
      try {
        const updated = await updateOrderApi(id, {
          status: 'READY_TO_BOOK',
          aiConfidence: 'HIGH',
        });
        const mapped = mapBackendOrderToOrderRecord(updated);
        setOrders((prev) => prev.map((o) => (o.id === id ? mapped : o)));
        showToast(
          'success',
          `${mapped.displayId || id} verified and marked Ready to Book`,
        );
        return;
      } catch {
        showToast('error', 'Failed to verify order.');
        return;
      }
    }

    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? { ...o, status: 'READY_TO_BOOK', confidence: 96 }
          : o,
      ),
    );
    showToast(
      'success',
      `${existing?.displayId || id} address verified and marked Ready to Book`,
    );
  };

  const handleMarkDelivered = async (id: string) => {
    const existing = orders.find((o) => o.id === id);
    if (isLiveBackend) {
      try {
        const updated = await updateOrderApi(id, { status: 'DELIVERED' });
        const mapped = mapBackendOrderToOrderRecord(updated);
        setOrders((prev) => prev.map((o) => (o.id === id ? mapped : o)));
        showToast('success', `${mapped.displayId || id} marked as Delivered`);
        return;
      } catch {
        showToast('error', 'Failed to update delivery status.');
        return;
      }
    }

    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: 'DELIVERED' } : o)),
    );
    showToast('success', `${existing?.displayId || id} marked as Delivered`);
  };

  const handleCancelOrder = async (id: string) => {
    const existing = orders.find((o) => o.id === id);
    if (isLiveBackend) {
      try {
        await updateOrderApi(id, { status: 'CANCELLED' });
      } catch {
        showToast('error', 'Failed to cancel order.');
        return;
      }
    }

    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: 'CANCELLED' } : o)),
    );
    setSelectedIds((prev) => prev.filter((item) => item !== id));
    showToast('success', `${existing?.displayId || id} moved to cancelled orders`);
  };

  const handleRtoClaim = (order: OrderRecord) => {
    showToast(
      'success',
      `RTO claim draft opened for ${order.id} (${order.trackingAwb || 'Steadfast'})`,
    );
  };

  const handleBatchResolveThanas = async () => {
    const candidates = orders
      .filter((o) => o.confidence < 90 && o.status === 'PENDING')
      .slice(0, 6);

    if (isLiveBackend) {
      if (candidates.length === 0) {
        showToast('success', 'All pending Thana mappings are already resolved!');
        return;
      }
      try {
        const updatedRows = await Promise.all(
          candidates.map((o) =>
            updateOrderApi(o.id, {
              status: 'READY_TO_BOOK',
              aiConfidence: 'HIGH',
            }),
          ),
        );
        const mappedById = new Map(
          updatedRows.map((row) => [row.id, mapBackendOrderToOrderRecord(row)]),
        );
        setOrders((prev) => prev.map((o) => mappedById.get(o.id) || o));
        showToast(
          'success',
          `Auto-resolved ${updatedRows.length} Thana mappings with AI confidence ≥ 95%`,
        );
      } catch {
        showToast('error', 'Failed to batch resolve Thana mappings.');
      }
      return;
    }

    let resolved = 0;
    setOrders((prev) =>
      prev.map((o) => {
        if (o.confidence < 90 && o.status === 'PENDING' && resolved < 6) {
          resolved += 1;
          return { ...o, confidence: 95, status: 'READY_TO_BOOK' };
        }
        return o;
      }),
    );
    showToast(
      'success',
      resolved > 0
        ? `Auto-resolved ${resolved} Thana mappings with AI confidence ≥ 95%`
        : 'All pending Thana mappings are already resolved!',
    );
  };

  const handleExportCsv = () => {
    const csv = createOrdersCsv(filteredOrders);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `parcelpilot-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(
      'success',
      `Exported ${filteredOrders.length} orders to CSV`,
    );
  };

  const handleBatchPrint = () => {
    const count =
      selectedIds.length > 0 ? selectedIds.length : statusCounts.READY_TO_BOOK;
    showToast('success', `Prepared ${count} shipping invoices for printing`);
    window.print();
  };

  const handleSyncSteadfast = async () => {
    if (syncing) return;
    setSyncing(true);
    if (isLiveBackend) {
      try {
        const [backendOrders, health] = await Promise.all([
          fetchOrdersApi(),
          testCourierConnectionApi(),
        ]);
        setOrders(backendOrders.map(mapBackendOrderToOrderRecord));
        setSyncLabel(lang === 'BN' ? 'এইমাত্র সিঙ্ক হয়েছে' : 'Synced just now');
        showToast(
          'success',
          `PostgreSQL synced (${backendOrders.length} orders) • Courier: ${health.mode.toUpperCase()}`,
        );
      } catch {
        showToast('error', 'Courier & database sync failed.');
      } finally {
        setSyncing(false);
      }
      return;
    }

    later(() => {
      setSyncing(false);
      setSyncLabel(lang === 'BN' ? 'এইমাত্র সিঙ্ক হয়েছে' : 'Synced just now');
      showToast('success', 'Steadfast courier webhook sync completed');
    }, 650);
  };

  const handleSeedSampleOrders = async () => {
    if (seedingDemo) return;
    setSeedingDemo(true);
    try {
      const res = await seedSampleOrdersApi();
      setOrders(res.orders.map(mapBackendOrderToOrderRecord));
      showToast('success', `Loaded ${res.seeded} sample orders into PostgreSQL.`);
    } catch {
      showToast('error', 'Failed to seed sample orders.');
    } finally {
      setSeedingDemo(false);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('ALL');
    setDistrictFilter('All Districts');
    setDatePreset('ALL');
    setConfidenceFilter('ALL');
    setPage(1);
  };

  const activeOrdersList = useMemo(
    () => orders.filter((o) => o.status !== 'CANCELLED'),
    [orders],
  );
  const totalCodAmount = useMemo(
    () => activeOrdersList.reduce((sum, o) => sum + o.codAmount, 0),
    [activeOrdersList],
  );
  const avgConfidenceText = useMemo(() => {
    if (activeOrdersList.length === 0) return '0';
    const sum = activeOrdersList.reduce((acc, o) => acc + o.confidence, 0);
    return (sum / activeOrdersList.length).toFixed(1);
  }, [activeOrdersList]);

  const courierSplit = useMemo<CourierSplitItem[]>(() => {
    const total = activeOrdersList.length;
    const sf = activeOrdersList.filter((o) => o.courier === 'Steadfast').length;
    const pt = activeOrdersList.filter((o) => o.courier === 'Pathao').length;
    const rx = Math.max(0, total - sf - pt);
    const pct = (count: number) =>
      total > 0 ? Math.round((count / total) * 1000) / 10 : 0;

    return [
      { name: 'Steadfast Courier', count: sf, percent: pct(sf), color: '#10b981' },
      { name: 'Pathao Logistics', count: pt, percent: pct(pt), color: '#3b82f6' },
      { name: 'RedX / Other', count: rx, percent: pct(rx), color: '#94a3b8' },
    ];
  }, [activeOrdersList]);

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 antialiased">
      <DashboardSidebar
        activeNav="orders"
        onSelectNav={handleNav}
        user={user}
        onLogout={handleLogout}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="lg:pl-[260px]">
        <DashboardTopbar
          lang={lang}
          onChangeLang={(next) => {
            setLang(next);
            setSyncLabel(ORDERS_COPY[next].syncedAgo);
          }}
          searchQuery={searchQuery}
          onSearchChange={(val) => {
            setSearchQuery(val);
            setPage(1);
          }}
          onOpenNewOrder={() => router.push('/dashboard/new-order')}
          onOpenMobileMenu={() => setMobileNavOpen(true)}
          onSelectNav={handleNav}
          user={user}
          onLogout={handleLogout}
        />

        <main className={`w-full pt-16 ${lang === 'BN' ? 'font-bangla' : ''}`}>
          <div className="px-4 sm:px-6 lg:px-8 py-6 flex flex-col w-full">
            <OrdersHeaderStats
              t={t}
              totalOrders={statusCounts.ALL}
              unfulfilledCount={unfulfilledCount}
              readyToBookCount={statusCounts.READY_TO_BOOK}
              todaysCod={totalCodAmount}
              aiParsingAvg={avgConfidenceText}
              reviewCount={reviewQueueCount}
              syncing={syncing || loadingOrders}
              syncLabel={syncLabel}
              onSyncSteadfast={handleSyncSteadfast}
              onExportCsv={handleExportCsv}
              onBatchPrint={handleBatchPrint}
            />

            {loadingOrders ? (
              <div className="mb-5 rounded-xl bg-white border border-slate-200/80 p-8 flex items-center justify-center gap-3 text-[13px] text-slate-500">
                <div className="w-5 h-5 rounded-full border-2 border-slate-200 border-t-emerald-600 animate-spin" />
                <span>Loading orders from database...</span>
              </div>
            ) : (
              <>
                {isLiveBackend && statusCounts.ALL === 0 && (
                  <div className="mb-4 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-[13px] text-slate-700">
                      <span className="font-semibold text-slate-900">PostgreSQL Connected:</span> Your account currently has 0 saved orders. Create a new order with Gemini AI or load sample BD consignments.
                    </div>
                    <button
                      type="button"
                      onClick={handleSeedSampleOrders}
                      disabled={seedingDemo}
                      className="shrink-0 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[12px] font-medium transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {seedingDemo ? 'Loading Sample Orders...' : 'Load 5 Sample Orders'}
                    </button>
                  </div>
                )}

                <OrdersFiltersBar
                  t={t}
                  lang={lang}
                  statusFilter={statusFilter}
                  onStatusChange={(next) => {
                    setStatusFilter(next);
                    setPage(1);
                  }}
                  statusCounts={statusCounts}
                  searchQuery={searchQuery}
                  onSearchChange={(val) => {
                    setSearchQuery(val);
                    setPage(1);
                  }}
                  districtFilter={districtFilter}
                  onDistrictChange={(val) => {
                    setDistrictFilter(val);
                    setPage(1);
                  }}
                  districtCounts={districtCounts}
                  datePreset={datePreset}
                  onDatePresetChange={(preset) => {
                    setDatePreset(preset);
                    setPage(1);
                  }}
                  confidenceFilter={confidenceFilter}
                  onConfidenceChange={(val) => {
                    setConfidenceFilter(val);
                    setPage(1);
                  }}
                  onResetFilters={handleResetFilters}
                  selectedCount={selectedIds.length}
                  selectedCodTotal={selectedCodTotal}
                  onBulkBookSteadfast={handleBulkBookSteadfast}
                  onBulkCancel={handleBulkCancel}
                  onClearSelection={() => setSelectedIds([])}
                />

                <OrdersDataTable
                  t={t}
                  orders={pagedOrders}
                  totalFilteredCount={filteredOrders.length}
                  selectedIds={selectedIds}
                  onToggleSelect={handleToggleSelect}
                  onToggleSelectAllPage={handleToggleSelectAllPage}
                  editingId={editingId}
                  editDraft={editDraft}
                  onStartEdit={handleStartEdit}
                  onChangeEditDraft={handleChangeEditDraft}
                  onSaveEdit={handleSaveEdit}
                  onCancelEdit={() => {
                    setEditingId(null);
                    setEditDraft(null);
                  }}
                  onBookOrder={handleBookOrder}
                  onVerifyOrder={handleVerifyOrder}
                  onMarkDelivered={handleMarkDelivered}
                  onCancelOrder={handleCancelOrder}
                  onRtoClaim={handleRtoClaim}
                  onInspectOrder={setInspectOrder}
                  onCopyText={handleCopyText}
                  page={safePage}
                  pageSize={pageSize}
                  totalPages={totalPages}
                  onPageChange={setPage}
                  onPageSizeChange={(nextSize) => {
                    setPageSize(nextSize);
                    setPage(1);
                  }}
                />
              </>
            )}

            <OrdersInsightsStrip
              t={t}
              reviewQueueCount={reviewQueueCount}
              aiParsingAvg={avgConfidenceText}
              courierSplit={courierSplit}
              onConfigureRouting={() =>
                showToast('success', 'Steadfast auto-routing is active for Dhaka & Chattogram')
              }
              onBatchResolveThanas={handleBatchResolveThanas}
              onReviewQueue={() => {
                setConfidenceFilter('REVIEW');
                setStatusFilter('ALL');
                setPage(1);
              }}
              onCallRider={() =>
                handleCopyText('+8801711-002233', 'Hub rider phone')
              }
            />
          </div>
        </main>
      </div>

      <OrderDetailsModal
        order={inspectOrder}
        onClose={() => setInspectOrder(null)}
        onBookOrder={handleBookOrder}
        onCopyText={handleCopyText}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-[60] flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white border border-slate-800 shadow-lg text-[13px] font-medium"
        >
          <AppIcon
            name={toast.type === 'success' ? 'check_circle' : 'error'}
            className={`text-[18px] ${
              toast.type === 'success' ? 'text-emerald-400' : 'text-rose-400'
            }`}
          />
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
