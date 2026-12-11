import { api } from './api';
import type { OrderRecord, OrderRowStatus } from '@/data/ordersMock';
import type { ConsignmentOrder, OrderStatus } from '@/data/dashboardMock';
import type {
  ConsignmentRecord,
  ConsignmentStatus,
} from '@/data/courierBookingsMock';

export type BackendOrderStatus =
  | 'PENDING'
  | 'READY_TO_BOOK'
  | 'BOOKED'
  | 'IN_TRANSIT'
  | 'DELIVERED'
  | 'RETURNED'
  | 'CANCELLED';

export interface BackendOrder {
  id: string;
  userId?: string | null;
  rawMessage: string;
  customerName: string;
  customerPhone: string;
  fullAddress: string;
  thana?: string | null;
  district?: string | null;
  area?: string | null;
  landmark?: string | null;
  codAmount: number | string;
  deliveryCharge: number | string;
  status: BackendOrderStatus;
  courierName?: string | null;
  trackingCode?: string | null;
  consignmentId?: string | null;
  aiConfidence?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ExtractedAddressResponse {
  customerName: string;
  customerPhone: string;
  altPhone?: string;
  fullAddress: string;
  district?: string;
  thana?: string;
  area?: string;
  landmark?: string;
  codAmount: number;
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  confidenceScore: number;
  engine?: 'gemini' | 'openai' | 'fallback';
  notes?: string;
}

export interface CreateOrderPayload {
  rawMessage: string;
  customerName: string;
  customerPhone: string;
  fullAddress: string;
  thana?: string;
  district?: string;
  area?: string;
  landmark?: string;
  codAmount?: number;
  aiConfidence?: string;
}

export interface UpdateOrderPayload {
  customerName?: string;
  customerPhone?: string;
  fullAddress?: string;
  thana?: string;
  district?: string;
  area?: string;
  landmark?: string;
  codAmount?: number;
  status?: BackendOrderStatus;
  courierName?: string;
  trackingCode?: string;
  consignmentId?: string;
  aiConfidence?: string;
}

export interface CourierConnectionResponse {
  connected: boolean;
  mode: 'live' | 'sandbox';
  provider: string;
  endpointStatus: string;
  latencyMs: number;
  message: string;
}

export interface CourierTrackingStep {
  label: string;
  hub: string;
  timestamp: string;
  completed: boolean;
}

export interface CourierTrackingResponse {
  trackingCode: string;
  courierName: string;
  currentStatus: string;
  mode: 'live' | 'sandbox';
  timeline: CourierTrackingStep[];
}

export function hasRealAuthToken(): boolean {
  if (typeof window === 'undefined') return false;
  const token = localStorage.getItem('parcelpilot_token');
  return Boolean(
    token &&
      token !== 'demo_jwt_token_parcelpilot_2026' &&
      token !== 'google_oauth_token_2026',
  );
}

export async function extractAddressApi(
  rawMessage: string,
): Promise<ExtractedAddressResponse> {
  const { data } = await api.post<ExtractedAddressResponse>('/ai/extract', {
    rawMessage,
  });
  return data;
}

export async function fetchOrdersApi(
  status?: string,
): Promise<BackendOrder[]> {
  const params = status && status !== 'ALL' ? { status } : undefined;
  const { data } = await api.get<BackendOrder[]>('/orders', { params });
  return data;
}

export async function createOrderApi(
  payload: CreateOrderPayload,
): Promise<BackendOrder> {
  const { data } = await api.post<BackendOrder>('/orders', payload);
  return data;
}

export async function updateOrderApi(
  id: string,
  payload: UpdateOrderPayload,
): Promise<BackendOrder> {
  const { data } = await api.patch<BackendOrder>(`/orders/${id}`, payload);
  return data;
}

export async function deleteOrderApi(id: string): Promise<{ success: boolean }> {
  const { data } = await api.delete<{ success: boolean }>(`/orders/${id}`);
  return data;
}

export async function dispatchOrderApi(
  id: string,
  courierName = 'Steadfast Courier',
): Promise<BackendOrder> {
  const { data } = await api.post<BackendOrder>(`/orders/${id}/dispatch`, {
    courierName,
  });
  return data;
}

export async function seedSampleOrdersApi(): Promise<{
  seeded: number;
  orders: BackendOrder[];
}> {
  const { data } = await api.post<{ seeded: number; orders: BackendOrder[] }>(
    '/orders/seed',
  );
  return data;
}

export async function testCourierConnectionApi(
  apiKey?: string,
  secretKey?: string,
): Promise<CourierConnectionResponse> {
  const { data } = await api.post<CourierConnectionResponse>('/courier/test', {
    apiKey,
    secretKey,
  });
  return data;
}

export async function trackCourierApi(
  trackingCode: string,
): Promise<CourierTrackingResponse> {
  const { data } = await api.get<CourierTrackingResponse>(
    `/courier/track/${encodeURIComponent(trackingCode)}`,
  );
  return data;
}

export function formatShortOrderCode(id: string): string {
  if (id.startsWith('#')) return id;
  const compact = id.replace(/-/g, '').slice(0, 6).toUpperCase();
  return `#PP-${compact || 'ORDER'}`;
}

export function formatBdPhoneDisplay(phone?: string | null): string {
  if (!phone) return '01700-000000';
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('01')) {
    return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  }
  return phone;
}

export function parseConfidenceScore(
  aiConfidence?: string | null,
  status?: BackendOrderStatus,
): number {
  if (aiConfidence) {
    const num = Number(aiConfidence);
    if (!Number.isNaN(num) && num > 0) {
      return Math.min(100, Math.max(1, Math.round(num)));
    }
    const upper = aiConfidence.trim().toUpperCase();
    if (upper === 'HIGH') return 96;
    if (upper === 'MEDIUM') return 82;
    if (upper === 'LOW') return 64;
  }
  return status === 'PENDING' ? 84 : 94;
}

export function formatRelativeOrderTime(iso?: string): {
  label: string;
  dayOffset: number;
} {
  if (!iso) return { label: 'Just now', dayOffset: 0 };
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return { label: 'Recently', dayOffset: 0 };

  const diffMs = Math.max(0, Date.now() - date.getTime());
  const mins = Math.floor(diffMs / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);

  if (mins < 2) return { label: 'Just now', dayOffset: 0 };
  if (mins < 60) return { label: `${mins} mins ago`, dayOffset: 0 };
  if (hours < 24) return { label: `${hours}h ago`, dayOffset: 0 };
  if (days === 1) return { label: 'Yesterday', dayOffset: 1 };
  return {
    label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    dayOffset: days,
  };
}

function normalizeDistrictLabel(district?: string | null): string {
  const clean = (district || 'Dhaka').trim();
  if (!clean) return 'Dhaka';
  if (/^dhaka/i.test(clean)) return 'Dhaka';
  if (/chattogram|chittagong/i.test(clean)) return 'Chattogram';
  if (/sylhet/i.test(clean)) return 'Sylhet';
  if (/rajshahi/i.test(clean)) return 'Rajshahi';
  if (/khulna/i.test(clean)) return 'Khulna';
  return clean;
}

function normalizeCourierPartner(
  courierName?: string | null,
): 'Steadfast' | 'Pathao' | 'RedX' {
  const lower = (courierName || '').toLowerCase();
  if (lower.includes('pathao')) return 'Pathao';
  if (lower.includes('redx')) return 'RedX';
  return 'Steadfast';
}

export function mapBackendOrderToOrderRecord(order: BackendOrder): OrderRecord {
  const { label, dayOffset } = formatRelativeOrderTime(order.createdAt);
  const mappedStatus: OrderRowStatus =
    order.status === 'IN_TRANSIT' ? 'BOOKED' : order.status;

  return {
    id: order.id,
    displayId: formatShortOrderCode(order.id),
    customerName: order.customerName,
    phone: formatBdPhoneDisplay(order.customerPhone),
    address: order.fullAddress,
    thana: order.thana || order.area || 'Unknown Thana',
    district: normalizeDistrictLabel(order.district),
    codAmount: Math.round(Number(order.codAmount) || 0),
    confidence: parseConfidenceScore(order.aiConfidence, order.status),
    status: mappedStatus,
    trackingAwb: order.trackingCode || null,
    courier: normalizeCourierPartner(order.courierName),
    dateLabel: label,
    dayOffset,
    productSummary: order.landmark || order.area || 'Parcel Consignment',
    rawMessage: order.rawMessage,
  };
}

export function mapBackendOrderToConsignmentOrder(
  order: BackendOrder,
): ConsignmentOrder {
  const { label } = formatRelativeOrderTime(order.createdAt);
  const mappedStatus: OrderStatus =
    order.status === 'PENDING' ? 'READY_TO_BOOK' : (order.status as OrderStatus);

  return {
    id: order.id,
    displayId: formatShortOrderCode(order.id),
    customerName: order.customerName,
    phone: formatBdPhoneDisplay(order.customerPhone),
    deliveryLocation: [order.thana, order.district]
      .filter(Boolean)
      .join(', ') || order.fullAddress,
    codAmount: Math.round(Number(order.codAmount) || 0),
    aiConfidence: parseConfidenceScore(order.aiConfidence, order.status),
    status: mappedStatus,
    steadfastId: order.trackingCode || null,
    productNote: order.landmark || order.area || 'AI Parsed Parcel',
    createdAtLabel: label,
  };
}

export function mapBackendOrderToBookingRecord(
  order: BackendOrder,
): ConsignmentRecord {
  const { label, dayOffset } = formatRelativeOrderTime(order.createdAt);
  const partner = normalizeCourierPartner(order.courierName);
  const statusMap: Record<BackendOrderStatus, ConsignmentStatus> = {
    PENDING: 'IN_REVIEW',
    READY_TO_BOOK: 'IN_REVIEW',
    BOOKED: 'PICKED_UP',
    IN_TRANSIT: 'IN_TRANSIT',
    DELIVERED: 'DELIVERED',
    RETURNED: 'RETURN_RTO',
    CANCELLED: 'RETURN_RTO',
  };

  return {
    trackingCode: order.trackingCode || `PEND-${order.id.slice(0, 6).toUpperCase()}`,
    orderId: formatShortOrderCode(order.id),
    backendOrderId: order.id,
    recipientName: order.customerName,
    phone: formatBdPhoneDisplay(order.customerPhone),
    destination: [order.thana, order.district].filter(Boolean).join(', ') || 'Bangladesh',
    fullDestination: order.fullAddress,
    hubNode: `${partner} ${normalizeDistrictLabel(order.district)} Hub`,
    riderId: '881249',
    riderPhone: '01711-209911',
    partner,
    partnerKey: partner.toLowerCase() as ConsignmentRecord['partnerKey'],
    mode: 'API',
    codAmount: Math.round(Number(order.codAmount) || 0),
    dispatchedAt: label,
    dispatchedRelative: dayOffset === 0 ? 'Today' : dayOffset === 1 ? 'Yesterday' : '2 days ago',
    status: statusMap[order.status] || 'PICKED_UP',
    timeline: [
      {
        title: order.trackingCode
          ? `Consignment Dispatched (${order.trackingCode})`
          : 'Consignment Awaiting Courier Dispatch',
        subtitle: `${partner} Sandbox • ${order.fullAddress}`,
        timestamp: label,
        active: true,
      },
    ],
  };
}
