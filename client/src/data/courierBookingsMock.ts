// Mock consignment data, webhook timelines, and helpers for Courier Bookings.
// Will be replaced by live /courier & /orders API calls once backend sync is wired up.

export type ConsignmentStatus =
  | 'IN_REVIEW'
  | 'PICKED_UP'
  | 'IN_TRANSIT'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'RETURN_RTO';

export type StatusTabKey =
  | 'ALL'
  | 'IN_REVIEW'
  | 'IN_TRANSIT_GROUP'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'RETURN_RTO';

export type CourierPartnerKey =
  | 'all'
  | 'steadfast'
  | 'pathao'
  | 'redx'
  | 'paperfly';

export type DateFilterKey =
  | 'TODAY_PRESET'
  | 'TODAY_ONLY'
  | 'YESTERDAY'
  | 'LAST_7_DAYS';

export interface WebhookTimelineEvent {
  title: string;
  subtitle: string;
  timestamp: string;
  active?: boolean;
}

export interface ConsignmentRecord {
  trackingCode: string;
  orderId: string;
  backendOrderId?: string;
  recipientName: string;
  phone: string;
  destination: string;
  fullDestination: string;
  hubNode: string;
  riderId: string;
  riderPhone: string;
  partner: 'Steadfast' | 'Pathao' | 'RedX' | 'Paperfly';
  partnerKey: Exclude<CourierPartnerKey, 'all'>;
  mode: 'API' | 'Manual';
  codAmount: number;
  dispatchedAt: string;
  dispatchedRelative: 'Today' | 'Yesterday' | '2 days ago' | '3 days ago';
  status: ConsignmentStatus;
  timeline: WebhookTimelineEvent[];
}

export const BASELINE_COUNTS: Record<StatusTabKey, number> = {
  ALL: 229,
  IN_REVIEW: 12,
  IN_TRANSIT_GROUP: 86,
  OUT_FOR_DELIVERY: 24,
  DELIVERED: 101,
  RETURN_RTO: 4,
};

export const BASELINE_METRICS = {
  bookedToday: 38,
  inTransit: 86,
  delivered24h: 101,
  deliveredCodTotal: 142500,
  rtoCount: 4,
};

export const INITIAL_CONSIGNMENTS: ConsignmentRecord[] = [
  {
    trackingCode: 'SF-90428172',
    orderId: '#PP-8492',
    recipientName: 'Tanjimul Haque',
    phone: '01712-998834',
    destination: 'Mirpur 10, Dhaka',
    fullDestination: 'Mirpur 10, Dhaka North',
    hubNode: 'Steadfast Tejgaon Node',
    riderId: '881249',
    riderPhone: '01711-209911',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 2450,
    dispatchedAt: '04 Nov, 11:20',
    dispatchedRelative: 'Today',
    status: 'IN_TRANSIT',
    timeline: [
      {
        title: 'Out for Delivery',
        subtitle: 'Assigned to Rider Mahfuz (01711-209911) • Tejgaon Hub',
        timestamp: 'Today, 11:20 AM',
        active: true,
      },
      {
        title: 'Sorted at Central Sorting Facility',
        subtitle: 'Package weighed: 1.15 kg • Conveyor Scan A4',
        timestamp: 'Today, 08:45 AM',
      },
      {
        title: 'Picked Up from Dhaka Trends Hub',
        subtitle: 'Consignment sealed into Bag #BG-99120',
        timestamp: '03 Nov, 07:15 PM',
      },
      {
        title: 'Consignment Created via ParcelPilot API',
        subtitle: 'Invoice attached & barcode registered',
        timestamp: '03 Nov, 04:30 PM',
      },
    ],
  },
  {
    trackingCode: 'SF-90428173',
    orderId: '#PP-8491',
    recipientName: 'Nadia Sharmin',
    phone: '01844-329910',
    destination: 'Agrabad, Chattogram',
    fullDestination: 'Agrabad Commercial Area, Chattogram',
    hubNode: 'Chattogram Agrabad Branch',
    riderId: '884102',
    riderPhone: '01819-554410',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 1890,
    dispatchedAt: '04 Nov, 10:45',
    dispatchedRelative: 'Today',
    status: 'OUT_FOR_DELIVERY',
    timeline: [
      {
        title: 'Out for Delivery',
        subtitle: 'Assigned to Rider Kamrul (01819-554410) • Agrabad Hub',
        timestamp: 'Today, 10:45 AM',
        active: true,
      },
      {
        title: 'Arrived at Chattogram Regional Hub',
        subtitle: 'Line-haul manifest #LH-3041 verified',
        timestamp: 'Today, 07:10 AM',
      },
      {
        title: 'Picked Up from Dhaka Trends Hub',
        subtitle: 'Dispatched via Chattogram overnight express',
        timestamp: '03 Nov, 08:20 PM',
      },
      {
        title: 'Consignment Created via ParcelPilot API',
        subtitle: 'Invoice #PP-8491 synced to Steadfast',
        timestamp: '03 Nov, 05:15 PM',
      },
    ],
  },
  {
    trackingCode: 'SF-90428169',
    orderId: '#PP-8488',
    recipientName: 'Kazi Mahbub Alam',
    phone: '01799-231140',
    destination: 'Zindabazar, Sylhet',
    fullDestination: 'Zindabazar Point, Sylhet Sadar',
    hubNode: 'Sylhet Zindabazar Hub',
    riderId: '879045',
    riderPhone: '01715-883321',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 3600,
    dispatchedAt: '03 Nov, 16:15',
    dispatchedRelative: 'Yesterday',
    status: 'DELIVERED',
    timeline: [
      {
        title: 'Delivered & COD Collected (৳ 3,600)',
        subtitle: 'OTP confirmed by recipient • Settlement queued',
        timestamp: 'Yesterday, 04:15 PM',
        active: true,
      },
      {
        title: 'Out for Delivery',
        subtitle: 'Rider Rafiqul (01715-883321) • Zindabazar Zone',
        timestamp: 'Yesterday, 10:30 AM',
      },
      {
        title: 'Arrived at Sylhet Hub',
        subtitle: 'Sorted into morning delivery bag',
        timestamp: '02 Nov, 09:40 PM',
      },
      {
        title: 'Consignment Created via ParcelPilot API',
        subtitle: 'Booked with Steadfast Standard COD',
        timestamp: '02 Nov, 02:10 PM',
      },
    ],
  },
  {
    trackingCode: 'SF-90428165',
    orderId: '#PP-8484',
    recipientName: 'Arifa Sultana',
    phone: '01611-889021',
    destination: 'Boalia, Rajshahi',
    fullDestination: 'Shaheb Bazar, Boalia, Rajshahi',
    hubNode: 'Rajshahi Boalia Hub',
    riderId: '874210',
    riderPhone: '01722-661188',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 1200,
    dispatchedAt: '02 Nov, 14:00',
    dispatchedRelative: '2 days ago',
    status: 'RETURN_RTO',
    timeline: [
      {
        title: 'Return in Transit (RTO Initiated)',
        subtitle: 'Customer phone unreachable after 3 attempts',
        timestamp: 'Today, 09:15 AM',
        active: true,
      },
      {
        title: 'Delivery Attempt Failed',
        subtitle: 'Rider Hasan (01722-661188) marked recipient unreachable',
        timestamp: 'Yesterday, 03:40 PM',
      },
      {
        title: 'Arrived at Rajshahi Boalia Hub',
        subtitle: 'Ready for local dispatch',
        timestamp: '02 Nov, 02:00 PM',
      },
      {
        title: 'Consignment Created via ParcelPilot API',
        subtitle: 'Label generated and picked up',
        timestamp: '01 Nov, 06:00 PM',
      },
    ],
  },
  {
    trackingCode: 'SF-90428160',
    orderId: '#PP-8480',
    recipientName: 'Farhan Kabir',
    phone: '01912-445566',
    destination: 'Dhanmondi 27, Dhaka',
    fullDestination: 'Road 27, Dhanmondi, Dhaka South',
    hubNode: 'Dhanmondi Hub',
    riderId: '882901',
    riderPhone: '01911-330044',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 4100,
    dispatchedAt: '04 Nov, 09:30',
    dispatchedRelative: 'Today',
    status: 'PICKED_UP',
    timeline: [
      {
        title: 'Picked Up from Dhaka Trends Hub',
        subtitle: 'Scanned by Pickup Agent Imran (01911-330044)',
        timestamp: 'Today, 09:30 AM',
        active: true,
      },
      {
        title: 'Consignment Created via ParcelPilot API',
        subtitle: 'Manifest #MF-2045 generated • Ready for pickup',
        timestamp: 'Today, 08:10 AM',
      },
    ],
  },
  {
    trackingCode: 'SF-90428154',
    orderId: '#PP-8472',
    recipientName: 'Sumaiya Binte Rashed',
    phone: '01552-331189',
    destination: 'Sadar, Khulna',
    fullDestination: 'Shib Bari More, Sadar, Khulna',
    hubNode: 'Khulna Sadar Node',
    riderId: '871104',
    riderPhone: '01718-994420',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 2150,
    dispatchedAt: '03 Nov, 12:10',
    dispatchedRelative: 'Yesterday',
    status: 'DELIVERED',
    timeline: [
      {
        title: 'Delivered & COD Collected (৳ 2,150)',
        subtitle: 'Signed by Sumaiya Binte Rashed • Khulna Sadar',
        timestamp: 'Yesterday, 12:10 PM',
        active: true,
      },
      {
        title: 'Out for Delivery',
        subtitle: 'Assigned to Rider Sohel (01718-994420)',
        timestamp: 'Yesterday, 09:05 AM',
      },
      {
        title: 'Consignment Created via ParcelPilot API',
        subtitle: 'Auto-dispatched from Dhaka Trends Hub',
        timestamp: '02 Nov, 03:45 PM',
      },
    ],
  },
  {
    trackingCode: 'SF-90428151',
    orderId: '#PP-8469',
    recipientName: 'Mehedi Hasan Shuvo',
    phone: '01733-412290',
    destination: 'Uttara Sector 7, Dhaka',
    fullDestination: 'House 12, Road 14, Uttara Sector 7, Dhaka',
    hubNode: 'Steadfast Uttara Hub',
    riderId: '883018',
    riderPhone: '01716-772200',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 1650,
    dispatchedAt: '04 Nov, 11:45',
    dispatchedRelative: 'Today',
    status: 'IN_REVIEW',
    timeline: [
      {
        title: 'Address Verification in Review',
        subtitle: 'Steadfast hub requested landmark confirmation',
        timestamp: 'Today, 11:45 AM',
        active: true,
      },
      {
        title: 'Consignment Created via ParcelPilot API',
        subtitle: 'Queued for pickup batch #B-19',
        timestamp: 'Today, 10:20 AM',
      },
    ],
  },
  {
    trackingCode: 'SF-90428148',
    orderId: '#PP-8465',
    recipientName: 'Nusrat Jahan Mim',
    phone: '01815-774401',
    destination: 'Banani, Dhaka',
    fullDestination: 'Road 11, Block F, Banani, Dhaka',
    hubNode: 'Steadfast Gulshan Node',
    riderId: '881904',
    riderPhone: '01812-901122',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 3250,
    dispatchedAt: '04 Nov, 10:05',
    dispatchedRelative: 'Today',
    status: 'OUT_FOR_DELIVERY',
    timeline: [
      {
        title: 'Out for Delivery',
        subtitle: 'Assigned to Rider Tanvir (01812-901122) • Gulshan Hub',
        timestamp: 'Today, 10:05 AM',
        active: true,
      },
      {
        title: 'Picked Up from Dhaka Trends Hub',
        subtitle: 'Same-day Dhaka priority dispatch',
        timestamp: 'Today, 08:15 AM',
      },
    ],
  },
  {
    trackingCode: 'SF-90428142',
    orderId: '#PP-8459',
    recipientName: 'ashraful Islam',
    phone: '01920-558812',
    destination: 'Chashara, Narayanganj',
    fullDestination: 'BB Road, Chashara, Narayanganj',
    hubNode: 'Narayanganj Central Node',
    riderId: '879910',
    riderPhone: '01914-662211',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 1480,
    dispatchedAt: '03 Nov, 17:40',
    dispatchedRelative: 'Yesterday',
    status: 'IN_TRANSIT',
    timeline: [
      {
        title: 'In Transit to Narayanganj Hub',
        subtitle: 'Departed Tejgaon central sorting facility',
        timestamp: 'Yesterday, 05:40 PM',
        active: true,
      },
      {
        title: 'Consignment Created via ParcelPilot API',
        subtitle: 'Synced with Steadfast merchant key',
        timestamp: 'Yesterday, 02:15 PM',
      },
    ],
  },
  {
    trackingCode: 'SF-90428139',
    orderId: '#PP-8456',
    recipientName: 'Sadia Afrin',
    phone: '01755-809932',
    destination: 'Tongi, Gazipur',
    fullDestination: 'College Gate, Tongi, Gazipur',
    hubNode: 'Gazipur Tongi Hub',
    riderId: '875421',
    riderPhone: '01730-114488',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 2790,
    dispatchedAt: '03 Nov, 15:10',
    dispatchedRelative: 'Yesterday',
    status: 'DELIVERED',
    timeline: [
      {
        title: 'Delivered & COD Collected (৳ 2,790)',
        subtitle: 'Paid via cash at doorstep',
        timestamp: 'Yesterday, 03:10 PM',
        active: true,
      },
    ],
  },
  {
    trackingCode: 'SF-90428134',
    orderId: '#PP-8451',
    recipientName: 'Rashedul Karim',
    phone: '01678-123490',
    destination: 'Kandirpar, Cumilla',
    fullDestination: 'Kandirpar Town Hall Road, Cumilla',
    hubNode: 'Cumilla Sadar Hub',
    riderId: '870215',
    riderPhone: '01610-990077',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 1950,
    dispatchedAt: '02 Nov, 18:20',
    dispatchedRelative: '2 days ago',
    status: 'IN_REVIEW',
    timeline: [
      {
        title: 'Hold — Alternate Phone Requested',
        subtitle: 'Customer requested evening delivery slot',
        timestamp: '02 Nov, 06:20 PM',
        active: true,
      },
    ],
  },
  {
    trackingCode: 'SF-90428129',
    orderId: '#PP-8446',
    recipientName: 'Tasnim Tabassum',
    phone: '01719-667754',
    destination: 'Bogra Sadar, Bogura',
    fullDestination: 'Satmatha More, Bogura Sadar',
    hubNode: 'Bogura Satmatha Hub',
    riderId: '868821',
    riderPhone: '01740-223344',
    partner: 'Steadfast',
    partnerKey: 'steadfast',
    mode: 'API',
    codAmount: 2290,
    dispatchedAt: '01 Nov, 13:50',
    dispatchedRelative: '3 days ago',
    status: 'DELIVERED',
    timeline: [
      {
        title: 'Delivered & COD Collected (৳ 2,290)',
        subtitle: 'Settled in batch #ST-981',
        timestamp: '01 Nov, 01:50 PM',
        active: true,
      },
    ],
  },
  {
    trackingCode: 'PT-7720194',
    orderId: '#PP-8441',
    recipientName: 'Zayed Al Mahmud',
    phone: '01819-405060',
    destination: 'Baily Road, Dhaka',
    fullDestination: 'Natak Sarani, Baily Road, Dhaka',
    hubNode: 'Pathao Ramna Hub',
    riderId: 'PT-4410',
    riderPhone: '01811-708090',
    partner: 'Pathao',
    partnerKey: 'pathao',
    mode: 'API',
    codAmount: 2950,
    dispatchedAt: '04 Nov, 09:50',
    dispatchedRelative: 'Today',
    status: 'IN_TRANSIT',
    timeline: [
      {
        title: 'In Transit — Pathao Dhaka Zone',
        subtitle: 'Sorted at Kakrail Pathao Express Hub',
        timestamp: 'Today, 09:50 AM',
        active: true,
      },
    ],
  },
  {
    trackingCode: 'RX-5519082',
    orderId: '#PP-8437',
    recipientName: 'Fariha Chowdhury',
    phone: '01914-882211',
    destination: 'GEC Circle, Chattogram',
    fullDestination: 'OR Nizam Road, GEC Circle, Chattogram',
    hubNode: 'RedX Chattogram North',
    riderId: 'RX-2108',
    riderPhone: '01918-451200',
    partner: 'RedX',
    partnerKey: 'redx',
    mode: 'API',
    codAmount: 3100,
    dispatchedAt: '03 Nov, 14:25',
    dispatchedRelative: 'Yesterday',
    status: 'OUT_FOR_DELIVERY',
    timeline: [
      {
        title: 'Out for Delivery',
        subtitle: 'RedX Rider Nasir (01918-451200) on route',
        timestamp: 'Today, 10:15 AM',
        active: true,
      },
    ],
  },
  {
    trackingCode: 'PF-3304118',
    orderId: '#PP-8432',
    recipientName: 'Mizanur Rahman',
    phone: '01711-564738',
    destination: 'Mymensingh Sadar',
    fullDestination: 'Ganginar Par, Mymensingh Sadar',
    hubNode: 'Paperfly Mymensingh Point',
    riderId: 'PF-1093',
    riderPhone: '01760-112233',
    partner: 'Paperfly',
    partnerKey: 'paperfly',
    mode: 'Manual',
    codAmount: 1750,
    dispatchedAt: '02 Nov, 11:15',
    dispatchedRelative: '2 days ago',
    status: 'DELIVERED',
    timeline: [
      {
        title: 'Delivered & COD Collected (৳ 1,750)',
        subtitle: 'Verified at Ganginar Par Point',
        timestamp: 'Yesterday, 01:30 PM',
        active: true,
      },
    ],
  },
];

export function formatBdt(amount: number): string {
  return `৳ ${amount.toLocaleString('en-US')}`;
}

export function exportConsignmentsCsv(rows: ConsignmentRecord[]): string {
  const headers = [
    'Tracking Code',
    'Order ID',
    'Recipient',
    'Phone',
    'Destination',
    'Partner',
    'COD Amount',
    'Dispatched',
    'Status',
  ];
  const escape = (val: string | number) =>
    `"${String(val).replace(/"/g, '""')}"`;

  const lines = rows.map((row) =>
    [
      row.trackingCode,
      row.orderId,
      row.recipientName,
      row.phone,
      row.destination,
      row.partner,
      row.codAmount,
      `${row.dispatchedAt} (${row.dispatchedRelative})`,
      row.status,
    ]
      .map(escape)
      .join(','),
  );
  return [headers.join(','), ...lines].join('\n');
}

export const COURIER_BOOKINGS_COPY = {
  EN: {
    breadcrumbParent: 'Logistics',
    breadcrumbCurrent: 'Courier Bookings',
    title: 'Courier Bookings',
    subtitle: 'Manage dispatches and live parcel tracking.',
    generateManifest: 'Export Manifest',
    bookConsignment: 'Book Parcel',
    bookedToday: 'Booked Today',
    vsYesterday: 'vs yesterday',
    pickupCutoff: 'Ready for pickup',
    inTransit: 'In Transit',
    acrossHubs: 'Active hubs',
    avgTransit: 'In delivery network',
    delivered24h: 'Delivered',
    codLabel: 'COD',
    settlementQueued: 'Settled',
    rtoReturned: 'Returned',
    returnRate: 'RTO',
    phoneUnreachable: 'Exceptions',
    searchPlaceholder: 'Search tracking, name, or phone...',
    partnerSteadfast: 'Steadfast',
    partnerAll: 'All Couriers',
    partnerPathao: 'Pathao',
    partnerRedx: 'RedX',
    partnerPaperfly: 'Paperfly',
    dateTodayLabel: 'Today',
    dateYesterdayLabel: 'Yesterday',
    dateWeekLabel: 'Last 7 Days',
    exportCsv: 'Export CSV',
    tabAll: 'All',
    tabInReview: 'In Review',
    tabInTransit: 'In Transit',
    tabOutForDelivery: 'Out for Delivery',
    tabDelivered: 'Delivered',
    tabReturn: 'Returned',
    colConsignment: 'Tracking',
    colRecipient: 'Recipient',
    colPartner: 'Courier',
    colCod: 'COD',
    colDispatched: 'Date',
    colStatus: 'Status',
    colActions: 'Actions',
    selectedSuffix: 'selected',
    batchStickers: 'Print Labels',
    syncWebhooks: 'Sync',
    syncing: 'Syncing...',
    showing: 'Showing',
    of: 'of',
    consignmentsWord: 'parcels',
    liveWebhookLog: 'Tracking Timeline',
    syncActive: 'Live',
    destinationLabel: 'Address:',
    dispatchHistory: 'Updates',
    printThermalLabel: 'Print Label',
    notifySms: 'Send SMS',
    callRider: 'Call Rider',
    slaTitle: 'Courier SLA',
    onTime: '98% On-Time',
    insideDhaka: 'Inside Dhaka: 24h',
    outsideDhaka: 'Outside Dhaka: 48-72h',
    nextPickupNote: 'Daily hub cutoff at 4:30 PM.',
    noResultsTitle: 'No parcels found',
    noResultsDesc: 'Clear filters to view all consignments.',
    resetFilters: 'Reset Filters',
  },
  BN: {
    breadcrumbParent: 'লজিস্টিকস',
    breadcrumbCurrent: 'কুরিয়ার বুকিং',
    title: 'কুরিয়ার বুকিং',
    subtitle: 'ডিসপ্যাচ ও লাইভ পার্সেল ট্র্যাকিং।',
    generateManifest: 'ম্যানিফেস্ট',
    bookConsignment: 'পার্সেল বুক',
    bookedToday: 'আজকের বুকিং',
    vsYesterday: 'গতকাল থেকে',
    pickupCutoff: 'পিকআপ প্রস্তুত',
    inTransit: 'ট্রানজিটে',
    acrossHubs: 'সক্রিয় হাব',
    avgTransit: 'ডেলিভারি নেটওয়ার্কে',
    delivered24h: 'ডেলিভারড',
    codLabel: 'COD',
    settlementQueued: 'সেটেল্ড',
    rtoReturned: 'রিটার্ন',
    returnRate: 'RTO',
    phoneUnreachable: 'সমস্যা',
    searchPlaceholder: 'ট্র্যাকিং, নাম বা ফোন খুঁজুন...',
    partnerSteadfast: 'Steadfast',
    partnerAll: 'সব কুরিয়ার',
    partnerPathao: 'Pathao',
    partnerRedx: 'RedX',
    partnerPaperfly: 'Paperfly',
    dateTodayLabel: 'আজ',
    dateYesterdayLabel: 'গতকাল',
    dateWeekLabel: 'গত ৭ দিন',
    exportCsv: 'CSV ডাউনলোড',
    tabAll: 'সব',
    tabInReview: 'রিভিউতে',
    tabInTransit: 'ট্রানজিটে',
    tabOutForDelivery: 'ডেলিভারির পথে',
    tabDelivered: 'ডেলিভারড',
    tabReturn: 'রিটার্ন',
    colConsignment: 'ট্র্যাকিং',
    colRecipient: 'প্রাপক',
    colPartner: 'কুরিয়ার',
    colCod: 'COD',
    colDispatched: 'তারিখ',
    colStatus: 'অবস্থা',
    colActions: 'অ্যাকশন',
    selectedSuffix: 'টি সিলেক্টেড',
    batchStickers: 'লেবেল প্রিন্ট',
    syncWebhooks: 'সিঙ্ক',
    syncing: 'সিঙ্ক হচ্ছে...',
    showing: 'দেখানো হচ্ছে',
    of: 'এর মধ্যে',
    consignmentsWord: 'টি পার্সেল',
    liveWebhookLog: 'ট্র্যাকিং টাইমলাইন',
    syncActive: 'লাইভ',
    destinationLabel: 'ঠিকানা:',
    dispatchHistory: 'আপডেট',
    printThermalLabel: 'লেবেল প্রিন্ট',
    notifySms: 'SMS পাঠান',
    callRider: 'রাইডার কল',
    slaTitle: 'কুরিয়ার SLA',
    onTime: '৯৮% অন-টাইম',
    insideDhaka: 'ঢাকার ভেতরে: ২৪ ঘণ্টা',
    outsideDhaka: 'ঢাকার বাইরে: ৪৮-৭২ ঘণ্টা',
    nextPickupNote: 'দৈনিক হাব কাট-অফ বিকাল ৪:৩০ মিনিট।',
    noResultsTitle: 'কোনো পার্সেল পাওয়া যায়নি',
    noResultsDesc: 'সব পার্সেল দেখতে ফিল্টার রিসেট করুন।',
    resetFilters: 'ফিল্টার রিসেট',
  },
} as const;

export type CourierBookingsCopy = Record<
  keyof (typeof COURIER_BOOKINGS_COPY)['EN'],
  string
>;
