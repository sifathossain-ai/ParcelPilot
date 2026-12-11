'use client';

import AppIcon from '@/components/ui/AppIcon';
import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import DashboardTopbar from '@/components/dashboard/DashboardTopbar';
import CustomerMessagePanel from '@/components/new-order/CustomerMessagePanel';
import { ResultTabs, ResultView, ScanningPreview } from '@/components/new-order/ResultTabs';
import ParsedEntityHighlights from '@/components/new-order/ParsedEntityHighlights';
import StructuredCourierForm, { FieldErrors } from '@/components/new-order/StructuredCourierForm';
import { AuthUser, clearAuthSession, getStoredUser } from '@/lib/auth';
import {
  createOrderApi,
  extractAddressApi,
  hasRealAuthToken,
} from '@/lib/orders';
import { DashboardNavKey } from '@/data/dashboardMock';
import {
  CourierFields,
  DISTRICT_HUBS,
  EMPTY_FIELDS,
  NEW_ORDER_COPY,
  ParseResult,
  PRESET_MESSAGES,
  PresetKey,
  detectOperator,
  formatPhone,
  parseCustomerMessage,
} from '@/data/newOrderMock';

const DRAFT_ORDERS_KEY = 'parcelpilot_draft_orders';
const DEFAULT_PRESET: PresetKey = 'mirpur';

type SaveState = 'idle' | 'saving' | 'saved';

function matchDistrictHub(rawDistrict?: string): string {
  if (!rawDistrict) return DISTRICT_HUBS[0];
  const lower = rawDistrict.toLowerCase();
  if (lower.includes('dhaka')) return DISTRICT_HUBS[0];
  if (lower.includes('chattogram') || lower.includes('chittagong')) return 'Chattogram';
  const exact = DISTRICT_HUBS.find((hub) =>
    hub.toLowerCase().includes(lower.trim()),
  );
  return exact || DISTRICT_HUBS[0];
}

export default function NewOrderPage() {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const timers = useRef<number[]>([]);

  const [user, setUser] = useState<AuthUser | null>(null);
  const [lang, setLang] = useState<'EN' | 'BN'>('EN');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Start with the Mirpur sample so the page looks clean on load.
  const initial = parseCustomerMessage(PRESET_MESSAGES[DEFAULT_PRESET].text, DEFAULT_PRESET);
  const [message, setMessage] = useState(PRESET_MESSAGES[DEFAULT_PRESET].text);
  const [activePreset, setActivePreset] = useState<PresetKey | null>(DEFAULT_PRESET);
  const [parsed, setParsed] = useState<ParseResult | null>(initial);
  const [parsedSource, setParsedSource] = useState(PRESET_MESSAGES[DEFAULT_PRESET].text);
  const [fields, setFields] = useState<CourierFields>(initial.fields);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [view, setView] = useState<ResultView>('result');
  const [isParsing, setIsParsing] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const t = NEW_ORDER_COPY[lang];

  useEffect(() => {
    const timer = window.setTimeout(() => setUser(getStoredUser()), 0);
    const pending = timers.current;
    return () => {
      window.clearTimeout(timer);
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    later(() => setToast(null), 2800);
  };

  const runParse = async (text: string, preset: PresetKey | null) => {
    if (!text.trim()) return;
    setIsParsing(true);
    setView('scanning');

    const localFallback = parseCustomerMessage(text, preset);

    if (hasRealAuthToken()) {
      try {
        const aiResult = await extractAddressApi(text);
        const formattedCod = aiResult.codAmount
          ? Number(aiResult.codAmount).toLocaleString('en-US')
          : localFallback.fields.cod;

        const mergedFields: CourierFields = {
          recipientName: aiResult.customerName || localFallback.fields.recipientName,
          phone: aiResult.customerPhone || localFallback.fields.phone,
          altPhone: aiResult.altPhone || localFallback.fields.altPhone,
          landmark: aiResult.landmark || localFallback.fields.landmark,
          fullAddress: aiResult.fullAddress || localFallback.fields.fullAddress,
          area: aiResult.area || localFallback.fields.area,
          thana: aiResult.thana || localFallback.fields.thana,
          district: matchDistrictHub(aiResult.district || localFallback.fields.district),
          cod: formattedCod,
        };

        const entities = [...localFallback.entities];
        if (mergedFields.phone && !entities.some((e) => e.kind === 'phone')) {
          entities.push({
            kind: 'phone',
            match: mergedFields.phone,
            label: formatPhone(mergedFields.phone),
          });
        }

        setParsed({
          entities,
          fields: mergedFields,
          confidence: aiResult.confidenceScore || localFallback.confidence,
        });
        setParsedSource(text);
        setFields(mergedFields);
        setErrors({});
        setSaveState('idle');
        setIsParsing(false);
        setView('result');
        if (aiResult.engine === 'gemini') {
          showToast('success', 'Extracted with Gemini AI');
        }
        return;
      } catch {
        // Gracefully fall back to local parser if backend is offline or unauthenticated
      }
    }

    later(() => {
      setParsed(localFallback);
      setParsedSource(text);
      setFields(localFallback.fields);
      setErrors({});
      setSaveState('idle');
      setIsParsing(false);
      setView('result');
    }, 500);
  };

  const handlePreset = (key: PresetKey) => {
    const text = PRESET_MESSAGES[key].text;
    setMessage(text);
    setActivePreset(key);
    void runParse(text, key);
  };

  const handleMessageChange = (value: string) => {
    setMessage(value);
    if (activePreset && PRESET_MESSAGES[activePreset].text !== value) {
      setActivePreset(null);
    }
  };

  const handleClear = () => {
    setMessage('');
    setActivePreset(null);
    textareaRef.current?.focus();
  };

  const handleDiscard = () => {
    setMessage('');
    setActivePreset(null);
    setParsed(null);
    setParsedSource('');
    setFields(EMPTY_FIELDS);
    setErrors({});
    setSaveState('idle');
    setView('result');
    textareaRef.current?.focus();
  };

  const handleFieldChange = (key: keyof CourierFields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (saveState === 'saved') setSaveState('idle');
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (fields.recipientName.trim().length < 2) next.recipientName = t.required;
    if (!fields.phone) next.phone = t.required;
    else if (!detectOperator(fields.phone)) next.phone = `${t.invalid} (01XXXXXXXXX)`;
    if (fields.altPhone && !detectOperator(fields.altPhone)) next.altPhone = `${t.invalid} (01XXXXXXXXX)`;
    if (fields.fullAddress.trim().length < 5) next.fullAddress = t.required;
    if (!fields.thana.trim()) next.thana = t.required;
    const cod = Number(fields.cod.replace(/,/g, ''));
    if (fields.cod === '' || Number.isNaN(cod)) next.cod = t.required;
    return next;
  };

  const handleSave = async () => {
    if (saveState === 'saving') return;
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      showToast('error', t.fixErrors);
      return;
    }

    setSaveState('saving');
    const codNumeric = Number(fields.cod.replace(/,/g, '')) || 0;
    const cleanDistrict = fields.district.split('(')[0].trim();

    if (hasRealAuthToken()) {
      try {
        await createOrderApi({
          rawMessage: parsedSource || message,
          customerName: fields.recipientName.trim(),
          customerPhone: fields.phone.trim(),
          fullAddress: fields.fullAddress.trim(),
          thana: fields.thana.trim(),
          district: cleanDistrict,
          area: fields.area.trim(),
          landmark: fields.landmark.trim(),
          codAmount: codNumeric,
          aiConfidence: String(parsed?.confidence ?? 95),
        });
        setSaveState('saved');
        showToast('success', t.savedToast);
        router.push('/dashboard/orders');
        return;
      } catch {
        // Fall through to local draft fallback if server is temporarily unreachable
      }
    }

    try {
      const existing = JSON.parse(localStorage.getItem(DRAFT_ORDERS_KEY) || '[]');
      const order = {
        id: `PP-${Date.now().toString().slice(-6)}`,
        ...fields,
        codAmount: codNumeric,
        confidence: parsed?.confidence ?? 95,
        rawMessage: parsedSource || message,
        status: 'READY_TO_BOOK',
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem(DRAFT_ORDERS_KEY, JSON.stringify([order, ...existing]));
    } catch {
      // ignore storage errors in demo mode
    }
    setSaveState('saved');
    showToast('success', t.savedToast);
    router.push('/dashboard/orders');
  };

  const handleNav = (nav: DashboardNavKey) => {
    if (nav === 'new-order') return;
    if (nav === 'orders') {
      router.push('/dashboard/orders');
      return;
    }
    if (nav === 'courier-bookings') {
      router.push('/dashboard/courier-bookings');
      return;
    }
    if (nav === 'settings') {
      router.push('/dashboard/settings');
      return;
    }
    router.push('/dashboard');
  };

  const handleLogout = () => {
    clearAuthSession();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] antialiased">
      <DashboardSidebar
        activeNav="new-order"
        onSelectNav={handleNav}
        user={user}
        onLogout={handleLogout}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="lg:pl-[260px]">
        <DashboardTopbar
          lang={lang}
          onChangeLang={setLang}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenNewOrder={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            textareaRef.current?.focus();
          }}
          onOpenMobileMenu={() => setMobileNavOpen(true)}
          onSelectNav={handleNav}
          user={user}
          onLogout={handleLogout}
        />

        <main className={`w-full pt-16 ${lang === 'BN' ? 'font-bangla' : ''}`}>
          <div className="px-4 sm:px-6 lg:px-8 py-6">
            {/* Page header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <div className="flex flex-col gap-1">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#dce9ff] text-[#006d32] text-[12px] font-semibold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00d166] animate-pulse" />
                    {t.badge}
                  </span>
                </div>
                <h1 className="text-[26px] sm:text-[32px] leading-tight font-bold tracking-tight text-[#0b1c30]">
                  {t.title}
                </h1>
                <p className="text-[14px] text-[#565e74] mt-0.5 max-w-3xl">{t.subtitle}</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#eff4ff] border border-[#bbcbb9]/30 self-start lg:self-auto">
                <AppIcon name="verified" className="text-[#006d32] text-[18px]" />
                <span className="text-[13px] font-semibold">{t.courierReady}</span>
              </div>
            </div>

            {/* Two panel workspace */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              <section className="xl:col-span-5 flex flex-col gap-4 xl:sticky xl:top-22">
                <CustomerMessagePanel
                  t={t}
                  message={message}
                  activePreset={activePreset}
                  isParsing={isParsing}
                  onChange={handleMessageChange}
                  onPreset={handlePreset}
                  onClear={handleClear}
                  onParse={() => void runParse(message, activePreset)}
                  textareaRef={textareaRef}
                />
              </section>

              <section className="xl:col-span-7 flex flex-col gap-4">
                <ResultTabs
                  t={t}
                  view={view}
                  onChangeView={setView}
                  confidence={parsed ? parsed.confidence : null}
                />

                {view === 'scanning' ? (
                  <ScanningPreview t={t} />
                ) : (
                  <div className="flex flex-col gap-4">
                    <ParsedEntityHighlights
                      t={t}
                      sourceText={parsedSource}
                      entities={parsed?.entities ?? []}
                    />
                    <StructuredCourierForm
                      t={t}
                      fields={fields}
                      errors={errors}
                      onChange={handleFieldChange}
                    />

                    {/* Action dock */}
                    <div className="bg-white rounded-xl p-4 shadow-md border border-[#bbcbb9]/20 flex items-center justify-between gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={handleDiscard}
                        className="px-4 py-2.5 rounded-lg text-[13px] font-semibold text-[#565e74] hover:text-[#ba1a1a] hover:bg-[#ffdad6]/40 transition-colors cursor-pointer"
                      >
                        {t.discard}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleSave()}
                        disabled={saveState === 'saving'}
                        className={`ml-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-[13px] font-semibold text-white shadow-sm transition-all cursor-pointer active:scale-95 disabled:cursor-wait ${
                          saveState === 'saved' ? 'bg-[#005324]' : 'bg-[#006d32] hover:brightness-110'
                        }`}
                      >
                        <AppIcon
                          name={saveState === 'saving' ? 'sync' : saveState === 'saved' ? 'task_alt' : 'check_circle'}
                          className={`text-[20px] ${
                            saveState === 'saving' ? 'animate-spin' : ''
                          }`}
                        />
                        <span>
                          {saveState === 'saving' ? t.saving : saveState === 'saved' ? t.saved : t.save}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </section>
            </div>
          </div>
        </main>
      </div>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-[60] flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl text-[13px] font-semibold ${
            toast.type === 'success' ? 'bg-[#0b1c30] text-white' : 'bg-[#ba1a1a] text-white'
          }`}
        >
          <AppIcon name={toast.type === 'success' ? 'check_circle' : 'error'} className="text-[18px]" />
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
