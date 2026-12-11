import { api } from './api';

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
