export type OrderStatus = 'READY_TO_BOOK' | 'BOOKED' | 'IN_TRANSIT' | 'DELIVERED' | 'RETURNED';

export type DashboardNavKey =
  | 'dashboard'
  | 'new-order'
  | 'orders'
  | 'courier-bookings'
  | 'settings';

export type TrendRange = 'Daily' | 'Weekly' | 'Monthly';

export interface ConsignmentOrder {
  id: string;
  displayId?: string;
  customerName: string;
  phone: string;
  deliveryLocation: string;
  codAmount: number;
  aiConfidence: number;
  status: OrderStatus;
  steadfastId: string | null;
  productNote?: string;
  createdAtLabel?: string;
}

export interface AttentionItem {
  id: string;
  customerName: string;
  phone: string;
  issueType: 'Ambiguous Thana' | 'Invalid Phone';
  detail: string;
  severity: 'warning' | 'error';
  actionLabel: 'Fix Address' | 'Edit Phone';
}

export interface TrendPoint {
  label: string;
  dateLabel: string;
  delivered: number;
  bookings: number;
  codTotal: number;
  onTimeRate: string;
  x: number;
  y: number;
  refY: number;
}

export const INITIAL_ORDERS: ConsignmentOrder[] = [
  {
    id: '#PP-8492',
    customerName: 'Tanvir Rahman',
    phone: '01712-445566',
    deliveryLocation: 'Mirpur 10, Dhaka North',
    codAmount: 1450,
    aiConfidence: 99,
    status: 'READY_TO_BOOK',
    steadfastId: null,
    productNote: '2x Polo T-Shirt (Navy, L)',
    createdAtLabel: '2 mins ago',
  },
  {
    id: '#PP-8491',
    customerName: 'Sadia Afrin',
    phone: '01833-221144',
    deliveryLocation: 'Dhanmondi 27, Dhaka South',
    codAmount: 2200,
    aiConfidence: 98,
    status: 'BOOKED',
    steadfastId: 'SF-90428172',
    productNote: '1x Linen Three-Piece',
    createdAtLabel: '18 mins ago',
  },
  {
    id: '#PP-8490',
    customerName: 'Mehedi Hasan',
    phone: '01955-667788',
    deliveryLocation: 'Agrabad, Chattogram',
    codAmount: 3800,
    aiConfidence: 97,
    status: 'IN_TRANSIT',
    steadfastId: 'SF-88391024',
    productNote: '1x Smart Watch Ultra + Strap',
    createdAtLabel: '1 hr ago',
  },
  {
    id: '#PP-8489',
    customerName: 'Afsana Mimi',
    phone: '01700-998877',
    deliveryLocation: 'Zindabazar, Sylhet',
    codAmount: 950,
    aiConfidence: 84,
    status: 'READY_TO_BOOK',
    steadfastId: 'SF-77491023',
    productNote: '1x Ceramic Skincare Serum',
    createdAtLabel: '2 hrs ago',
  },
  {
    id: '#PP-8488',
    customerName: 'Zahid Iqbal',
    phone: '01521-332211',
    deliveryLocation: 'Rajshahi Sadar',
    codAmount: 1650,
    aiConfidence: 99,
    status: 'DELIVERED',
    steadfastId: 'SF-66291048',
    productNote: '1x Leather Wallet Gift Box',
    createdAtLabel: 'Yesterday',
  },
];

export const INITIAL_ATTENTION_ITEMS: AttentionItem[] = [
  {
    id: 'att-1',
    customerName: 'Farhan Ahmed',
    phone: '01911-334455',
    issueType: 'Ambiguous Thana',
    detail: 'Uttara Sector 7, Dhaka',
    severity: 'warning',
    actionLabel: 'Fix Address',
  },
  {
    id: 'att-2',
    customerName: 'Kamrul Hasan',
    phone: '01600-11223',
    issueType: 'Invalid Phone',
    detail: 'Missing 1 digit (+880)',
    severity: 'error',
    actionLabel: 'Edit Phone',
  },
];

export const TREND_DATA: Record<
  TrendRange,
  {
    subtitle: string;
    xAxis: string[];
    turnaround: string;
    points: TrendPoint[];
    activeDefaultIndex: number;
  }
> = {
  Daily: {
    subtitle: 'Performance overview for the last 30 operating days',
    xAxis: ['Oct 01', 'Oct 07', 'Oct 14', 'Oct 21', 'Oct 25 (Today)'],
    turnaround: 'Average turnaround: 22.4 hrs',
    activeDefaultIndex: 4,
    points: [
      { label: 'Oct 01', dateLabel: 'Oct 01, 2025', delivered: 12, bookings: 18, codTotal: 15400, onTimeRate: '95%', x: 0, y: 180, refY: 160 },
      { label: 'Oct 07', dateLabel: 'Oct 07, 2025', delivered: 19, bookings: 24, codTotal: 22900, onTimeRate: '96%', x: 140, y: 145, refY: 120 },
      { label: 'Oct 14', dateLabel: 'Oct 14, 2025', delivered: 24, bookings: 29, codTotal: 29400, onTimeRate: '97%', x: 280, y: 130, refY: 110 },
      { label: 'Oct 21', dateLabel: 'Oct 21, 2025', delivered: 31, bookings: 36, codTotal: 38500, onTimeRate: '98%', x: 420, y: 100, refY: 80 },
      { label: 'Oct 24', dateLabel: 'Oct 24, 2025', delivered: 38, bookings: 44, codTotal: 46200, onTimeRate: '100%', x: 520, y: 70, refY: 50 },
      { label: 'Oct 25', dateLabel: 'Oct 25, 2025', delivered: 42, bookings: 49, codTotal: 51800, onTimeRate: '99%', x: 630, y: 45, refY: 35 },
      { label: 'Today', dateLabel: 'Live Forecast', delivered: 47, bookings: 54, codTotal: 57600, onTimeRate: '99%', x: 760, y: 30, refY: 20 },
    ],
  },
  Weekly: {
    subtitle: 'Aggregated parcel dispatches across the last 8 weeks',
    xAxis: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Current Week'],
    turnaround: 'Average turnaround: 20.8 hrs',
    activeDefaultIndex: 4,
    points: [
      { label: 'W1', dateLabel: 'Week 1 (Sep)', delivered: 85, bookings: 98, codTotal: 112000, onTimeRate: '94%', x: 0, y: 170, refY: 150 },
      { label: 'W2', dateLabel: 'Week 2 (Sep)', delivered: 102, bookings: 118, codTotal: 136500, onTimeRate: '95%', x: 140, y: 140, refY: 118 },
      { label: 'W3', dateLabel: 'Week 3 (Sep)', delivered: 116, bookings: 130, codTotal: 152400, onTimeRate: '96%', x: 280, y: 118, refY: 96 },
      { label: 'W4', dateLabel: 'Week 4 (Oct)', delivered: 129, bookings: 144, codTotal: 169200, onTimeRate: '97%', x: 420, y: 92, refY: 70 },
      { label: 'W5', dateLabel: 'Week 5 (Oct)', delivered: 148, bookings: 162, codTotal: 194500, onTimeRate: '99%', x: 520, y: 64, refY: 46 },
      { label: 'W6', dateLabel: 'Week 6 (Oct)', delivered: 160, bookings: 175, codTotal: 210000, onTimeRate: '98%', x: 630, y: 48, refY: 32 },
      { label: 'Now', dateLabel: 'This Week', delivered: 174, bookings: 190, codTotal: 228400, onTimeRate: '100%', x: 760, y: 28, refY: 18 },
    ],
  },
  Monthly: {
    subtitle: 'Quarter-over-quarter courier delivery volume growth',
    xAxis: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct (Current)'],
    turnaround: 'Average turnaround: 21.6 hrs',
    activeDefaultIndex: 4,
    points: [
      { label: 'Jun', dateLabel: 'June 2025', delivered: 310, bookings: 350, codTotal: 412000, onTimeRate: '92%', x: 0, y: 182, refY: 164 },
      { label: 'Jul', dateLabel: 'July 2025', delivered: 365, bookings: 410, codTotal: 488000, onTimeRate: '93%', x: 140, y: 152, refY: 132 },
      { label: 'Aug', dateLabel: 'August 2025', delivered: 420, bookings: 468, codTotal: 562000, onTimeRate: '95%', x: 280, y: 124, refY: 102 },
      { label: 'Sep', dateLabel: 'September 2025', delivered: 495, bookings: 540, codTotal: 658000, onTimeRate: '96%', x: 420, y: 90, refY: 68 },
      { label: 'Oct', dateLabel: 'October 2025', delivered: 580, bookings: 624, codTotal: 785000, onTimeRate: '98%', x: 520, y: 58, refY: 42 },
      { label: 'Nov*', dateLabel: 'Projected Nov', delivered: 640, bookings: 685, codTotal: 862000, onTimeRate: '99%', x: 630, y: 40, refY: 26 },
      { label: 'Dec*', dateLabel: 'Projected Dec', delivered: 710, bookings: 755, codTotal: 954000, onTimeRate: '99%', x: 760, y: 24, refY: 14 },
    ],
  },
};

export const STATUS_BREAKDOWN_ITEMS = [
  { label: 'Delivered', labelBn: 'ডেলিভার্ড', count: 101, percent: 68, color: '#213145' },
  { label: 'In Transit', labelBn: 'ট্রানজিটে আছে', count: 32, percent: 22, color: '#00d166' },
  { label: 'Ready to Book', labelBn: 'বুকিংয়ের জন্য প্রস্তুত', count: 11, percent: 7, color: '#0070ea' },
  { label: 'Returned / Exception', labelBn: 'রিটার্ন / সমস্যা', count: 4, percent: 3, color: '#ba1a1a', isError: true },
];

export const MOCK_NOTIFICATIONS = [
  {
    id: 'n-1',
    title: 'Steadfast Webhook: Delivered',
    desc: '#PP-8488 (Zahid Iqbal) delivered in Rajshahi Sadar.',
    time: '3 mins ago',
    type: 'success' as const,
  },
  {
    id: 'n-2',
    title: 'AI Confidence Alert',
    desc: 'Kamrul Hasan phone number needs 1 missing digit.',
    time: '14 mins ago',
    type: 'warning' as const,
  },
  {
    id: 'n-3',
    title: 'Consignment Picked Up',
    desc: 'SF-88391024 is now in transit to Agrabad Hub.',
    time: '45 mins ago',
    type: 'info' as const,
  },
];

export const DASHBOARD_COPY = {
  EN: {
    welcomeBack: 'Welcome back',
    subtitle: 'Here is your delivery performance and consignment status for today, 25 October 2025.',
    exportCsv: 'Export Daily CSV',
    newOrderPaste: '+ New Order (Paste Message)',
    newOrderShort: 'New Order',
    searchPlaceholder: 'Search orders, phone 017..., customer name, or Steadfast code...',
    kpiTotal: 'Total Orders',
    kpiReady: 'Ready to Book',
    kpiTransit: 'In Transit',
    kpiDelivered: 'Delivered',
    trendTitle: 'Orders & Deliveries Trend',
    statusTitle: 'Status Breakdown',
    statusSubtitle: 'Live 148 parcels state distribution',
    active: 'Active',
    deliveredLegend: 'Delivered Consignments',
    grossLegend: 'Gross Bookings',
    attentionSuffix: 'Consignments Require Attention',
    allClearTitle: 'All consignments verified and ready',
    batchVerify: 'Batch Verify All',
    rosterTitle: 'Recent Dispatch Roster',
    rosterSubtitle: 'Real-time status updates from automated Steadfast courier webhooks',
    viewAll: 'View All 148 Orders',
  },
  BN: {
    welcomeBack: 'স্বাগতম',
    subtitle: 'আজকের (২৫ অক্টোবর ২০২৫) ডেলিভারি পারফরম্যান্স ও পার্সেল স্ট্যাটাস সারসংক্ষেপ।',
    exportCsv: 'CSV এক্সপোর্ট করুন',
    newOrderPaste: '+ নতুন অর্ডার (মেসেজ পেস্ট)',
    newOrderShort: 'নতুন অর্ডার',
    searchPlaceholder: 'অর্ডার আইডি, ফোন 017..., ক্রেতার নাম বা স্টেডফাস্ট কোড খুঁজুন...',
    kpiTotal: 'মোট অর্ডার',
    kpiReady: 'বুকিংয়ের জন্য প্রস্তুত',
    kpiTransit: 'ট্রানজিটে আছে',
    kpiDelivered: 'সফল ডেলিভারি',
    trendTitle: 'অর্ডার ও ডেলিভারি ট্রেন্ড',
    statusTitle: 'স্ট্যাটাস বিশ্লেষণ',
    statusSubtitle: 'লাইভ ১৪৮টি পার্সেলের বর্তমান অবস্থা',
    active: 'সক্রিয়',
    deliveredLegend: 'সফল ডেলিভারি',
    grossLegend: 'মোট বুকিং',
    attentionSuffix: 'টি পার্সেল সংশোধন প্রয়োজন',
    allClearTitle: 'সব অর্ডার যাচাইকৃত ও প্রস্তুত',
    batchVerify: 'সবগুলো যাচাই করুন',
    rosterTitle: 'সাম্প্রতিক ডিসপ্যাচ তালিকা',
    rosterSubtitle: 'অটোমেটেড স্টেডফাস্ট কুরিয়ার ওয়েবহুক থেকে রিয়েল-টাইম আপডেট',
    viewAll: 'সকল ১৪৮টি অর্ডার দেখুন',
  },
};

export function parseMockChatOrder(rawText: string, nextOrderNumber: number): ConsignmentOrder {
  const cleanText = rawText.trim();
  const phoneMatch = cleanText.match(/(?:\+?88)?(01[3-9]\d{2}[-\s]?\d{6})/);
  const rawPhone = phoneMatch ? phoneMatch[1].replace(/\s+/g, '') : '01718-554433';
  const formattedPhone =
    rawPhone.includes('-') || rawPhone.length !== 11
      ? rawPhone
      : `${rawPhone.slice(0, 5)}-${rawPhone.slice(5)}`;

  const amountMatch = cleanText.match(/(?:tk|taka|৳|cod|bill|টাকা)\s*[:=-]?\s*(\d{2,5})|(\d{3,5})\s*(?:tk|taka|৳|টাকা)/i);
  const parsedAmount = amountMatch ? Number(amountMatch[1] || amountMatch[2]) : 1450;

  const lines = cleanText
    .split(/\n|,|\.|।/)
    .map((s) => s.trim())
    .filter(Boolean);

  let customerName = 'Nusrat Jahan';
  const nameMatch = cleanText.match(/(?:name|নাম)\s*[:=-]?\s*([^\n,।]+)/i);
  if (nameMatch?.[1]) {
    customerName = nameMatch[1].trim().slice(0, 32);
  } else if (lines[0] && lines[0].length <= 36 && !/\d{6,}/.test(lines[0])) {
    customerName = lines[0].replace(/^(?:ভাইয়া|ভাই|আসসালামু আলাইকুম|নাম)\s*/i, '').trim() || 'Nusrat Jahan';
  }

  let deliveryLocation = 'Banani Road 11, Dhaka North';
  const locationKeywords = [
    'mirpur', 'uttara', 'dhanmondi', 'banani', 'gulshan', 'mohammadpur', 'badda',
    'savar', 'chattogram', 'chittagong', 'sylhet', 'rajshahi', 'khulna', 'gazipur',
    'মিরপুর', 'উত্তরা', 'ধানমন্ডি', 'বনানী', 'গুলশান', 'চট্টগ্রাম', 'সিলেট', 'রাজশাহী',
  ];
  const matchedLine = lines.find((line) =>
    locationKeywords.some((kw) => line.toLowerCase().includes(kw)),
  );
  if (matchedLine) {
    deliveryLocation = matchedLine.slice(0, 48);
  } else if (lines[1]) {
    deliveryLocation = lines[1].slice(0, 48);
  }

  return {
    id: `#PP-${nextOrderNumber}`,
    customerName,
    phone: formattedPhone,
    deliveryLocation,
    codAmount: parsedAmount > 0 ? parsedAmount : 1450,
    aiConfidence: phoneMatch && matchedLine ? 98 : 89,
    status: 'READY_TO_BOOK',
    steadfastId: null,
    productNote: cleanText.slice(0, 56),
    createdAtLabel: 'Just now',
  };
}
