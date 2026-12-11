export interface ExtractedAddressResult {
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

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';

export function toEnglishDigits(value: string): string {
  return value.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

export function normalizeBdPhone(phone: string): string {
  const digits = toEnglishDigits(phone).replace(/\D/g, '');
  if (digits.startsWith('8801') && digits.length >= 13) {
    return `0${digits.slice(3, 13)}`;
  }
  if (digits.startsWith('880') && digits.length >= 12) {
    return digits.slice(2, 13);
  }
  return digits.slice(0, 11);
}

export function isValidBdPhone(phone: string): boolean {
  return /^01[3-9]\d{8}$/.test(normalizeBdPhone(phone));
}

export function scoreToLevel(score: number): 'HIGH' | 'MEDIUM' | 'LOW' {
  if (score >= 85) return 'HIGH';
  if (score >= 60) return 'MEDIUM';
  return 'LOW';
}

const AREA_DIRECTORY: [RegExp, string, string, string][] = [
  [/mirpur\s*-?\s*(10|১০)|মিরপুর\s*-?\s*১০/i, 'Mirpur 10', 'Mirpur', 'Dhaka'],
  [/mirpur\s*-?\s*(11|12|1|2|6|7|১১|১২)|মিরপুর/i, 'Mirpur', 'Mirpur', 'Dhaka'],
  [/uttara\s*(?:sector|sec)?\s*\d*|উত্তরা/i, 'Uttara', 'Uttara West', 'Dhaka'],
  [/dhanmondi|ধানমন্ডি/i, 'Dhanmondi', 'Dhanmondi', 'Dhaka'],
  [/banani|বনানী/i, 'Banani', 'Banani', 'Dhaka'],
  [/gulshan|গুলশান/i, 'Gulshan', 'Gulshan', 'Dhaka'],
  [/mohammadpur|মোহাম্মদপুর/i, 'Mohammadpur', 'Mohammadpur', 'Dhaka'],
  [/badda|বাড্ডা/i, 'Badda', 'Badda', 'Dhaka'],
  [/savar|সাভার/i, 'Savar', 'Savar', 'Dhaka'],
  [/motijheel|মতিঝিল/i, 'Motijheel', 'Motijheel', 'Dhaka'],
  [/nasirabad|gec/i, 'Nasirabad', 'Panchlaish', 'Chattogram'],
  [/agrabad|আগ্রাবাদ/i, 'Agrabad', 'Double Mooring', 'Chattogram'],
  [/chattogram|chittagong|চট্টগ্রাম/i, 'Chattogram City', 'Kotwali', 'Chattogram'],
  [/zindabazar|জিন্দাবাজার/i, 'Zindabazar', 'Kotwali', 'Sylhet'],
  [/sylhet|সিলেট/i, 'Sylhet City', 'Kotwali', 'Sylhet'],
  [/rajshahi|রাজশাহী/i, 'Rajshahi Sadar', 'Boalia', 'Rajshahi'],
  [/khulna|খুলনা/i, 'Khulna Sadar', 'Khulna Sadar', 'Khulna'],
  [/gazipur|গাজীপুর/i, 'Gazipur Sadar', 'Gazipur Sadar', 'Gazipur'],
  [/narayanganj|নারায়ণগঞ্জ|নারায়ণগঞ্জ/i, 'Narayanganj Sadar', 'Narayanganj Sadar', 'Narayanganj'],
];

const LANDMARK_PATTERNS = [
  /(?:গোলচক্করের\s*পেছনে|মসজিদের\s*পাশে|স্কুলের\s*সামনে|বাজারের\s*কাছে)/i,
  /(?:near|behind|opposite|beside|next to)\s+[^,\n।]+/i,
  /(?:call before arrival|কল করে আসবেন|ফোন দিয়ে আসবেন)/i,
];

export function extractWithBanglaFallback(rawMessage: string): ExtractedAddressResult {
  const clean = rawMessage.trim();
  const normalized = toEnglishDigits(clean);
  let score = 40;

  // Extract primary + optional alternative BD phone numbers
  const phoneMatches = normalized.match(/(?:\+?88)?01[3-9]\d{2}[-\s]?\d{6}/g) || [];
  const uniquePhones = Array.from(
    new Set(phoneMatches.map((m) => normalizeBdPhone(m)).filter(isValidBdPhone)),
  );
  const customerPhone = uniquePhones[0] || '';
  const altPhone = uniquePhones[1] || '';
  if (customerPhone) score += 25;

  // Extract COD amount in BDT
  const codMatch =
    normalized.match(/(\d[\d,]{1,6})\s*(?:taka|tk|টাকা|bdt|৳)/i) ||
    normalized.match(/(?:cod|bill|টোটাল|total|বিল|৳)\s*[:=-]?\s*(\d[\d,]{1,6})/i);
  const codAmount = codMatch ? Number(codMatch[1].replace(/,/g, '')) : 0;
  if (codAmount > 0) score += 15;

  // Extract recipient name (labeled or conversational Bangla/English intro)
  let customerName = '';
  const labeledName = clean.match(
    /(?:নাম|আমার নাম|receiver|recipient|name)\s*[:：=-]?\s*([^\n,।.\d০-৯]{2,36})/i,
  );
  if (labeledName?.[1]) {
    customerName = labeledName[1]
      .replace(/\s+(?:ফোন|phone|mobile|মোবাইল|ঠিকানা|address).*$/i, '')
      .trim();
  } else {
    const conversational = clean.match(
      /(?:(?:theke|থেকে|ami|আমি)\s+)?([A-Za-z][A-Za-z.\s]{1,28}?)\s+(?:bolchi|বলছি)/i,
    );
    if (conversational?.[1]) {
      const candidate = conversational[1]
        .replace(/^(?:ami|আমি|ভাইয়া|ভাইয়া|ভাই)\s+/i, '')
        .split(/\b(?:theke|থেকে)\b/i)
        .pop()
        ?.trim();
      if (candidate) customerName = candidate;
    }
  }
  if (customerName) score += 10;

  // Area / Thana / District resolution
  let area = '';
  let thana = '';
  let district = 'Dhaka';
  for (const [pattern, matchedArea, matchedThana, matchedDistrict] of AREA_DIRECTORY) {
    if (pattern.test(clean)) {
      area = matchedArea;
      thana = matchedThana;
      district = matchedDistrict;
      score += 10;
      break;
    }
  }

  // Landmark extraction
  let landmark = '';
  for (const lp of LANDMARK_PATTERNS) {
    const lm = clean.match(lp);
    if (lm?.[0]) {
      landmark = lm[0].trim();
      break;
    }
  }

  // Full address extraction
  const addrSegment = clean.match(
    /(?:house|road|flat|floor|sector|block|bari|বাসা|রোড|এভিনিউ|ফ্ল্যাট|delivery location|location|ঠিকানা)\s*[:：=-]?[^।\n]*/i,
  );
  const fullAddress = addrSegment
    ? addrSegment[0]
        .replace(/^(?:delivery location|location|ঠিকানা)\s*[:：=-]?\s*/i, '')
        .trim()
    : clean.replace(/\n+/g, ', ').slice(0, 140);

  const boundedScore = Math.min(96, score);

  return {
    customerName: customerName || 'Customer Lead',
    customerPhone,
    altPhone,
    fullAddress,
    district,
    thana,
    area,
    landmark,
    codAmount,
    confidence: scoreToLevel(boundedScore),
    confidenceScore: boundedScore,
    engine: 'fallback',
    notes: 'Extracted via Bangla/Banglish smart parser',
  };
}
