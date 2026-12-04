// Fake data + a tiny rule-based "AI" parser for the New Order page.
// This will be replaced by the real /ai/extract API once the server is live.

export type PresetKey = 'mirpur' | 'chattogram' | 'banglish';

export type EntityKind = 'address' | 'name' | 'phone' | 'cod';

export interface ParsedEntity {
  kind: EntityKind;
  match: string; // exact text found inside the raw message
  label?: string; // optional cleaned-up text shown in the chip
}

export interface CourierFields {
  recipientName: string;
  phone: string;
  altPhone: string;
  landmark: string;
  fullAddress: string;
  area: string;
  thana: string;
  district: string;
  cod: string;
}

export interface ParseResult {
  entities: ParsedEntity[];
  fields: CourierFields;
  confidence: number;
}

export const DISTRICT_HUBS = [
  'Dhaka (City Core - 1216)',
  'Chattogram',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Gazipur',
  'Narayanganj',
];

export const PRESET_MESSAGES: Record<PresetKey, { label: string; text: string }> = {
  mirpur: {
    label: 'Mirpur 10',
    text: 'ভাইয়া মিরপুর ১০ গোলচক্করের পেছনে রহিম বিল্ডিং ৩য় তলা ফ্ল্যাট বি-২। নাম রহিম উদ্দিন, ফোন ০১৭৮৮৯৯১২৩৪, ক্যাশ অন ডেলিভারি ১২৫০ টাকা। কালকে পাঠানো যাবে?',
  },
  chattogram: {
    label: 'Chattogram',
    text: 'Ami Chattogram GEC Circle theke bolchi. 2 ta saree lagbe. Delivery location: House 14, Road 3, Nasirabad Housing Society, Chattogram. Receiver: Sumaiya Akhter, 01819234567, Cash on delivery 2800 taka kindly send by Redx.',
  },
  banglish: {
    label: 'Banglish Chat',
    text: 'Bhaiya urgent lagbe. Delivery to Uttara Sector 7, Road 18, House 5. Name Tanvir Hasan, Mobile 01911998877. Total bill 1750 taka COD. Call before arrival.',
  },
};

// Hand-tuned results for the presets so the demo always looks right.
const PRESET_RESULTS: Record<PresetKey, ParseResult> = {
  mirpur: {
    confidence: 98,
    entities: [
      { kind: 'address', match: 'রহিম বিল্ডিং ৩য় তলা ফ্ল্যাট বি-২', label: 'রহিম বিল্ডিং ৩য় তলা ফ্ল্যাট বি-২, মিরপুর ১০' },
      { kind: 'name', match: 'রহিম উদ্দিন' },
      { kind: 'phone', match: '০১৭৮৮৯৯১২৩৪', label: '01788-991234' },
      { kind: 'cod', match: '১২৫০', label: '৳1,250' },
    ],
    fields: {
      recipientName: 'রহিম উদ্দিন (Rahim Uddin)',
      phone: '01788991234',
      altPhone: '',
      landmark: 'গোলচক্করের পেছনে (Behind Roundabout)',
      fullAddress: 'রহিম বিল্ডিং ৩য় তলা, ফ্ল্যাট বি-২, মিরপুর ১০ গোলচক্করের পেছনে',
      area: 'Mirpur 10',
      thana: 'Mirpur',
      district: 'Dhaka (City Core - 1216)',
      cod: '1,250',
    },
  },
  chattogram: {
    confidence: 95,
    entities: [
      { kind: 'address', match: 'House 14, Road 3, Nasirabad Housing Society, Chattogram' },
      { kind: 'name', match: 'Sumaiya Akhter' },
      { kind: 'phone', match: '01819234567', label: '01819-234567' },
      { kind: 'cod', match: '2800', label: '৳2,800' },
    ],
    fields: {
      recipientName: 'Sumaiya Akhter',
      phone: '01819234567',
      altPhone: '',
      landmark: 'Near GEC Circle',
      fullAddress: 'House 14, Road 3, Nasirabad Housing Society, Chattogram',
      area: 'Nasirabad',
      thana: 'Panchlaish',
      district: 'Chattogram',
      cod: '2,800',
    },
  },
  banglish: {
    confidence: 96,
    entities: [
      { kind: 'address', match: 'Uttara Sector 7, Road 18, House 5' },
      { kind: 'name', match: 'Tanvir Hasan' },
      { kind: 'phone', match: '01911998877', label: '01911-998877' },
      { kind: 'cod', match: '1750', label: '৳1,750' },
    ],
    fields: {
      recipientName: 'Tanvir Hasan',
      phone: '01911998877',
      altPhone: '',
      landmark: 'Call before arrival',
      fullAddress: 'House 5, Road 18, Uttara Sector 7',
      area: 'Uttara Sector 7',
      thana: 'Uttara West',
      district: 'Dhaka (City Core - 1216)',
      cod: '1,750',
    },
  },
};

export const EMPTY_FIELDS: CourierFields = {
  recipientName: '',
  phone: '',
  altPhone: '',
  landmark: '',
  fullAddress: '',
  area: '',
  thana: '',
  district: DISTRICT_HUBS[0],
  cod: '',
};

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';

export function toEnglishDigits(value: string): string {
  return value.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

export function formatTaka(value: string): string {
  const num = Number(toEnglishDigits(value).replace(/[^\d]/g, ''));
  return num ? num.toLocaleString('en-US') : '';
}

export function formatPhone(phone: string): string {
  const p = toEnglishDigits(phone).replace(/\D/g, '');
  return p.length === 11 ? `${p.slice(0, 5)}-${p.slice(5)}` : p;
}

export function detectOperator(phone: string): string | null {
  const p = toEnglishDigits(phone).replace(/\D/g, '').replace(/^88/, '');
  if (!/^01[3-9]\d{8}$/.test(p)) return null;
  const prefix = p.slice(0, 3);
  if (prefix === '017' || prefix === '013') return 'GP';
  if (prefix === '018') return 'Robi';
  if (prefix === '016') return 'Airtel';
  if (prefix === '019' || prefix === '014') return 'Banglalink';
  if (prefix === '015') return 'Teletalk';
  return null;
}

// Known areas -> [area, thana, district]
const AREA_LOOKUP: [RegExp, string, string, string][] = [
  [/mirpur\s*-?\s*(10|১০)|মিরপুর\s*১০/i, 'Mirpur 10', 'Mirpur', DISTRICT_HUBS[0]],
  [/mirpur|মিরপুর/i, 'Mirpur', 'Mirpur', DISTRICT_HUBS[0]],
  [/uttara|উত্তরা/i, 'Uttara', 'Uttara West', DISTRICT_HUBS[0]],
  [/dhanmondi|ধানমন্ডি/i, 'Dhanmondi', 'Dhanmondi', DISTRICT_HUBS[0]],
  [/gulshan|গুলশান/i, 'Gulshan', 'Gulshan', DISTRICT_HUBS[0]],
  [/mohammadpur|মোহাম্মদপুর/i, 'Mohammadpur', 'Mohammadpur', DISTRICT_HUBS[0]],
  [/nasirabad/i, 'Nasirabad', 'Panchlaish', 'Chattogram'],
  [/chattogram|chittagong|চট্টগ্রাম/i, 'Chattogram City', 'Kotwali', 'Chattogram'],
  [/sylhet|সিলেট/i, 'Sylhet City', 'Kotwali', 'Sylhet'],
  [/gazipur|গাজীপুর/i, 'Gazipur Sadar', 'Gazipur Sadar', 'Gazipur'],
  [/narayanganj|নারায়ণগঞ্জ/i, 'Narayanganj Sadar', 'Narayanganj Sadar', 'Narayanganj'],
];

export function parseCustomerMessage(raw: string, preset?: PresetKey | null): ParseResult {
  if (preset && PRESET_MESSAGES[preset].text === raw) {
    return PRESET_RESULTS[preset];
  }

  const entities: ParsedEntity[] = [];
  const fields: CourierFields = { ...EMPTY_FIELDS };
  let score = 40;

  // Phone (english or bangla digits)
  const phoneMatch = raw.match(/(?:\+?88)?[0০][1১][3-9৩-৯][0-9০-৯]{8}/);
  if (phoneMatch) {
    const clean = toEnglishDigits(phoneMatch[0]).replace(/^\+?88/, '');
    fields.phone = clean;
    entities.push({ kind: 'phone', match: phoneMatch[0], label: formatPhone(clean) });
    score += 20;
  }

  // COD amount
  const codMatch =
    raw.match(/([0-9০-৯][0-9০-৯,]{2,})\s*(?:taka|tk|টাকা|৳)/i) ||
    raw.match(/(?:cod|bill|৳)\s*([0-9০-৯][0-9০-৯,]{2,})/i);
  if (codMatch) {
    fields.cod = formatTaka(codMatch[1]);
    entities.push({ kind: 'cod', match: codMatch[1], label: `৳${fields.cod}` });
    score += 15;
  }

  // Name
  const nameMatch = raw.match(/(?:নাম|name|receiver)\s*[:：]?\s*([^\n,।.0-9০-৯]{3,40})/i);
  if (nameMatch) {
    const name = nameMatch[1].trim();
    fields.recipientName = name;
    entities.push({ kind: 'name', match: name });
    score += 15;
  }

  // Area / address
  for (const [pattern, area, thana, district] of AREA_LOOKUP) {
    const m = raw.match(pattern);
    if (m) {
      fields.area = area;
      fields.thana = thana;
      fields.district = district;
      entities.push({ kind: 'address', match: m[0], label: area });
      score += 10;
      break;
    }
  }
  const addrMatch = raw.match(/(?:house|road|bari|বাসা|রোড|ফ্ল্যাট|delivery to|location)[^।\n]*/i);
  fields.fullAddress = addrMatch ? addrMatch[0].replace(/^(delivery to|location)\s*:?\s*/i, '').trim() : fields.area;

  return { entities, fields, confidence: Math.min(score, 97) };
}

export const NEW_ORDER_COPY = {
  EN: {
    badge: 'AI Parser Active',
    title: 'New Order / AI Address Structuring',
    subtitle:
      'Convert unstructured customer messages from Messenger, WhatsApp, or Instagram DM into verified fulfillment fields.',
    courierReady: 'Steadfast & Pathao Ready',
    customerMessage: 'Customer Message',
    rawText: 'Raw Text',
    presets: 'Presets:',
    placeholder: 'Paste customer message here...',
    characters: 'characters',
    words: 'words',
    readyToParse: 'Ready to parse',
    emptyInput: 'Waiting for message',
    clear: 'Clear',
    reparse: 'Re-parse with AI',
    parsing: 'Parsing...',
    extractedResult: 'Extracted Result',
    loadingPreview: 'Loading State Preview',
    confidence: 'Confidence',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    scanningTitle: 'AI is reading the address…',
    scanningDesc: 'Identifying Dhaka district, normalizing operator code, and resolving Thana ID...',
    parsedHighlights: 'Parsed Entity Highlights',
    entitiesDetected: 'Entities Detected',
    noEntities: 'Paste a message and hit "Re-parse with AI" to see highlighted entities here.',
    structuredFields: 'Structured Courier Fields',
    editablePayload: 'Editable Courier Payload',
    recipientName: 'Recipient Full Name',
    validated: 'Validated',
    phone: 'Phone Number',
    valid: 'Valid',
    invalid: 'Invalid',
    altPhone: 'Alternative Phone',
    altPhonePlaceholder: 'Optional secondary phone',
    landmark: 'Specific Landmark / Delivery Note',
    fullAddress: 'Full Delivery Address',
    area: 'Area / Sub-Zone',
    thana: 'Thana / Upazila',
    postMatch: 'BD Post Match',
    district: 'District Hub',
    cod: 'Cash on Delivery (COD)',
    discard: 'Discard Draft',
    save: 'Save as Ready to Book',
    saving: 'Saving to Roster...',
    saved: 'Saved as Ready to Book!',
    savedToast: 'Order saved to roster as Ready to Book.',
    fixErrors: 'Please fix the highlighted fields before saving.',
    required: 'Required',
  },
  BN: {
    badge: 'এআই পার্সার চালু',
    title: 'নতুন অর্ডার / এআই ঠিকানা সাজানো',
    subtitle:
      'মেসেঞ্জার, হোয়াটসঅ্যাপ বা ইনস্টাগ্রাম মেসেজ থেকে কুরিয়ারের জন্য সঠিক তথ্য বের করুন।',
    courierReady: 'স্টেডফাস্ট ও পাঠাও রেডি',
    customerMessage: 'কাস্টমারের মেসেজ',
    rawText: 'মূল টেক্সট',
    presets: 'নমুনা:',
    placeholder: 'কাস্টমারের মেসেজ এখানে পেস্ট করুন...',
    characters: 'অক্ষর',
    words: 'শব্দ',
    readyToParse: 'পার্স করার জন্য প্রস্তুত',
    emptyInput: 'মেসেজের অপেক্ষায়',
    clear: 'মুছুন',
    reparse: 'এআই দিয়ে আবার পার্স করুন',
    parsing: 'পার্স হচ্ছে...',
    extractedResult: 'ফলাফল',
    loadingPreview: 'লোডিং প্রিভিউ',
    confidence: 'নির্ভুলতা',
    high: 'উচ্চ',
    medium: 'মাঝারি',
    low: 'কম',
    scanningTitle: 'এআই ঠিকানা পড়ছে…',
    scanningDesc: 'জেলা শনাক্ত, অপারেটর কোড যাচাই ও থানা মেলানো হচ্ছে...',
    parsedHighlights: 'শনাক্ত করা তথ্য',
    entitiesDetected: 'টি তথ্য পাওয়া গেছে',
    noEntities: 'মেসেজ পেস্ট করে "এআই দিয়ে আবার পার্স করুন" চাপুন।',
    structuredFields: 'কুরিয়ারের তথ্য',
    editablePayload: 'এডিট করা যাবে',
    recipientName: 'প্রাপকের পূর্ণ নাম',
    validated: 'যাচাইকৃত',
    phone: 'ফোন নম্বর',
    valid: 'সঠিক',
    invalid: 'ভুল',
    altPhone: 'বিকল্প ফোন',
    altPhonePlaceholder: 'ঐচ্ছিক দ্বিতীয় নম্বর',
    landmark: 'ল্যান্ডমার্ক / ডেলিভারি নোট',
    fullAddress: 'পূর্ণ ডেলিভারি ঠিকানা',
    area: 'এলাকা / সাব-জোন',
    thana: 'থানা / উপজেলা',
    postMatch: 'পোস্ট কোড মিলেছে',
    district: 'জেলা হাব',
    cod: 'ক্যাশ অন ডেলিভারি (COD)',
    discard: 'ড্রাফট বাতিল',
    save: 'বুক করার জন্য সেভ করুন',
    saving: 'সেভ হচ্ছে...',
    saved: 'সেভ হয়েছে!',
    savedToast: 'অর্ডারটি বুক করার তালিকায় সেভ হয়েছে।',
    fixErrors: 'সেভ করার আগে লাল চিহ্নিত ঘরগুলো ঠিক করুন।',
    required: 'আবশ্যক',
  },
} as const;

export type NewOrderCopy = Record<keyof (typeof NEW_ORDER_COPY)['EN'], string>;
