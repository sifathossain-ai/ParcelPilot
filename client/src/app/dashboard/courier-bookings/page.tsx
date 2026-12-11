'use client';

import AppIcon from '@/components/ui/AppIcon';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import DashboardTopbar from '@/components/dashboard/DashboardTopbar';
import CourierHeaderStats from '@/components/courier-bookings/CourierHeaderStats';
import CourierFiltersBar from '@/components/courier-bookings/CourierFiltersBar';
import ConsignmentsTable from '@/components/courier-bookings/ConsignmentsTable';
import CourierWebhookDrawer from '@/components/courier-bookings/CourierWebhookDrawer';
import {
  BookConsignmentModal,
  LabelManifestModal,
} from '@/components/courier-bookings/CourierBookingModals';
import { AuthUser, clearAuthSession, getStoredUser } from '@/lib/auth';
import {
  BackendOrderStatus,
  createOrderApi,
  dispatchOrderApi,
  fetchOrdersApi,
  hasRealAuthToken,
  mapBackendOrderToBookingRecord,
  testCourierConnectionApi,
  trackCourierApi,
  updateOrderApi,
} from '@/lib/orders';
import { DashboardNavKey } from '@/data/dashboardMock';
import {
  BASELINE_COUNTS,
  BASELINE_METRICS,
  COURIER_BOOKINGS_COPY,
  ConsignmentRecord,
  ConsignmentStatus,
  CourierPartnerKey,
  DateFilterKey,
  INITIAL_CONSIGNMENTS,
  StatusTabKey,
  exportConsignmentsCsv,
} from '@/data/courierBookingsMock';

const PAGE_SIZE = 6;

const PARTNER_PREFIX: Record<ConsignmentRecord['partner'], string> = {
  Steadfast: 'SF',
  Pathao: 'PT',
  RedX: 'RX',
  Paperfly: 'PF',
};

export default function CourierBookingsPage() {
  const router = useRouter();
  const timers = useRef<number[]>([]);

  const [user, setUser] = useState<AuthUser | null>(null);
  const [lang, setLang] = useState<'EN' | 'BN'>('EN');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [consignments, setConsignments] =
    useState<ConsignmentRecord[]>(INITIAL_CONSIGNMENTS);
  const [isLiveBackend, setIsLiveBackend] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [partnerFilter, setPartnerFilter] =
    useState<CourierPartnerKey>('steadfast');
  const [dateFilter, setDateFilter] = useState<DateFilterKey>('TODAY_PRESET');
  const [statusTab, setStatusTab] = useState<StatusTabKey>('ALL');
  const [page, setPage] = useState(1);

  const [activeTrackingCode, setActiveTrackingCode] = useState(
    INITIAL_CONSIGNMENTS[0].trackingCode,
  );
  const [selectedCodes, setSelectedCodes] = useState<string[]>([
    INITIAL_CONSIGNMENTS[0].trackingCode,
  ]);

  const [syncing, setSyncing] = useState(false);
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [printModal, setPrintModal] = useState<{
    mode: 'stickers' | 'manifest';
    items: ConsignmentRecord[];
  } | null>(null);
  const [toast, setToast] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const t = COURIER_BOOKINGS_COPY[lang];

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

  const hydrateTrackingTimeline = useCallback(async (trackingCode: string) => {
    if (!trackingCode || trackingCode.startsWith('PEND-')) return;
    try {
      const res = await trackCourierApi(trackingCode);
      if (res.timeline?.length) {
        setConsignments((prev) =>
          prev.map((row) =>
            row.trackingCode === trackingCode
              ? {
                  ...row,
                  timeline: res.timeline.map((step, idx) => ({
                    title: step.label,
                    subtitle: step.hub,
                    timestamp: step.timestamp,
                    active: idx === 0 || step.completed,
                  })),
                }
              : row,
          ),
        );
      }
    } catch {
      // Keep default timeline if tracking fetch fails
    }
  }, []);

  const loadBookings = useCallback(async () => {
    if (!hasRealAuthToken()) return;
    setIsLiveBackend(true);
    try {
      const backendOrders = await fetchOrdersApi();
      const mapped = backendOrders
        .filter(
          (o) =>
            o.status !== 'CANCELLED' &&
            (Boolean(o.trackingCode) || o.status !== 'PENDING'),
        )
        .map(mapBackendOrderToBookingRecord);
      setConsignments(mapped);
      setPartnerFilter('all');
      if (mapped.length > 0) {
        setActiveTrackingCode(mapped[0].trackingCode);
        setSelectedCodes([mapped[0].trackingCode]);
        void hydrateTrackingTimeline(mapped[0].trackingCode);
      } else {
        setActiveTrackingCode('');
        setSelectedCodes([]);
      }
    } catch {
      // Keep mock fallback if offline
    }
  }, [hydrateTrackingTimeline]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setUser(getStoredUser());
      void loadBookings();
    }, 0);
    const pending = timers.current;
    return () => {
      window.clearTimeout(timer);
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, [loadBookings]);

  // Track delta from newly booked or status-changed consignments relative to initial list
  const extraAddedCount = consignments.length - INITIAL_CONSIGNMENTS.length;

  const tabCounts = useMemo<Record<StatusTabKey, number>>(() => {
    if (isLiveBackend) {
      return {
        ALL: consignments.length,
        IN_REVIEW: consignments.filter((r) => r.status === 'IN_REVIEW').length,
        IN_TRANSIT_GROUP: consignments.filter(
          (r) => r.status === 'PICKED_UP' || r.status === 'IN_TRANSIT',
        ).length,
        OUT_FOR_DELIVERY: consignments.filter(
          (r) => r.status === 'OUT_FOR_DELIVERY',
        ).length,
        DELIVERED: consignments.filter((r) => r.status === 'DELIVERED').length,
        RETURN_RTO: consignments.filter((r) => r.status === 'RETURN_RTO').length,
      };
    }

    const countDiff = (predicate: (r: ConsignmentRecord) => boolean) =>
      consignments.filter(predicate).length -
      INITIAL_CONSIGNMENTS.filter(predicate).length;

    return {
      ALL: BASELINE_COUNTS.ALL + extraAddedCount,
      IN_REVIEW:
        BASELINE_COUNTS.IN_REVIEW + countDiff((r) => r.status === 'IN_REVIEW'),
      IN_TRANSIT_GROUP:
        BASELINE_COUNTS.IN_TRANSIT_GROUP +
        countDiff(
          (r) => r.status === 'PICKED_UP' || r.status === 'IN_TRANSIT',
        ),
      OUT_FOR_DELIVERY:
        BASELINE_COUNTS.OUT_FOR_DELIVERY +
        countDiff((r) => r.status === 'OUT_FOR_DELIVERY'),
      DELIVERED:
        BASELINE_COUNTS.DELIVERED + countDiff((r) => r.status === 'DELIVERED'),
      RETURN_RTO:
        BASELINE_COUNTS.RETURN_RTO + countDiff((r) => r.status === 'RETURN_RTO'),
    };
  }, [consignments, extraAddedCount, isLiveBackend]);

  const filteredConsignments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return consignments.filter((row) => {
      if (partnerFilter !== 'all' && row.partnerKey !== partnerFilter) {
        return false;
      }

      if (dateFilter === 'TODAY_ONLY' && row.dispatchedRelative !== 'Today') {
        return false;
      }
      if (
        dateFilter === 'YESTERDAY' &&
        row.dispatchedRelative !== 'Yesterday'
      ) {
        return false;
      }

      if (statusTab === 'IN_REVIEW' && row.status !== 'IN_REVIEW') {
        return false;
      }
      if (
        statusTab === 'IN_TRANSIT_GROUP' &&
        row.status !== 'PICKED_UP' &&
        row.status !== 'IN_TRANSIT'
      ) {
        return false;
      }
      if (
        statusTab === 'OUT_FOR_DELIVERY' &&
        row.status !== 'OUT_FOR_DELIVERY'
      ) {
        return false;
      }
      if (statusTab === 'DELIVERED' && row.status !== 'DELIVERED') {
        return false;
      }
      if (statusTab === 'RETURN_RTO' && row.status !== 'RETURN_RTO') {
        return false;
      }

      if (q) {
        const haystack =
          `${row.trackingCode} ${row.orderId} ${row.recipientName} ${row.phone} ${row.destination} ${row.partner}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [consignments, partnerFilter, dateFilter, statusTab, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredConsignments.length / PAGE_SIZE),
  );
  const safePage = Math.min(page, totalPages);
  const pageRows = filteredConsignments.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const isDefaultScope =
    !isLiveBackend &&
    partnerFilter === 'steadfast' &&
    dateFilter === 'TODAY_PRESET' &&
    statusTab === 'ALL' &&
    !searchQuery.trim();

  const totalDisplayCount = isDefaultScope
    ? tabCounts.ALL
    : filteredConsignments.length;
  const displayTotalPages = isDefaultScope ? 39 : totalPages;

  const activeConsignment =
    consignments.find((c) => c.trackingCode === activeTrackingCode) ||
    pageRows[0] ||
    consignments[0];

  const liveDeliveredCodTotal = useMemo(
    () =>
      consignments
        .filter((c) => c.status === 'DELIVERED')
        .reduce((sum, c) => sum + c.codAmount, 0),
    [consignments],
  );

  const handleToggleSelect = (code: string) => {
    setSelectedCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code],
    );
  };

  const handleToggleSelectAllPage = () => {
    const pageCodes = pageRows.map((r) => r.trackingCode);
    const allSelected =
      pageCodes.length > 0 &&
      pageCodes.every((code) => selectedCodes.includes(code));

    if (allSelected) {
      setSelectedCodes((prev) => prev.filter((c) => !pageCodes.includes(c)));
    } else {
      setSelectedCodes((prev) => Array.from(new Set([...prev, ...pageCodes])));
    }
  };

  const handleSyncWebhooks = async () => {
    if (syncing) return;
    setSyncing(true);
    if (isLiveBackend) {
      try {
        const [, health] = await Promise.all([
          loadBookings(),
          testCourierConnectionApi(),
        ]);
        showToast(
          'success',
          `Courier webhooks synced (${health.mode.toUpperCase()} • ${health.latencyMs}ms).`,
        );
      } catch {
        showToast('error', 'Failed to sync courier events.');
      } finally {
        setSyncing(false);
      }
      return;
    }

    later(() => {
      setSyncing(false);
      showToast('success', 'Steadfast & Pathao webhook events synced.');
    }, 700);
  };

  const handleExportCsv = () => {
    const csv = exportConsignmentsCsv(filteredConsignments);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `parcelpilot-consignments-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(
      'success',
      `Exported ${filteredConsignments.length} consignments to CSV.`,
    );
  };

  const handleCopyCode = (code: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => undefined);
    }
    showToast('success', `Tracking code ${code} copied to clipboard.`);
  };

  const handleUpdateStatus = async (code: string, status: ConsignmentStatus) => {
    const targetRow = consignments.find((r) => r.trackingCode === code);
    if (isLiveBackend && targetRow?.backendOrderId) {
      const statusToBackend: Record<ConsignmentStatus, BackendOrderStatus> = {
        IN_REVIEW: 'READY_TO_BOOK',
        PICKED_UP: 'BOOKED',
        IN_TRANSIT: 'IN_TRANSIT',
        OUT_FOR_DELIVERY: 'IN_TRANSIT',
        DELIVERED: 'DELIVERED',
        RETURN_RTO: 'RETURNED',
      };
      try {
        await updateOrderApi(targetRow.backendOrderId, {
          status: statusToBackend[status],
        });
      } catch {
        showToast('error', `Failed to update ${code} in PostgreSQL.`);
        return;
      }
    }

    const labelMap: Record<ConsignmentStatus, string> = {
      IN_REVIEW: 'Address Verification in Review',
      PICKED_UP: 'Picked Up from Hub',
      IN_TRANSIT: 'In Transit',
      OUT_FOR_DELIVERY: 'Out for Delivery',
      DELIVERED: 'Delivered & COD Collected',
      RETURN_RTO: 'Return in Transit (RTO Initiated)',
    };

    setConsignments((prev) =>
      prev.map((row) => {
        if (row.trackingCode !== code) return row;
        return {
          ...row,
          status,
          timeline: [
            {
              title: labelMap[status],
              subtitle: `Updated manually from Courier Bookings console • ${row.hubNode}`,
              timestamp: 'Just now',
              active: true,
            },
            ...row.timeline.map((evt) => ({ ...evt, active: false })),
          ],
        };
      }),
    );
    showToast('success', `${code} marked as ${status.replace(/_/g, ' ')}.`);
  };

  const handleCreateConsignment = async (input: {
    recipientName: string;
    phone: string;
    destination: string;
    partner: ConsignmentRecord['partner'];
    codAmount: number;
  }) => {
    if (isLiveBackend) {
      try {
        const createdOrder = await createOrderApi({
          rawMessage: `${input.recipientName}, ${input.phone}, ${input.destination}, COD ${input.codAmount}`,
          customerName: input.recipientName,
          customerPhone: input.phone.replace(/\D/g, ''),
          fullAddress: input.destination,
          district: input.destination.split(',').pop()?.trim() || 'Dhaka',
          codAmount: input.codAmount,
          aiConfidence: 'HIGH',
        });
        const dispatchedOrder = await dispatchOrderApi(
          createdOrder.id,
          `${input.partner} Courier`,
        );
        const mapped = mapBackendOrderToBookingRecord(dispatchedOrder);
        setConsignments((prev) => [mapped, ...prev]);
        setPartnerFilter('all');
        setStatusTab('ALL');
        setPage(1);
        setActiveTrackingCode(mapped.trackingCode);
        setSelectedCodes((prev) => [mapped.trackingCode, ...prev]);
        void hydrateTrackingTimeline(mapped.trackingCode);
        showToast(
          'success',
          `Booked ${mapped.trackingCode} via ${input.partner} Sandbox API.`,
        );
        return;
      } catch {
        showToast('error', 'Failed to create and dispatch consignment.');
        return;
      }
    }

    const prefix = PARTNER_PREFIX[input.partner];
    const rand = Math.floor(90428200 + Math.random() * 8000);
    const trackingCode = `${prefix}-${rand}`;
    const orderNum = 8493 + extraAddedCount;

    const created: ConsignmentRecord = {
      trackingCode,
      orderId: `#PP-${orderNum}`,
      recipientName: input.recipientName,
      phone: input.phone,
      destination: input.destination,
      fullDestination: input.destination,
      hubNode: `${input.partner} Central Hub`,
      riderId: String(Math.floor(881000 + Math.random() * 9000)),
      riderPhone: '01711-209911',
      partner: input.partner,
      partnerKey: input.partner.toLowerCase() as ConsignmentRecord['partnerKey'],
      mode: 'API',
      codAmount: input.codAmount,
      dispatchedAt: '04 Nov, Just now',
      dispatchedRelative: 'Today',
      status: 'PICKED_UP',
      timeline: [
        {
          title: `Consignment Created via ${input.partner} API`,
          subtitle: 'Invoice attached & pickup slot scheduled',
          timestamp: 'Just now',
          active: true,
        },
      ],
    };

    setConsignments((prev) => [created, ...prev]);
    setPartnerFilter(created.partnerKey);
    setStatusTab('ALL');
    setPage(1);
    setActiveTrackingCode(created.trackingCode);
    setSelectedCodes((prev) => [created.trackingCode, ...prev]);
    showToast('success', `Booked ${created.trackingCode} via ${input.partner} API.`);
  };

  const handleBatchPrint = () => {
    const targets = consignments.filter((c) =>
      selectedCodes.includes(c.trackingCode),
    );
    if (targets.length === 0) {
      showToast('error', 'Select at least one consignment to print stickers.');
      return;
    }
    setPrintModal({ mode: 'stickers', items: targets });
  };

  const handleGenerateManifest = () => {
    const targets =
      selectedCodes.length > 0
        ? consignments.filter((c) => selectedCodes.includes(c.trackingCode))
        : pageRows;
    if (targets.length === 0) {
      showToast('error', 'No consignments available for manifest.');
      return;
    }
    setPrintModal({ mode: 'manifest', items: targets });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setPartnerFilter('all');
    setDateFilter('TODAY_PRESET');
    setStatusTab('ALL');
    setPage(1);
  };

  const handleNav = (nav: DashboardNavKey) => {
    if (nav === 'courier-bookings') return;
    if (nav === 'new-order') {
      router.push('/dashboard/new-order');
      return;
    }
    if (nav === 'orders') {
      router.push('/dashboard/orders');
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

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 antialiased">
      <DashboardSidebar
        activeNav="courier-bookings"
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

        <main className={`w-full pt-14 ${lang === 'BN' ? 'font-bangla' : ''}`}>
          <div className="px-4 sm:px-6 lg:px-8 py-6 flex flex-col w-full">
            <CourierHeaderStats
              t={t}
              bookedTodayCount={
                isLiveBackend
                  ? consignments.length
                  : BASELINE_METRICS.bookedToday + extraAddedCount
              }
              inTransitCount={tabCounts.IN_TRANSIT_GROUP}
              deliveredCount={tabCounts.DELIVERED}
              deliveredCodTotal={
                isLiveBackend
                  ? liveDeliveredCodTotal
                  : BASELINE_METRICS.deliveredCodTotal
              }
              rtoCount={tabCounts.RETURN_RTO}
              onGenerateManifest={handleGenerateManifest}
              onOpenBookModal={() => setBookModalOpen(true)}
            />

            <div className="flex flex-col xl:flex-row gap-6 items-start">
              {/* Left / Center Table Column */}
              <div className="flex-1 w-full min-w-0 flex flex-col gap-4">
                <CourierFiltersBar
                  t={t}
                  searchQuery={searchQuery}
                  onSearchChange={(val) => {
                    setSearchQuery(val);
                    setPage(1);
                  }}
                  partnerFilter={partnerFilter}
                  onPartnerChange={(val) => {
                    setPartnerFilter(val);
                    setPage(1);
                  }}
                  dateFilter={dateFilter}
                  onDateChange={(val) => {
                    setDateFilter(val);
                    setPage(1);
                  }}
                  statusTab={statusTab}
                  onStatusTabChange={(val) => {
                    setStatusTab(val);
                    setPage(1);
                  }}
                  tabCounts={tabCounts}
                  onExportCsv={handleExportCsv}
                />

                <ConsignmentsTable
                  t={t}
                  rows={pageRows}
                  totalDisplayCount={totalDisplayCount}
                  page={safePage}
                  pageSize={PAGE_SIZE}
                  totalPages={totalPages}
                  displayTotalPages={displayTotalPages}
                  onPageChange={setPage}
                  activeTrackingCode={activeConsignment?.trackingCode ?? ''}
                  onSelectActive={(row) => {
                    setActiveTrackingCode(row.trackingCode);
                    if (isLiveBackend) {
                      void hydrateTrackingTimeline(row.trackingCode);
                    }
                  }}
                  selectedCodes={selectedCodes}
                  onToggleSelect={handleToggleSelect}
                  onToggleSelectAllPage={handleToggleSelectAllPage}
                  onPrintSingle={(row) =>
                    setPrintModal({ mode: 'stickers', items: [row] })
                  }
                  onBatchPrint={handleBatchPrint}
                  onSyncWebhooks={handleSyncWebhooks}
                  syncing={syncing}
                  onCopyCode={handleCopyCode}
                  onUpdateStatus={handleUpdateStatus}
                  onResetFilters={handleResetFilters}
                />
              </div>

              {/* Right Live Webhook Log & SLA Drawer */}
              {activeConsignment ? (
                <CourierWebhookDrawer
                  t={t}
                  consignment={activeConsignment}
                  onPrintLabel={(row) =>
                    setPrintModal({ mode: 'stickers', items: [row] })
                  }
                  onNotifySms={(row) =>
                    showToast(
                      'success',
                      `Tracking SMS sent to ${row.recipientName} (${row.phone}).`,
                    )
                  }
                  onCallRider={(row) =>
                    showToast(
                      'success',
                      `Rider contact ${row.riderPhone} ready for ${row.trackingCode}.`,
                    )
                  }
                />
              ) : null}
            </div>
          </div>
        </main>
      </div>

      <BookConsignmentModal
        open={bookModalOpen}
        onClose={() => setBookModalOpen(false)}
        onCreate={handleCreateConsignment}
      />

      <LabelManifestModal
        mode={printModal?.mode ?? null}
        items={printModal?.items ?? []}
        onClose={() => setPrintModal(null)}
        onPrintDone={() => {
          setPrintModal(null);
          showToast('success', 'Print job sent to thermal label spooler.');
        }}
      />

      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-[60] flex items-center gap-2 px-4 py-2.5 rounded-xl shadow-lg text-[13px] font-medium ${
            toast.type === 'success'
              ? 'bg-slate-900 text-white'
              : 'bg-rose-600 text-white'
          }`}
        >
          <AppIcon name={toast.type === 'success' ? 'check_circle' : 'error'} className="text-[16px]" />
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
