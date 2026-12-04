export type SettingsTabKey = 'courier' | 'shop' | 'team';

export interface SteadfastSettings {
  apiKey: string;
  secretKey: string;
  pickupHub: string;
  defaultCourier: 'steadfast' | 'pathao' | 'redx';
  currency: string;
  languageMode: string;
}

export interface ShopProfileSettings {
  shopName: string;
  ownerName: string;
  businessPhone: string;
  facebookPageUrl: string;
  tradeLicenseNo: string;
  returnAddress: string;
  kycStatus: 'Verified' | 'Pending';
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Dispatch Lead' | 'Courier Ops';
  status: 'Active' | 'Invited';
}

export const PICKUP_HUBS = [
  'Dhaka North Hub - Mirpur 10 (Station #402)',
  'Dhaka South Hub - Dhanmondi 27',
  'Dhaka Central Hub - Motijheel Commercial Area',
  'Chattogram Port Hub - Agrabad',
  'Sylhet Central Warehouse - Zindabazar',
];

export const DEFAULT_STEADFAST_SETTINGS: SteadfastSettings = {
  apiKey: 'st_live_948f1029c4811a41f8',
  secretKey: 'sec_tok_847192bd8902ff7a18bda9274',
  pickupHub: PICKUP_HUBS[0],
  defaultCourier: 'steadfast',
  currency: '৳ (BDT)',
  languageMode: 'Bilingual Engine',
};

export const DEFAULT_SHOP_PROFILE: ShopProfileSettings = {
  shopName: 'Dhaka Trends & Co.',
  ownerName: 'Sifat Hossain',
  businessPhone: '+880 1712-445566',
  facebookPageUrl: 'https://facebook.com/dhakatrendsco',
  tradeLicenseNo: 'TRAD/DSCC/048291/2025',
  returnAddress: 'House 18, Road 4, Block C, Mirpur 10, Dhaka 1216',
  kycStatus: 'Verified',
};

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Sifat Hossain',
    email: 'sifathossain.tech3@gmail.com',
    role: 'Owner',
    status: 'Active',
  },
  {
    id: 'tm-2',
    name: 'Nazmus Sakib',
    email: 'n.sakib.swe@gmail.com',
    role: 'Dispatch Lead',
    status: 'Active',
  },
  {
    id: 'tm-3',
    name: 'Sabikun Nahar Mukta',
    email: 'sabikunnahar2162@gmail.com',
    role: 'Courier Ops',
    status: 'Active',
  },
];

export const SETTINGS_COPY = {
  EN: {
    systemConfig: 'System Config',
    buildVersion: 'Build v2.4.1 (BDT Regulated)',
    title: 'Settings',
    subtitle:
      'Manage shop profile, Steadfast API credentials, automated messages, and team preferences.',
    operational: 'All Systems Operational',
    tabCourier: 'Courier Integration (Steadfast)',
    tabShop: 'Shop Profile & KYC',
    tabTeam: 'Team & Security',
    gatewayTitle: 'Steadfast API Gateway',
    gatewaySubtitle: 'Real-time webhook parcel creation & tracking pipeline',
    connectedPill: 'Connected & Operational',
    apiKeyLabel: 'API Key',
    secretKeyLabel: 'Secret Key / Bearer Token',
    regenerateLink: 'Regenerate in Steadfast Panel',
    pickupHubLabel: 'Sender Warehouse Thana / Pickup Hub',
    pickupHubHint:
      'Designates primary dispatch rider pick-up zone for bulk batching.',
    aesTitle: 'AES-256 Cloud Vault Encryption',
    aesDesc:
      'Credentials are encrypted with AES-256 according to Bangladesh ICT security guidelines. API calls are authenticated per transaction.',
    testConn: 'Test Connection',
    verifyingConn: 'Verifying with Steadfast...',
    connOk: '✓ Steadfast Endpoint 200 OK',
    updateCreds: 'Update Credentials',
    prefsTitle: 'Preferences & Regional Defaults',
    defaultCourier: 'Default Courier',
    courierSub: 'Preferred 24h Metro delivery',
    currencyDisplay: 'Currency Display',
    currencySub: 'Bangladeshi Taka standard',
    languageMode: 'Language / AI Mode',
    languageSub: 'Auto phonetic address matching',
    unsavedText: 'Unsaved changes in',
    syncedText: 'All preferences synced for',
    discard: 'Discard Changes',
    save: 'Save Settings',
    toastSaved: 'Settings successfully verified and updated.',
    toastDiscarded: 'Reverted unsaved changes.',
    toastRegenerate: 'Open merchant.steadfast.com.bd to rotate live keys.',
  },
  BN: {
    systemConfig: 'সিস্টেম কনফিগ',
    buildVersion: 'বিল্ড v2.4.1 (BDT রেগুলেটেড)',
    title: 'সেটিংস',
    subtitle:
      'শপ প্রোফাইল, স্টেডফাস্ট API ক্রেডেনশিয়াল, অটোমেটেড মেসেজ এবং টিম প্রিফারেন্স ম্যানেজ করুন।',
    operational: 'সব সিস্টেম সচল রয়েছে',
    tabCourier: 'কুরিয়ার ইন্টিগ্রেশন (স্টেডফাস্ট)',
    tabShop: 'শপ প্রোফাইল ও KYC',
    tabTeam: 'টিম ও সিকিউরিটি',
    gatewayTitle: 'স্টেডফাস্ট API গেটওয়ে',
    gatewaySubtitle: 'রিয়েল-টাইম ওয়েবহুক পার্সেল তৈরি ও ট্র্যাকিং পাইপলাইন',
    connectedPill: 'সংযুক্ত ও সচল',
    apiKeyLabel: 'API কী (Key)',
    secretKeyLabel: 'সিক্রেট কী / বিয়ারার টোকেন',
    regenerateLink: 'স্টেডফাস্ট প্যানেল থেকে রিজেনারেট করুন',
    pickupHubLabel: 'সেন্ডার ওয়্যারহাউস থানা / পিকআপ হাব',
    pickupHubHint:
      'বাল্ক ব্যাচিংয়ের জন্য প্রাথমিক রাইডার পিকআপ জোন নির্ধারণ করে।',
    aesTitle: 'AES-256 ক্লাউড ভল্ট এনক্রিপশন',
    aesDesc:
      'বাংলাদেশ ICT নিরাপত্তা নির্দেশিকা অনুযায়ী ক্রেডেনশিয়াল AES-256 দ্বারা এনক্রিপ্ট করা হয়।',
    testConn: 'কানেকশন টেস্ট করুন',
    verifyingConn: 'স্টেডফাস্টের সাথে যাচাই হচ্ছে...',
    connOk: '✓ স্টেডফাস্ট এন্ডপয়েন্ট ২০০ OK',
    updateCreds: 'ক্রেডেনশিয়াল আপডেট করুন',
    prefsTitle: 'প্রিফারেন্স ও আঞ্চলিক ডিফল্ট',
    defaultCourier: 'ডিফল্ট কুরিয়ার',
    courierSub: 'দ্রুত ২৪ ঘণ্টার মেট্রো ডেলিভারি',
    currencyDisplay: 'মুদ্রা প্রদর্শন',
    currencySub: 'বাংলাদেশি টাকা (BDT) স্ট্যান্ডার্ড',
    languageMode: 'ভাষা / AI মোড',
    languageSub: 'স্বয়ংক্রিয় ফোনেটিক ঠিকানা ম্যাচিং',
    unsavedText: 'অসংরক্ষিত পরিবর্তন রয়েছে:',
    syncedText: 'সব সেটিংস সংরক্ষিত রয়েছে:',
    discard: 'পরিবর্তন বাতিল',
    save: 'সেটিংস সেভ করুন',
    toastSaved: 'সেটিংস সফলভাবে যাচাই ও আপডেট হয়েছে।',
    toastDiscarded: 'অসংরক্ষিত পরিবর্তন বাতিল করা হয়েছে।',
    toastRegenerate: 'নতুন কী নিতে merchant.steadfast.com.bd ওপেন করুন।',
  },
} as const;

export type SettingsCopy = Record<keyof (typeof SETTINGS_COPY)['EN'], string>;
