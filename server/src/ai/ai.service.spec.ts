jest.mock('@nestjs/config', () => ({
  ConfigService: class ConfigService {},
}));

jest.mock('axios', () => ({
  __esModule: true,
  default: { post: jest.fn() },
}));

jest.mock('openai', () => ({
  __esModule: true,
  default: class OpenAI {},
}));

import type { ConfigService } from '@nestjs/config';
import { AiService } from './ai.service';
import { extractWithBanglaFallback, normalizeBdPhone } from './bangla-parser.util';

describe('AiService & Bangla Fallback Parser', () => {
  it('normalizes Bangladeshi phone numbers with +880 or Bangla digits', () => {
    expect(normalizeBdPhone('০১৭৮৮৯৯১২৩৪')).toBe('01788991234');
    expect(normalizeBdPhone('+8801819-234567')).toBe('01819234567');
  });

  it('extracts Bangla chat details via fallback parser when no API keys are configured', async () => {
    const mockConfig = {
      get: jest.fn().mockReturnValue(''),
    } as unknown as ConfigService;

    const service = new AiService(mockConfig);
    const result = await service.extractAddress(
      'ভাইয়া মিরপুর ১০ গোলচক্করের পেছনে রহিম বিল্ডিং ৩য় তলা। নাম রহিম উদ্দিন, ফোন ০১৭৮৮৯৯১২৩৪, ক্যাশ অন ডেলিভারি ১২৫০ টাকা।',
    );

    expect(result.engine).toBe('fallback');
    expect(result.customerName).toBe('রহিম উদ্দিন');
    expect(result.customerPhone).toBe('01788991234');
    expect(result.codAmount).toBe(1250);
    expect(result.thana).toBe('Mirpur');
    expect(result.district).toBe('Dhaka');
    expect(result.confidence).toBe('HIGH');
  });

  it('extracts Banglish chat location, phone, and COD cleanly', () => {
    const parsed = extractWithBanglaFallback(
      'Ami Chattogram Agrabad theke Mehedi Hasan bolchi. Mobile 01955667788. COD 3800 taka.',
    );

    expect(parsed.customerName).toBe('Mehedi Hasan');
    expect(parsed.customerPhone).toBe('01955667788');
    expect(parsed.district).toBe('Chattogram');
    expect(parsed.area).toBe('Agrabad');
    expect(parsed.codAmount).toBe(3800);
  });
});
