// Mock dataset and formatting helpers for the Orders Management page.
// Will be replaced with live backend endpoints once the orders API is connected.

export type OrderRowStatus =
  | 'PENDING'
  | 'READY_TO_BOOK'
  | 'BOOKED'
  | 'DELIVERED'
  | 'RETURNED'
  | 'CANCELLED';

export type OrderStatusFilter =
  | 'ALL'
  | 'PENDING'
  | 'READY_TO_BOOK'
  | 'BOOKED'
  | 'DELIVERED'
  | 'RETURNED';

export type ConfidenceFilter = 'ALL' | 'HIGH' | 'REVIEW' | 'LOW';
export type DateRangePreset = 'OCT_19_25' | 'TODAY' | 'LAST_30' | 'ALL';

export interface OrderRecord {
  id: string;
  displayId?: string;
  customerName: string;
  phone: string;
  address: string;
  thana: string;
  district: string;
  codAmount: number;
  confidence: number;
  status: OrderRowStatus;
  trackingAwb: string | null;
  courier: 'Steadfast' | 'Pathao' | 'RedX';
  dateLabel: string;
  dayOffset: number; // 0 = Oct 25 (Today), 1 = Oct 24, ..., 6 = Oct 19
  productSummary: string;
  rawMessage?: string;
}

export interface CourierSplitItem {
  name: string;
  count: number;
  percent: number;
  color: string;
}

export const DISTRICT_FILTERS = [
  'All Districts',
  'Dhaka',
  'Chattogram',
  'Sylhet',
  'Rajshahi',
  'Khulna',
] as const;

export const DATE_RANGE_OPTIONS: { key: DateRangePreset; label: string; labelBn: string }[] = [
  { key: 'OCT_19_25', label: 'Oct 19 - Oct 25', labelBn: '১৯ - ২৫ অক্টোবর' },
  { key: 'TODAY', label: 'Today (Oct 25)', labelBn: 'আজ (২৫ অক্টোবর)' },
  { key: 'LAST_30', label: 'Last 30 Days', labelBn: 'গত ৩০ দিন' },
  { key: 'ALL', label: 'All Dates', labelBn: 'সব তারিখ' },
];

export const COURIER_SPLIT_MOCK: CourierSplitItem[] = [
  { name: 'Steadfast Courier', count: 116, percent: 78.4, color: '#00d166' },
  { name: 'Pathao Logistics', count: 21, percent: 14.2, color: '#0070ea' },
  { name: 'RedX / Other', count: 11, percent: 7.4, color: '#ba1a1a' },
];

export const ORDERS_COPY = {
  EN: {
    pageTitle: 'Orders Management',
    totalOrdersSuffix: 'Total Orders',
    subtitle:
      'Real-time dispatch synchronization, Steadfast API bridge, and automated AI address verification.',
    exportCsv: 'Export CSV',
    batchPrint: 'Batch Print Invoices',
    newOrder: 'New Order',
    unfulfilled: 'Unfulfilled',
    readyToBookNote: 'ready to book',
    todaysCod: "Today's COD",
    aiParsing: 'AI Parsing',
    reviewsSuffix: 'reviews',
    steadfastSync: 'Steadfast Sync',
    operational: 'Operational',
    syncedAgo: 'Synced 42s ago',
    searchPlaceholder: 'Search Order ID, customer, phone, code...',
    confidenceAll: 'Confidence: All',
    confidenceHigh: 'High (≥ 90%)',
    confidenceReview: 'Review Needed',
    confidenceLow: 'Low (< 70%)',
    resetFilters: 'Reset Filters',
    selected: 'selected',
    bookSteadfast: 'Book Steadfast',
    cancelSelected: 'Cancel',
    tabs: {
      ALL: 'All Orders',
      PENDING: 'Pending',
      READY_TO_BOOK: 'Ready to Book',
      BOOKED: 'Booked',
      DELIVERED: 'Delivered',
      RETURNED: 'Returned',
    },
    table: {
      orderId: 'Order ID',
      customerPhone: 'Customer & Phone',
      addressThana: 'Address & Thana',
      codAmount: 'COD Amount',
      confidence: 'Confidence',
      status: 'Status',
      trackingAwb: 'Tracking AWB',
      date: 'Date',
      actions: 'Actions',
      unassigned: 'Unassigned',
      recalculating: 'Recalculating...',
      editing: 'Editing',
      book: 'Book',
      verify: 'Verify',
      rtoClaim: 'RTO Claim',
      showing: 'Showing',
      to: 'to',
      of: 'of',
      orders: 'orders',
      perPage: 'Per page:',
      emptyTitle: 'No matching orders found',
      emptyDesc: 'Try adjusting your search query, district, or status filter.',
    },
    insights: {
      courierSplit: 'Courier Split',
      autoRoutingOn: 'Auto-routing on',
      configure: 'Configure',
      aiQueue: 'AI Parsing Queue',
      avgSuffix: 'Avg',
      aiQueueDesc: 'orders need Thana confirmation from unstructured customer notes.',
      batchResolve: 'Batch resolve 6 Thanas',
      apply: 'Apply',
      mappedAreas: 'Mirpur & Banani mapped',
      reviewAll: 'Review All',
      fulfillmentHub: 'Fulfillment Hub',
      bulkManifest: 'Bulk Manifest #819',
      parcelsCount: '14 Parcels',
      pickupSlot: 'Pickup (4:30 PM)',
      onTime: 'On Time',
      riderLabel: 'Rider: Shakil (+88017...)',
      callRider: 'Call Rider',
    },
  },
  BN: {
    pageTitle: 'অর্ডার ম্যানেজমেন্ট',
    totalOrdersSuffix: 'মোট অর্ডার',
    subtitle:
      'রিয়েল-টাইম ডিসপ্যাচ সিঙ্ক, স্টেডফাস্ট API ব্রিজ এবং অটোমেটেড AI ঠিকানা যাচাইকরণ।',
    exportCsv: 'CSV এক্সপোর্ট',
    batchPrint: 'ব্যাচ ইনভয়েস প্রিন্ট',
    newOrder: 'নতুন অর্ডার',
    unfulfilled: 'অপ্রেরিত',
    readyToBookNote: 'বুকিংয়ের জন্য প্রস্তুত',
    todaysCod: 'আজকের COD',
    aiParsing: 'AI পার্সিং',
    reviewsSuffix: 'রিভিউ বাকি',
    steadfastSync: 'স্টেডফাস্ট সিঙ্ক',
    operational: 'সচল',
    syncedAgo: '৪২ সেকেন্ড আগে সিঙ্ক',
    searchPlaceholder: 'অর্ডার আইডি, ক্রেতা, ফোন বা কোড খুঁজুন...',
    confidenceAll: 'নির্ভুলতা: সব',
    confidenceHigh: 'উচ্চ (≥ ৯০%)',
    confidenceReview: 'রিভিউ প্রয়োজন',
    confidenceLow: 'কম (< ৭০%)',
    resetFilters: 'ফিল্টার রিসেট',
    selected: 'টি নির্বাচিত',
    bookSteadfast: 'স্টেডফাস্ট বুক করুন',
    cancelSelected: 'বাতিল করুন',
    tabs: {
      ALL: 'সব অর্ডার',
      PENDING: 'পেন্ডিং',
      READY_TO_BOOK: 'বুকিং প্রস্তুত',
      BOOKED: 'বুকড',
      DELIVERED: 'ডেলিভার্ড',
      RETURNED: 'রিটার্নড',
    },
    table: {
      orderId: 'অর্ডার আইডি',
      customerPhone: 'ক্রেতা ও ফোন',
      addressThana: 'ঠিকানা ও থানা',
      codAmount: 'COD পরিমাণ',
      confidence: 'নির্ভুলতা',
      status: 'স্ট্যাটাস',
      trackingAwb: 'ট্র্যাকিং AWB',
      date: 'তারিখ',
      actions: 'অ্যাকশন',
      unassigned: 'অনির্ধারিত',
      recalculating: 'হিসাব হচ্ছে...',
      editing: 'এডিট হচ্ছে',
      book: 'বুক',
      verify: 'যাচাই',
      rtoClaim: 'RTO ক্লেইম',
      showing: 'দেখানো হচ্ছে',
      to: 'থেকে',
      of: 'মোট',
      orders: 'টি অর্ডার',
      perPage: 'প্রতি পেজে:',
      emptyTitle: 'কোনো অর্ডার পাওয়া যায়নি',
      emptyDesc: 'সার্চ টেক্সট বা ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।',
    },
    insights: {
      courierSplit: 'কুরিয়ার বিভাজন',
      autoRoutingOn: 'অটো-রাউটিং চালু',
      configure: 'সেটআপ',
      aiQueue: 'AI পার্সিং কিউ',
      avgSuffix: 'গড়',
      aiQueueDesc: 'টি অর্ডারের ক্রেতার নোট থেকে থানা নিশ্চিত করা প্রয়োজন।',
      batchResolve: '৬টি থানা একসাথে ঠিক করুন',
      apply: 'প্রয়োগ করুন',
      mappedAreas: 'মিরপুর ও বনানী ম্যাপ করা হয়েছে',
      reviewAll: 'সবগুলো দেখুন',
      fulfillmentHub: 'ফুলফিলমেন্ট হাব',
      bulkManifest: 'বাল্ক ম্যানিফেস্ট #819',
      parcelsCount: '১৪ টি পার্সেল',
      pickupSlot: 'পিকআপ (বিকাল ৪:৩০)',
      onTime: 'সময়মতো',
      riderLabel: 'রাইডার: শাকিল (+88017...)',
      callRider: 'রাইডারকে কল',
    },
  },
} as const;

export type OrdersCopy = (typeof ORDERS_COPY)[keyof typeof ORDERS_COPY];

/** Formats an amount using Bangladeshi lakh/crore comma grouping. */
export function formatBdtAmount(amount: number, withDecimals = false): string {
  const safe = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  }).format(safe);
}

const FEATURED_ORDERS: OrderRecord[] = [
  {
    id: '#PP-8492',
    customerName: 'Mst. Nusrat Jahan',
    phone: '01788-991234',
    address: 'Flat B-2, Rahim Bldg, Mirpur 10',
    thana: 'Mirpur',
    district: 'Dhaka',
    codAmount: 1250,
    confidence: 98,
    status: 'READY_TO_BOOK',
    trackingAwb: null,
    courier: 'Steadfast',
    dateLabel: '25 Oct, 2:45 PM',
    dayOffset: 0,
    productSummary: '2x Embroidered Lawn Three-Piece',
    rawMessage: 'Flat B-2, Rahim Bldg, Mirpur 10, Dhaka-1216. Name Mst. Nusrat Jahan, 01788991234, COD 1250.',
  },
  {
    id: '#PP-8491',
    customerName: 'Tanvir Ahmed (Chittagong)',
    phone: '01812-445566',
    address: 'House 42, Road 7, O.R Nizam Road',
    thana: 'Panchlaish',
    district: 'Chattogram',
    codAmount: 1850,
    confidence: 95,
    status: 'READY_TO_BOOK',
    trackingAwb: null,
    courier: 'Steadfast',
    dateLabel: '25 Oct, 2:10 PM',
    dayOffset: 0,
    productSummary: '1x Cotton Panjabi (Olive, L)',
    rawMessage: 'House 42, Road 7, O.R Nizam Road, Panchlaish, Chattogram. Tanvir Ahmed 01812445566. Bill 1850 tk.',
  },
  {
    id: '#PP-8490',
    customerName: 'আরিফুল ইসলাম সৌরভ',
    phone: '01911-332211',
    address: 'Shahjalal Upashahar, Block D',
    thana: 'Sylhet Sadar',
    district: 'Sylhet',
    codAmount: 1020,
    confidence: 94,
    status: 'BOOKED',
    trackingAwb: 'SF-90428172',
    courier: 'Steadfast',
    dateLabel: '25 Oct, 1:30 PM',
    dayOffset: 0,
    productSummary: '2x Polo T-Shirt Combo',
    rawMessage: 'শাহজালাল উপশহর ব্লক ডি, সিলেট। আরিফুল ইসলাম সৌরভ, ০১৯১১৩৩২২১১, ১০২০ টাকা।',
  },
  {
    id: '#PP-8489',
    customerName: 'Farhana Chowdhury',
    phone: '01600-112233',
    address: 'Behind Modern Hospital, Kazir Dewri',
    thana: 'Kotwali',
    district: 'Chattogram',
    codAmount: 2400,
    confidence: 82,
    status: 'PENDING',
    trackingAwb: null,
    courier: 'Pathao',
    dateLabel: '25 Oct, 11:20 AM',
    dayOffset: 0,
    productSummary: '1x Silk Sharee + Blouse Piece',
    rawMessage: 'Kazir Dewri modern hospital er pichone pathaben. Farhana Chowdhury, 01600112233, COD 2400.',
  },
  {
    id: '#PP-8488',
    customerName: 'Zubair Al Mamun',
    phone: '01712-887766',
    address: 'Plot 18, Block B, Banani',
    thana: 'Banani',
    district: 'Dhaka',
    codAmount: 3900,
    confidence: 99,
    status: 'DELIVERED',
    trackingAwb: 'SF-90391204',
    courier: 'Steadfast',
    dateLabel: '24 Oct, 5:14 PM',
    dayOffset: 1,
    productSummary: '1x Smart Watch Ultra + Leather Strap',
    rawMessage: 'Plot 18, Block B, Banani, Dhaka. Zubair Al Mamun 01712887766, 3900 taka.',
  },
  {
    id: '#PP-8487',
    customerName: 'Kamrul Hasan',
    phone: '01552-909080',
    address: 'Ghoramara Railgate, Boalia',
    thana: 'Boalia',
    district: 'Rajshahi',
    codAmount: 850,
    confidence: 45,
    status: 'RETURNED',
    trackingAwb: 'SF-90112831',
    courier: 'RedX',
    dateLabel: '24 Oct, 11:00 AM',
    dayOffset: 1,
    productSummary: '1x Leather Cardholder',
    rawMessage: 'Ghoramara railgate rajshahi kamrul 01552909080 tk 850',
  },
];

const SAMPLE_NAMES = [
  'Nadia Sultana',
  'Mehedi Hasan Rony',
  'Tasnim Tabassum',
  'Shakib Al Mahmud',
  'রুবাইয়া আক্তার',
  'Rafiqul Islam',
  'Sadia Afrin Mim',
  'Imran Hossain',
  'মাহমুদুল হাসান',
  'Anika Rahman',
  'Foysal Ahmed',
  'Sumaiya Akhter',
];

const SAMPLE_AREAS: { address: string; thana: string; district: string }[] = [
  { address: 'House 12, Road 4, Dhanmondi 27', thana: 'Dhanmondi', district: 'Dhaka' },
  { address: 'Sector 7, Road 18, House 5, Uttara', thana: 'Uttara West', district: 'Dhaka' },
  { address: 'Block C, Road 9, Bashundhara R/A', thana: 'Vatara', district: 'Dhaka' },
  { address: 'Tajmahal Road, Block C, Mohammadpur', thana: 'Mohammadpur', district: 'Dhaka' },
  { address: 'House 14, Nasirabad Housing Society', thana: 'Panchlaish', district: 'Chattogram' },
  { address: 'Halishahar Block K, Lane 3', thana: 'Halishahar', district: 'Chattogram' },
  { address: 'Zindabazar Point, Amberkhana Road', thana: 'Kotwali', district: 'Sylhet' },
  { address: 'Padma Residential Area, Road 2', thana: 'Shah Makhdum', district: 'Rajshahi' },
  { address: 'Sonadanga R/A, Phase 2, House 9', thana: 'Sonadanga', district: 'Khulna' },
  { address: 'Mirpur 12, Pallabi Eastern Housing', thana: 'Pallabi', district: 'Dhaka' },
];

const SAMPLE_PRODUCTS = [
  '2x Cotton Kurta Set',
  '1x Denim Jacket (Black, M)',
  '1x Skincare Hydration Kit',
  '3x Printed Hijab Bundle',
  '1x Wireless Earbuds Pro',
  '1x Formal Oxford Shoes (42)',
];

// Build remaining orders deterministically so tab counts & pagination match the 148-order roster:
// Pending: 12, Ready to Book: 24, Booked: 42, Delivered: 64 (46 recent + 18 earlier), Returned: 6 -> Total 148.
function buildInitialOrders(): OrderRecord[] {
  const statusPool: OrderRowStatus[] = [
    ...Array<OrderRowStatus>(11).fill('PENDING'),
    ...Array<OrderRowStatus>(22).fill('READY_TO_BOOK'),
    ...Array<OrderRowStatus>(41).fill('BOOKED'),
    ...Array<OrderRowStatus>(63).fill('DELIVERED'),
    ...Array<OrderRowStatus>(5).fill('RETURNED'),
  ];

  const generated: OrderRecord[] = statusPool.map((status, idx) => {
    const orderNum = 8486 - idx;
    const area = SAMPLE_AREAS[idx % SAMPLE_AREAS.length];
    const name = SAMPLE_NAMES[idx % SAMPLE_NAMES.length];
    const prefixes = ['017', '018', '019', '016', '015'];
    const p1 = prefixes[idx % prefixes.length];
    const mid = String(10 + ((idx * 17) % 89)).padStart(2, '0');
    const tail = String(100000 + ((idx * 7919) % 899999)).slice(0, 6);
    const phone = `${p1}${mid}-${tail}`;

    const dayOffset = idx < 18 ? 0 : (idx % 6) + 1;
    const dayNum = 25 - dayOffset;
    const hour = 10 + (idx % 9);
    const minute = String((idx * 13) % 60).padStart(2, '0');
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;

    let confidence = 93 + (idx % 7);
    if (status === 'PENDING') {
      confidence = idx % 3 === 0 ? 64 : 81 + (idx % 8);
    } else if (status === 'RETURNED') {
      confidence = 52 + (idx % 16);
    }

    const trackingAwb =
      status === 'BOOKED' || status === 'DELIVERED' || status === 'RETURNED'
        ? `SF-${90400000 - idx * 317}`
        : null;

    const courier: OrderRecord['courier'] =
      idx % 10 === 0 ? 'RedX' : idx % 7 === 0 ? 'Pathao' : 'Steadfast';

    return {
      id: `#PP-${orderNum}`,
      customerName: name,
      phone,
      address: area.address,
      thana: area.thana,
      district: area.district,
      codAmount: 650 + ((idx * 250) % 3400),
      confidence,
      status,
      trackingAwb,
      courier,
      dateLabel: `${dayNum} Oct, ${displayHour}:${minute} ${ampm}`,
      dayOffset,
      productSummary: SAMPLE_PRODUCTS[idx % SAMPLE_PRODUCTS.length],
    };
  });

  return [...FEATURED_ORDERS, ...generated];
}

export const INITIAL_ORDERS_LIST: OrderRecord[] = buildInitialOrders();

export function createOrdersCsv(orders: OrderRecord[]): string {
  const header = [
    'Order ID',
    'Customer Name',
    'Phone',
    'Address',
    'Thana',
    'District',
    'COD (BDT)',
    'Confidence (%)',
    'Status',
    'Tracking AWB',
    'Courier',
    'Date',
  ];

  const escape = (val: string | number | null) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = orders.map((o) =>
    [
      o.id,
      o.customerName,
      o.phone,
      o.address,
      o.thana,
      o.district,
      o.codAmount,
      o.confidence,
      o.status,
      o.trackingAwb ?? 'Unassigned',
      o.courier,
      o.dateLabel,
    ]
      .map(escape)
      .join(','),
  );

  return [header.join(','), ...rows].join('\n');
}
