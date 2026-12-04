// Fake data + a tiny rule-based "AI" parser for the New Order page.
// This will be replaced by the real /ai/extract API once the server is live.

export type PresetKey = 'mirpur' | 'chattogram' | 'banglish';

export type EntityKind = 'address' | 'name' | 'phone' | 'altPhone' | 'cod' | 'note';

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
  [/banani|বনানী/i, 'Banani', 'Banani', DISTRICT_HUBS[0]],
  [/gulshan|গুলশান/i, 'Gulshan', 'Gulshan', DISTRICT_HUBS[0]],
  [/mohammadpur|মোহাম্মদপুর/i, 'Mohammadpur', 'Mohammadpur', DISTRICT_HUBS[0]],
  [/badda|বাড্ডা/i, 'Badda', 'Badda', DISTRICT_HUBS[0]],
  [/bashundhara|বসুন্ধরা/i, 'Bashundhara R/A', 'Vatara', DISTRICT_HUBS[0]],
  [/rampura|রামপুরা/i, 'Rampura', 'Rampura', DISTRICT_HUBS[0]],
  [/jatrabari|যাত্রাবাড়ী/i, 'Jatrabari', 'Jatrabari', DISTRICT_HUBS[0]],
  [/motijheel|মতিঝিল/i, 'Motijheel', 'Motijheel', DISTRICT_HUBS[0]],
  [/farmgate|ফার্মগেট/i, 'Farmgate', 'Tejgaon', DISTRICT_HUBS[0]],
  [/tejgaon|তেজগাঁও/i, 'Tejgaon', 'Tejgaon', DISTRICT_HUBS[0]],
  [/savar|সাভার/i, 'Savar', 'Savar', DISTRICT_HUBS[0]],
  [/nasirabad/i, 'Nasirabad', 'Panchlaish', 'Chattogram'],
  [/agrabad|আগ্রাবাদ/i, 'Agrabad', 'Double Mooring', 'Chattogram'],
  [/chattogram|chittagong|চট্টগ্রাম/i, 'Chattogram City', 'Kotwali', 'Chattogram'],
  [/zindabazar|জিন্দাবাজার/i, 'Zindabazar', 'Kotwali', 'Sylhet'],
  [/sylhet|সিলেট/i, 'Sylhet City', 'Kotwali', 'Sylhet'],
  [/boalia|বোয়ালিয়া/i, 'Boalia', 'Boalia', 'Rajshahi'],
  [/rajshahi|রাজশাহী/i, 'Rajshahi City', 'Boalia', 'Rajshahi'],
  [/khulna|খুলনা/i, 'Khulna Sadar', 'Khulna Sadar', 'Khulna'],
  [/gazipur|গাজীপুর/i, 'Gazipur Sadar', 'Gazipur Sadar', 'Gazipur'],
  [/narayanganj|নারায়ণগঞ্জ/i, 'Narayanganj Sadar', 'Narayanganj Sadar', 'Narayanganj'],
];

const ALT_PHONE_CUE_RE =
  /(?:alternative|alt\b|secondary|backup|2nd|second|another|extra|বিকল্প|অন্য\s*(?:নাম্বার|নম্বর|ফোন)?|আরেক(?:টা|টি)|দ্বিতীয়|বন্ধ\s*থাকলে|না\s*পেলে|na\s*pele)/i;

const NON_ADDRESS_CLAUSE_RE =
  /^(?:(?:আমার\s*নাম|আমি|নাম|প্রাপক|amar\s*na+m|amr\s*na+m|my\s*name\s*is|i\s*am|i'm|this\s*is|ami|name|receiver|customer|ফোন|মোবাইল|phone|mobile|alternative|alt\b|secondary|বিকল্প|ক্যাশ|cash|cod|total\s*bill|bill|landmark|note|delivery\s*note|ল্যান্ডমার্ক|নোট|ডেলিভারি\s*নোট)\b)/i;

const ORDER_WANT_CLAUSE_RE =
  /(?:\b(?:lagbe|chai|nibo|order\s*korbo)\b|লাগবে|চাই|নিব)/i;

const ADDRESS_CUE_RE =
  /(?:বাসা|বাড়ি|রোড|ব্লক|সেক্টর|ফ্ল্যাট|তলা|বিল্ডিং|ভবন|ভিলা|মঞ্জিল|হাউজ|লেন|গলি|পাড়া|মহল্লা|সড়ক|স্ট্যান্ড|মোড়|বাজার|মার্কেট|গেট|প্লাজা|টাওয়ার|house|road|flat|floor|building|block|sector|lane|avenue|society|housing|stand|mor|more|bazar|market|gate|plaza|tower|villa|circle|point)/i;

const GREETING_PREFIX_RE =
  /^(?:হ্যালো|আসসালামু\s*আলাইকুম|সালামু\s*আলাইকুম|ভাইয়া|ভাই|আপু|দাদা|স্যার|bhaiya|bhai|apu|hello|hi|assalamu\s*alaikum)[,\s।:-]*/i;

const TIME_SCHEDULE_RE =
  /(?:সকাল|সকালে|দুপুর|দুপুরে|দুপুর\s*বেলা|বিকাল|বিকালে|বিকেল|বিকেলে|সন্ধ্যা|সন্ধ্যায়|রাত|রাতে|কালকে|আগামীকাল|আজকে|আজকেই|[0-9০-৯]+\s*টার?\s*(?:আগে|পরে|মধ্যে|দিকে)|\b(?:sokal|sokale|shokal|shokale|dupur|dupure|dupur\s*bela|bikal|bikale|bikel|bikele|sondha|shondha|shondhay|raat|rate|ratey|kalke|agamikal|ajke|ajkei|morning|noon|afternoon|evening|night|tonight|tomorrow|today)\b|\b\d{1,2}(?:[:.]\d{2})?\s*(?:am|pm)\b|\b\d{1,2}\s*tar\s*(?:age|pore|moddhe|dike)\b)/i;

const DELIVERY_ACTION_RE =
  /(?:ডেলিভারি|পার্সেল|অর্ডার|পাঠা|দিয়েন|দিবেন|দিতে|করবেন|আসবেন|লাগবে|যাবে|চাই|\b(?:delivery|deliver|parcel|order|patha\w*|diyen|diben|dite|korben|koro|ashben|asben|lagbe|jabe|send)\b)/i;

const DIRECT_DELIVERY_NOTE_RE =
  /(?:ডেলিভারি(?:টা|টি)?\s+.*?(?:দিয়েন|দিবেন|দিতে|করবেন|পাঠাবেন)|\bdelivery(?:\s*ta|\s*ti)?\s+.*?(?:diyen|diben|dite|korben|koro)\b|(?:আসার\s*আগে|ডেলিভারির?\s*আগে|নিচে\s*এসে|গেটে\s*এসে)?\s*(?:একটু\s*)?(?:কল|ফোন|নক)\s*(?:দিয়ে|করে|দিবেন|দিয়েন|করবেন)|\b(?:call|phone|knock|ring)\s+(?:before|prior|diye|kore|diben|diyen|korben)\b|(?:গার্ডের?\s*কাছে|সিকিউরিটির?\s*কাছে|রিসেপশনে|সাবধানে|ভঙ্গুর|জরুরি\s*লাগবে|তাড়াতাড়ি\s*পাঠাবেন)|\b(?:leave\s+with\s+(?:guard|security|reception)|guard\s*er\s*kache|urgent(?:\s*lagbe|\s*delivery)?|fragile|handle\s+with\s+care|(?:kindly|please)\s+send\s+by\s+\S+)\b)/i;

const NAME_FORBIDDEN_WORDS_RE =
  /\b(?:theke|thake|ekta|duita|tinta|kono|ektu|lagbe|chai|nibo|kinte|order|parcel|delivery|taka|bosta|piece|pcs|saree|dress|shirt|pant|panjabi|pathate|bolchi|dhaka)\b|(?:থেকে|একটা|দুইটা|লাগবে|চাই|নিব|অর্ডার|পার্সেল|ডেলিভারি|টাকা|বস্তা|পাঠাতে|ঢাকা)/i;

function extractRecipientName(raw: string): string {
  // Tier 1: Explicit name labels (Bangla, Banglish, English)
  const explicitMatch = raw.match(
    /(?:আমার\s*নাম|amar\s*na+m|amr\s*(?:na+m|name)|my\s*name\s*is|প্রাপক|receiver|recipient|customer|নাম|name)\s*(?:হলো|হচ্ছে|is|:|：|-)?\s*([^\n,।.!?;0-9০-৯]{2,45})/i,
  );
  if (explicitMatch?.[1]) {
    const cleaned = explicitMatch[1]
      .replace(
        /\s+(?:(?:ফোন|মোবাইল|নাম্বার|নম্বর|ঠিকানা|ক্যাশ|বলছি|বলছিলাম|ল্যান্ডমার্ক|নোট)(?=$|\s|[,.।!?])|(?:phone|mobile|mob|call|address|cash|cod|landmark|note|alternative|alt|bolchi|bolchilam)\b).*$/i,
        '',
      )
      .trim();
    if (cleaned) return cleaned;
  }

  // Tier 2: Conversational self-introduction ("ami Nazmus Sakib", "আমি নাজমুস সাকিব বলছি")
  const selfIntroRegex =
    /(?:^|[।\n!?]\s*|\.(?!\d)\s*|,\s*)(?:(?:হ্যালো|আসসালামু\s*আলাইকুম|সালামু\s*আলাইকুম|ভাইয়া|ভাই|আপু|দাদা|hello|hi|assalamu\s*alaikum|bhaiya|bhai|apu)[,\s]+)*(?:আমি|ami|i\s+am|i'm|this\s+is)\s+([^\n,।.!?;0-9০-৯]{2,40})/gi;

  for (const m of raw.matchAll(selfIntroRegex)) {
    const rawCandidate = m[1];
    if (!rawCandidate) continue;
    const candidate = rawCandidate
      .replace(
        /\s+(?:(?:বলছি|বলছিলাম|বলতেছি)(?=$|\s|[,.।!?])|(?:bolchi|bolchilam|boltesi|speaking|here)\b).*$/i,
        '',
      )
      .trim();
    if (!candidate) continue;
    if (candidate.split(/\s+/).length > 4) continue;
    if (NAME_FORBIDDEN_WORDS_RE.test(candidate)) continue;
    if (AREA_LOOKUP.some(([pattern]) => pattern.test(candidate))) continue;
    return candidate;
  }

  return '';
}

export function parseCustomerMessage(raw: string, preset?: PresetKey | null): ParseResult {
  if (preset && PRESET_MESSAGES[preset].text === raw) {
    return PRESET_RESULTS[preset];
  }

  const entities: ParsedEntity[] = [];
  const fields: CourierFields = { ...EMPTY_FIELDS };
  let score = 40;

  // 1. Phones: detect primary and alternative numbers (Bangla or English digits)
  const phoneRegex =
    /(?<![0-9০-৯])(?:\+?[8৮]{2}[\s-]?)?[0০][1১][3-9৩-৯](?:[\s-]?[0-9০-৯]){8}(?![0-9০-৯])/g;
  const seenPhones = new Set<string>();
  const phoneItems: { raw: string; clean: string; isExplicitAlt: boolean }[] = [];

  for (const match of raw.matchAll(phoneRegex)) {
    const rawMatch = match[0];
    const clean = toEnglishDigits(rawMatch).replace(/\D/g, '').replace(/^88/, '');
    if (!/^01[3-9]\d{8}$/.test(clean) || seenPhones.has(clean)) continue;
    seenPhones.add(clean);
    const startIdx = match.index ?? 0;
    const lookback = raw.slice(Math.max(0, startIdx - 38), startIdx);
    phoneItems.push({
      raw: rawMatch,
      clean,
      isExplicitAlt: ALT_PHONE_CUE_RE.test(lookback),
    });
  }

  const primaryPhone = phoneItems.find((item) => !item.isExplicitAlt) ?? phoneItems[0];
  const altPhone =
    phoneItems.find((item) => item.clean !== primaryPhone?.clean && item.isExplicitAlt) ??
    phoneItems.find((item) => item.clean !== primaryPhone?.clean);

  if (primaryPhone) {
    fields.phone = primaryPhone.clean;
    entities.push({ kind: 'phone', match: primaryPhone.raw, label: formatPhone(primaryPhone.clean) });
    score += 20;
  }
  if (altPhone) {
    fields.altPhone = altPhone.clean;
    entities.push({
      kind: 'altPhone',
      match: altPhone.raw,
      label: `Alt: ${formatPhone(altPhone.clean)}`,
    });
    score += 5;
  }

  // 2. COD amount
  const codMatch =
    raw.match(/([0-9০-৯][0-9০-৯,]{1,6})\s*(?:taka|tk\b|টাকা|৳|bdt)/i) ||
    raw.match(
      /(?:ক্যাশ\s*অন\s*ডেলিভারি|cash\s*on\s*delivery|cod|total\s*bill|bill|মূল্য|দাম|৳)\s*[:：\-]?\s*([0-9০-৯][0-9০-৯,]{1,6})/i,
    );
  if (codMatch) {
    fields.cod = formatTaka(codMatch[1]);
    entities.push({ kind: 'cod', match: codMatch[1], label: `৳${fields.cod}` });
    score += 15;
  }

  // 3. Recipient name
  const detectedName = extractRecipientName(raw);
  if (detectedName) {
    fields.recipientName = detectedName;
    entities.push({ kind: 'name', match: detectedName });
    score += 15;
  }

  // 4. Area / Thana / District + Full Delivery Address
  let areaMatchRaw = '';
  for (const [pattern, area, thana, district] of AREA_LOOKUP) {
    const m = raw.match(pattern);
    if (m) {
      fields.area = area;
      fields.thana = thana;
      fields.district = district;
      areaMatchRaw = m[0];
      score += 10;
      break;
    }
  }

  let addressEntitySpan = '';
  const labeledAddrMatch = raw.match(
    /(?:ডেলিভারি\s*ঠিকানা|ঠিকানা|delivery\s*(?:location|address|to)|address|location)\s*[:：\-]?\s*([^\n।!?]+?)(?=(?:\.(?!\d)|[।\n!?]|,\s*(?:নাম|name|receiver|ফোন|মোবাইল|phone|mobile|ক্যাশ|cash|cod|total|bill|landmark|note|alt)|$))/i,
  );

  if (labeledAddrMatch?.[1]) {
    const cleaned = labeledAddrMatch[1].trim();
    fields.fullAddress = cleaned;
    addressEntitySpan = cleaned;
  } else {
    const sentences = raw
      .split(/(?:[।\n!?]+|\.(?!\d))/)
      .map((s) => s.trim())
      .filter(Boolean);

    const addrSentence = sentences.find(
      (s) =>
        (ADDRESS_CUE_RE.test(s) || (areaMatchRaw && s.includes(areaMatchRaw))) &&
        !/^(?:নাম|name|receiver|landmark|note|alternative|alt\b)/i.test(s),
    );

    if (addrSentence) {
      const filteredClauses = addrSentence
        .replace(GREETING_PREFIX_RE, '')
        .split(',')
        .map((c) => c.trim())
        .filter((c) => {
          if (!c || NON_ADDRESS_CLAUSE_RE.test(c) || /[0০][1১][3-9৩-৯]/.test(c)) {
            return false;
          }
          const hasLocationSignal =
            ADDRESS_CUE_RE.test(c) || Boolean(areaMatchRaw && c.includes(areaMatchRaw));
          if (ORDER_WANT_CLAUSE_RE.test(c) && !hasLocationSignal) {
            return false;
          }
          if (fields.recipientName && c.includes(fields.recipientName) && !hasLocationSignal) {
            return false;
          }
          return true;
        })
        .map((c) =>
          c
            .replace(
              /^(?:(?:আর|এবং|r|ar|and)\s+)?(?:parcel(?:\s*ta|\s*ti)?|order(?:\s*ta|\s*ti)?|পার্সেল(?:টা|টি)?|অর্ডার(?:টা|টি)?|ডেলিভারি(?:টা|টি)?)\s+/i,
              '',
            )
            .replace(
              /\s+(?:(?:এ|তে|য়|a|e|te)\s+)?(?:পাঠাতে\s*হবে|পাঠাবেন|পাঠায়েন|পাঠিয়ে\s*দিয়েন|দিতে\s*হবে|ডেলিভারি\s*(?:হবে|দিবেন|দিয়েন|করবেন)|pathate\s*hobe|pathaben|pathayen|pathiye\s*diyen|dite\s*hobe|deliver\s*korben|delivery\s*(?:hobe|diben|diyen))$/i,
              '',
            )
            .trim(),
        )
        .filter(Boolean);
      const candidate = filteredClauses.join(', ').trim();
      if (candidate) {
        fields.fullAddress = candidate;
        addressEntitySpan = raw.includes(candidate) ? candidate : areaMatchRaw;
      }
    }
  }

  if (!fields.fullAddress) {
    fields.fullAddress = fields.area;
  }
  if (!addressEntitySpan) {
    addressEntitySpan = areaMatchRaw;
  }
  if (addressEntitySpan) {
    entities.push({
      kind: 'address',
      match: addressEntitySpan,
      label: addressEntitySpan,
    });
  }

  // 5. Landmarks & Delivery Notes (explicit labels, physical landmarks, and conversational notes)
  const landmarkAndNotes: string[] = [];
  const noteEntities: string[] = [];

  const pushUniqueNote = (text: string, addAsEntity: boolean) => {
    const cleaned = text.trim();
    if (!cleaned) return;
    const lower = cleaned.toLowerCase();
    const alreadyInList = landmarkAndNotes.some(
      (item) => item.toLowerCase().includes(lower) || lower.includes(item.toLowerCase()),
    );
    if (!alreadyInList) {
      landmarkAndNotes.push(cleaned);
    }
    if (addAsEntity && !noteEntities.some((n) => n.toLowerCase() === lower)) {
      noteEntities.push(cleaned);
    }
  };

  // 5a. Explicit labeled Landmark / Delivery Note
  const explicitNoteRegex =
    /(?:delivery\s*notes?|special\s*notes?|rider\s*notes?|landmarks?|instructions?|notes?|n\.?b\.?|ল্যান্ডমার্ক|ডেলিভারি\s*নোট|বিশেষ\s*দ্রষ্টব্য|নির্দেশনা|নোট)\s*[:：\-]\s*([^\n।!?]+?)(?=(?:\.(?!\d)|[।\n!?]|,\s*(?:alternative|alt\b|secondary|ফোন|phone|mobile|নাম|name|ক্যাশ|cod)\b|$))/gi;
  for (const m of raw.matchAll(explicitNoteRegex)) {
    const val = m[1]?.trim();
    if (val) {
      pushUniqueNote(val, true);
    }
  }

  // 5b. Physical landmarks embedded in text
  const bnLandmarkMatch =
    raw.match(/([\u0980-\u09FF]{3,}(?:ের|র)\s+(?:পাশে|পেছনে|পিছনে|সামনে|বিপরীতে|অপোজিটে|মোড়ে|কাছে))/) ||
    raw.match(/([\u0980-\u09FFa-zA-Z0-9-]+(?:\s+[\u0980-\u09FFa-zA-Z0-9-]+){0,1}\s+এর\s+(?:পাশে|পেছনে|পিছনে|সামনে|বিপরীতে|কাছে))/);
  const enLandmarkMatch =
    raw.match(
      /\b((?:near|beside|behind|opposite|next\s+to|in\s+front\s+of)\s+[A-Za-z0-9\s'-]{3,30}?)(?=(?:[,.।\n!?]|$|\s+(?:house|road|flat|sector|block|receiver|name|phone|mobile|cash|cod)))/i,
    ) ||
    raw.match(/\b([A-Za-z0-9]+(?:\s+[A-Za-z0-9]+){0,1}\s+(?:er\s+)?(?:pashe|pechone|pichone|samne|shamne))\b/i);

  const physicalLandmark = (bnLandmarkMatch?.[1] || enLandmarkMatch?.[1] || '').trim();
  if (physicalLandmark) {
    const insideAddress = Boolean(addressEntitySpan && addressEntitySpan.includes(physicalLandmark));
    if (!landmarkAndNotes.some((item) => item.toLowerCase() === physicalLandmark.toLowerCase())) {
      landmarkAndNotes.unshift(physicalLandmark);
    }
    if (!insideAddress) {
      noteEntities.push(physicalLandmark);
    }
  }

  // 5c. Unlabeled conversational delivery notes (e.g. "delivery ta dupur bela dite", "call before delivery")
  const rawClauses = raw.split(/(?:[।\n!?]+|\.(?!\d)|,)/);
  for (const rawClause of rawClauses) {
    const trimmed = rawClause.trim();
    if (!trimmed || /[0০][1১][3-9৩-৯]/.test(trimmed)) continue;
    if (
      /^(?:delivery\s*notes?|special\s*notes?|rider\s*notes?|landmarks?|instructions?|notes?|n\.?b\.?|ল্যান্ডমার্ক|ডেলিভারি\s*নোট|বিশেষ\s*দ্রষ্টব্য|নির্দেশনা|নোট)\s*[:：\-]/i.test(
        trimmed,
      )
    ) {
      continue;
    }

    const cleanedClause = trimmed
      .replace(/^(?:আর|এবং|প্লিজ|দয়া\s*করে|ভাইয়া|ভাই|আপু|please|kindly|and|plz|r|ar)\s+/i, '')
      .trim();
    if (!cleanedClause) continue;
    if (fields.fullAddress && cleanedClause.includes(fields.fullAddress)) continue;

    const isTimingNote = TIME_SCHEDULE_RE.test(cleanedClause) && DELIVERY_ACTION_RE.test(cleanedClause);
    const isDirectInstruction = DIRECT_DELIVERY_NOTE_RE.test(cleanedClause);

    if (!isTimingNote && !isDirectInstruction) continue;

    const idx = raw.indexOf(trimmed);
    const endsWithQuestion = idx >= 0 && raw[idx + trimmed.length] === '?';
    if (endsWithQuestion && noteEntities.length > 0 && !isDirectInstruction) {
      continue;
    }

    pushUniqueNote(cleanedClause, true);
  }

  fields.landmark = landmarkAndNotes.join(' • ');
  for (const note of noteEntities) {
    entities.push({ kind: 'note', match: note });
  }
  if (fields.landmark) {
    score += 5;
  }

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
    noteDetected: 'Note Detected',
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
    noteDetected: 'নোট শনাক্ত',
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
