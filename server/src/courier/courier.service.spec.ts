jest.mock('@nestjs/config', () => ({
  ConfigService: class ConfigService {},
}));

jest.mock('axios', () => ({
  __esModule: true,
  default: { post: jest.fn(), get: jest.fn() },
}));

import type { ConfigService } from '@nestjs/config';
import { CourierService } from './courier.service';

describe('CourierService (Steadfast Sandbox Alternative)', () => {
  let service: CourierService;

  beforeEach(() => {
    const mockConfig = {
      get: jest.fn().mockReturnValue(''),
    } as unknown as ConfigService;
    service = new CourierService(mockConfig);
  });

  it('computes 70 BDT for Dhaka and 120 BDT outside Dhaka', () => {
    expect(service.computeDeliveryCharge('Mirpur 10, Dhaka')).toBe(70);
    expect(service.computeDeliveryCharge('Agrabad, Chattogram')).toBe(120);
  });

  it('books consignment in sandbox mode when Steadfast credentials are absent', async () => {
    const result = await service.bookCourier({
      orderId: 'ord-123',
      courierName: 'Steadfast Courier',
      recipientName: 'Tanvir Rahman',
      recipientPhone: '01712445566',
      recipientAddress: 'Mirpur 10, Dhaka',
      codAmount: 1450,
    });

    expect(result.success).toBe(true);
    expect(result.mode).toBe('sandbox');
    expect(result.trackingCode).toMatch(/^STDF-\d{8}$/);
    expect(result.consignmentId).toMatch(/^CID-\d{6}$/);
    expect(result.deliveryCharge).toBe(70);
  });

  it('returns 200 OK sandbox status on testConnection and 4-step tracking timeline', async () => {
    const conn = await service.testConnection();
    expect(conn.connected).toBe(true);
    expect(conn.endpointStatus).toBe('200 OK');

    const tracking = await service.trackConsignment('STDF-88391024');
    expect(tracking.trackingCode).toBe('STDF-88391024');
    expect(tracking.timeline).toHaveLength(4);
  });
});
