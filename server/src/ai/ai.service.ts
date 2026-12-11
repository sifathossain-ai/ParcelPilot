import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import OpenAI from 'openai';
import {
  ExtractedAddressResult,
  extractWithBanglaFallback,
  isValidBdPhone,
  normalizeBdPhone,
  scoreToLevel,
  toEnglishDigits,
} from './bangla-parser.util';

export type { ExtractedAddressResult } from './bangla-parser.util';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private openai: OpenAI | null = null;

  constructor(private readonly configService: ConfigService) {
    const openaiKey = this.configService.get<string>('OPENAI_API_KEY');
    if (openaiKey && openaiKey.trim()) {
      this.openai = new OpenAI({ apiKey: openaiKey.trim() });
    }
  }

  async extractAddress(rawMessage: string): Promise<ExtractedAddressResult> {
    const geminiKey = this.configService.get<string>('GEMINI_API_KEY')?.trim();
    if (geminiKey) {
      try {
        return await this.extractWithGemini(rawMessage, geminiKey);
      } catch (err) {
        this.logger.warn(
          'Gemini extraction failed, checking next provider/fallback',
          err instanceof Error ? err.message : String(err),
        );
      }
    }

    if (this.openai && this.configService.get<string>('OPENAI_API_KEY')?.trim()) {
      try {
        return await this.extractWithOpenAI(rawMessage);
      } catch (err) {
        this.logger.warn(
          'OpenAI extraction failed, using Bangla heuristic fallback',
          err instanceof Error ? err.message : String(err),
        );
      }
    }

    return extractWithBanglaFallback(rawMessage);
  }

  private buildExtractionPrompt(rawMessage: string): string {
    return `You are an expert AI address parser for Bangladeshi F-commerce courier dispatch (Steadfast/Pathao).
Customers write messy Bangla, Banglish, or English messages on Messenger/WhatsApp.

Extract fields and return ONLY a valid JSON object matching this exact schema:
{
  "customerName": "string (recipient full name)",
  "customerPhone": "string (normalized 11-digit ASCII BD number e.g. 01788991234)",
  "altPhone": "string (optional secondary 11-digit BD number or empty string)",
  "fullAddress": "string (clean street/house/flat/road/area delivery address)",
  "district": "string (English district name e.g. Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, Gazipur, Narayanganj)",
  "thana": "string (English Thana / Upazila name e.g. Mirpur, Dhanmondi, Uttara West, Panchlaish, Kotwali)",
  "area": "string (neighborhood, sector, block, or sub-zone)",
  "landmark": "string (helpful delivery landmark or note)",
  "codAmount": number (numeric Cash on Delivery amount in BDT, 0 if not mentioned),
  "confidenceScore": number (integer 0 to 100 based on completeness of phone + address + thana),
  "confidence": "HIGH" | "MEDIUM" | "LOW"
}

Customer raw message:
"""${rawMessage}"""`;
  }

  private normalizeParsedPayload(
    parsed: Record<string, unknown>,
    rawMessage: string,
    engine: 'gemini' | 'openai',
  ): ExtractedAddressResult {
    const rawPhone = String(parsed.customerPhone || '');
    const customerPhone = normalizeBdPhone(rawPhone);
    const rawAlt = String(parsed.altPhone || '');
    const altPhone = rawAlt ? normalizeBdPhone(rawAlt) : '';

    const rawCod = toEnglishDigits(String(parsed.codAmount ?? '0')).replace(
      /[^\d.]/g,
      '',
    );
    const codAmount = rawCod ? Math.round(Number(rawCod)) : 0;

    const fallback = extractWithBanglaFallback(rawMessage);
    const validPhone = isValidBdPhone(customerPhone)
      ? customerPhone
      : fallback.customerPhone;

    const rawScore = Number(parsed.confidenceScore);
    const computedScore = Number.isFinite(rawScore) && rawScore > 0
      ? Math.min(100, Math.max(10, Math.round(rawScore)))
      : isValidBdPhone(validPhone) && parsed.thana
        ? 95
        : 78;

    const conf =
      parsed.confidence === 'HIGH' ||
      parsed.confidence === 'MEDIUM' ||
      parsed.confidence === 'LOW'
        ? parsed.confidence
        : scoreToLevel(computedScore);

    return {
      customerName:
        String(parsed.customerName || '').trim() || fallback.customerName,
      customerPhone: validPhone,
      altPhone: isValidBdPhone(altPhone) ? altPhone : fallback.altPhone,
      fullAddress:
        String(parsed.fullAddress || '').trim() || fallback.fullAddress,
      district: String(parsed.district || '').trim() || fallback.district,
      thana: String(parsed.thana || '').trim() || fallback.thana,
      area: String(parsed.area || '').trim() || fallback.area,
      landmark: String(parsed.landmark || '').trim() || fallback.landmark,
      codAmount: Number.isFinite(codAmount) ? codAmount : fallback.codAmount,
      confidence: conf,
      confidenceScore: computedScore,
      engine,
    };
  }

  private async extractWithGemini(
    rawMessage: string,
    apiKey: string,
  ): Promise<ExtractedAddressResult> {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`;

    const response = await axios.post(
      endpoint,
      {
        contents: [
          {
            parts: [{ text: this.buildExtractionPrompt(rawMessage) }],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.1,
        },
      },
      { timeout: 12000 },
    );

    const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text || typeof text !== 'string') {
      throw new Error('Empty response from Gemini API');
    }

    const cleanedJson = text
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/```$/i, '')
      .trim();

    const parsed = JSON.parse(cleanedJson) as Record<string, unknown>;
    return this.normalizeParsedPayload(parsed, rawMessage, 'gemini');
  }

  private async extractWithOpenAI(
    rawMessage: string,
  ): Promise<ExtractedAddressResult> {
    const response = await this.openai!.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content:
            'You are a precise address extraction engine that outputs only valid JSON.',
        },
        { role: 'user', content: this.buildExtractionPrompt(rawMessage) },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.1,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('Empty response from OpenAI');
    }

    const parsed = JSON.parse(content) as Record<string, unknown>;
    return this.normalizeParsedPayload(parsed, rawMessage, 'openai');
  }
}
