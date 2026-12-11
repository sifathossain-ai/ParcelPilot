'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import AppIcon from '@/components/ui/AppIcon';
import PublicNavbar from '@/components/layout/PublicNavbar';
import { getStoredUser } from '@/lib/auth';
import { LANDING_COPY } from '@/data/landingTranslations';

export default function LandingPage() {
  const [lang, setLang] = useState<'EN' | 'BN'>('EN');
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('parcelpilot_token');
      const user = getStoredUser();
      setIsAuthenticated(Boolean(token || user));
    };
    const rafId = window.requestAnimationFrame(checkAuth);
    window.addEventListener('storage', checkAuth);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('storage', checkAuth);
    };
  }, []);

  const t = LANDING_COPY[lang];

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    setFeedbackText('');
    setFeedbackSent(true);
    window.setTimeout(() => setFeedbackSent(false), 3500);
  };

  return (
    <div
      className={`bg-brand-bg text-brand-dark min-h-screen flex flex-col font-sans ${lang === 'BN' ? 'font-bangla' : ''
        }`}
    >
      {/* =========================================================================
          NAVIGATION HEADER
          ========================================================================= */}
      <PublicNavbar lang={lang} onLangChange={setLang} variant="landing" />

      {/* =========================================================================
          HERO SECTION
          ========================================================================= */}
      <section className="relative overflow-hidden py-16 lg:py-24 bg-gradient-to-b from-white to-brand-bg border-b border-brand-border">
        {/* Ambient Backdrop Blobs */}
        <div className="absolute -top-32 -left-20 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 -right-32 w-[32rem] h-[32rem] bg-blue-100/60 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Copy & Value Proposition (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                {t.heroBadge}
              </div>

              <div className="space-y-2.5">
                <h1 className="text-4xl sm:text-5xl lg:text-[54px] leading-[1.12] text-brand-dark font-extrabold tracking-[-0.025em]">
                  {t.heroTitleTop}<br />
                  <span className="text-brand-green">{t.heroTitleAccent}</span>
                </h1>
                <p className="text-base sm:text-lg text-slate-600 font-medium font-bangla">
                  {t.heroTaglineBn}
                </p>
              </div>

              <p className="text-[15px] sm:text-base text-brand-muted max-w-lg leading-relaxed">
                {t.heroDesc}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto pt-1">
                <Link
                  href={isAuthenticated ? '/dashboard' : '/register'}
                  className="bg-brand-green hover:bg-brand-green-hover text-brand-dark font-bold text-sm px-6 py-3.5 rounded-xl shadow-md shadow-brand-green/20 transition-all flex items-center justify-center gap-2"
                >
                  <AppIcon name="bolt" className="text-lg" />
                  <span>{t.heroCtaPrimary}</span>
                </Link>
                <a
                  href="#how-it-works"
                  className="bg-white hover:bg-slate-50 text-brand-dark border border-slate-200 font-semibold text-sm px-5 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <AppIcon name="play_circle" className="text-brand-blue text-lg" />
                  <span>{t.heroCtaSecondary}</span>
                </a>
              </div>

              <div className="pt-5 mt-1 flex items-center gap-3.5 border-t border-slate-200/80 w-full max-w-md">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold ring-2 ring-white">
                    SK
                  </div>
                  <div className="w-8 h-8 rounded-full bg-brand-green text-brand-dark flex items-center justify-center text-xs font-bold ring-2 ring-white">
                    FZ
                  </div>
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold ring-2 ring-white">
                    RH
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold ring-2 ring-white">
                    +2k
                  </div>
                </div>
                <p className="text-xs text-brand-muted">
                  <span className="text-brand-dark font-semibold">{t.heroSocialCount}</span>{' '}
                  {t.heroSocialMiddle}{' '}
                  <span className="text-brand-dark font-semibold">{t.heroSocialAmount}</span>{' '}
                  {t.heroSocialEnd}
                </p>
              </div>
            </div>

            {/* Right Column: Clean Order Preview Card (5 cols) */}
            <div className="lg:col-span-5 w-full">
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)] overflow-hidden">
                {/* Card Header */}
                <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <AppIcon name="chat_bubble" className="text-[16px] text-brand-blue" />
                    <span>{t.mockEngineTitle}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {t.mockEngineLive}
                  </span>
                </div>

                <div className="p-5 space-y-4">
                  {/* Raw Customer Chat Bubble */}
                  <div className="rounded-xl bg-slate-50 px-4 py-3 border border-slate-100">
                    <p className="text-[13px] text-slate-700 leading-relaxed font-bangla">
                      “মিরপুর ১০, রহিম বিল্ডিং ৩য় তলা। রহিম উদ্দিন, ০১৭৮৮৯৯১২৩৪, ১২৫০ টাকা।”
                    </p>
                  </div>

                  {/* Subtle Transition Divider */}
                  <div className="flex items-center gap-3 text-[11px] font-medium text-slate-400">
                    <div className="h-px flex-1 bg-slate-100" />
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <AppIcon name="south" className="text-[14px] text-emerald-600" />
                      {t.mockParsedIn}
                    </span>
                    <div className="h-px flex-1 bg-slate-100" />
                  </div>

                  {/* Clean Structured Summary */}
                  <div className="rounded-xl border border-slate-200/80 divide-y divide-slate-100 text-[13px]">
                    <div className="grid grid-cols-2 divide-x divide-slate-100">
                      <div className="px-3.5 py-2.5">
                        <span className="block text-[11px] font-medium text-slate-400">
                          {t.mockRecipientLabel}
                        </span>
                        <span className="font-semibold text-brand-dark font-bangla">
                          রহিম উদ্দিন
                        </span>
                      </div>
                      <div className="px-3.5 py-2.5">
                        <span className="block text-[11px] font-medium text-slate-400">
                          {t.mockPhoneLabel}
                        </span>
                        <span className="font-semibold text-emerald-700 tabular-nums">
                          01788-991234
                        </span>
                      </div>
                    </div>

                    <div className="px-3.5 py-2.5">
                      <span className="block text-[11px] font-medium text-slate-400">
                        {t.mockAddressLabel}
                      </span>
                      <span className="text-slate-700 block truncate">
                        Floor - 3, Rahim Building, Mirpur 10, Dhaka
                      </span>
                    </div>

                    <div className="grid grid-cols-2 divide-x divide-slate-100">
                      <div className="px-3.5 py-2.5">
                        <span className="block text-[11px] font-medium text-slate-400">
                          {t.mockThanaLabel}
                        </span>
                        <span className="font-medium text-brand-dark">
                          Mirpur, Dhaka
                        </span>
                      </div>
                      <div className="px-3.5 py-2.5 flex items-center justify-between">
                        <div>
                          <span className="block text-[11px] font-medium text-slate-400">
                            {t.mockCodLabel}
                          </span>
                          <span className="font-bold text-brand-dark tabular-nums">
                            ৳1,250
                          </span>
                        </div>
                        <span className="text-[11px] font-medium text-brand-blue bg-blue-50 px-2 py-0.5 rounded">
                          {t.mockInsideDhaka}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action & Subtle Reference */}
                  <div className="space-y-2 pt-0.5">
                    <Link
                      href={isAuthenticated ? '/dashboard' : '/login'}
                      className="w-full bg-brand-dark hover:bg-slate-800 text-white font-semibold text-[13px] py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
                    >
                      <AppIcon name="local_shipping" className="text-[16px] text-brand-green" />
                      <span>{t.mockDispatchBtn}</span>
                      <AppIcon name="arrow_forward" className="text-[15px] ml-auto text-slate-400" />
                    </Link>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
                      <span>{t.mockConsignmentId}</span>
                      <span className="text-emerald-600 font-medium">
                        {t.mockStickerGen}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          LIVE METRIC ISLAND
          ========================================================================= */}
      <section className="relative z-20 bg-brand-bg pt-8 pb-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto stats-glass-island rounded-2xl px-6 py-6 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 divide-x-0 md:divide-x divide-slate-200/80">
            <div className="flex flex-col items-center text-center">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-green">{t.metric1Val}</span>
              <span className="text-xs sm:text-[13px] font-medium text-brand-muted mt-1">{t.metric1Label}</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-dark">{t.metric2Val}</span>
              <span className="text-xs sm:text-[13px] font-medium text-brand-muted mt-1">{t.metric2Label}</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-brand-blue">{t.metric3Val}</span>
              <span className="text-xs sm:text-[13px] font-medium text-brand-muted mt-1">{t.metric3Label}</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-800">{t.metric4Val}</span>
              <span className="text-xs sm:text-[13px] font-medium text-brand-muted mt-1">{t.metric4Label}</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PROBLEM SECTION
          ========================================================================= */}
      <section className="py-16 lg:py-20 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="w-4 h-[2px] bg-brand-green rounded-full" />
              <span>{t.problemBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl text-brand-dark font-bold tracking-[-0.025em] leading-tight">
              {t.problemTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Problem Card 1 */}
            <div className="bg-white rounded-2xl p-6 border border-brand-border shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <AppIcon name="schedule" className="text-xl" />
                </div>
                <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider block">{t.prob1Tag}</span>
                <h3 className="text-lg font-bold text-brand-dark">{t.prob1Title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {t.prob1Desc}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500">
                <span>{t.prob1Left}</span>
                <span className="text-rose-600 font-bold">{t.prob1Right}</span>
              </div>
            </div>

            {/* Problem Card 2 */}
            <div className="bg-white rounded-2xl p-6 border border-brand-border shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <AppIcon name="sync_problem" className="text-xl" />
                </div>
                <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider block">{t.prob2Tag}</span>
                <h3 className="text-lg font-bold text-brand-dark">{t.prob2Title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {t.prob2Desc}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500">
                <span>{t.prob2Left}</span>
                <span className="text-rose-600 font-bold">{t.prob2Right}</span>
              </div>
            </div>

            {/* Problem Card 3 */}
            <div className="bg-white rounded-2xl p-6 border border-brand-border shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <AppIcon name="table_chart_view" className="text-xl" />
                </div>
                <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider block">{t.prob3Tag}</span>
                <h3 className="text-lg font-bold text-brand-dark">{t.prob3Title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {t.prob3Desc}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500">
                <span>{t.prob3Left}</span>
                <span className="text-rose-600 font-bold">{t.prob3Right}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          HOW IT WORKS SECTION (3 STEPS)
          ========================================================================= */}
      <section className="py-20 lg:py-24 bg-white border-y border-brand-border" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="w-4 h-[2px] bg-brand-green rounded-full" />
              <span>{t.howBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl text-brand-dark font-bold tracking-[-0.025em] leading-tight">
              {t.howTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="bg-brand-bg p-5 rounded-2xl border border-brand-border flex flex-col justify-between h-full hover:border-slate-300 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-white border border-brand-border text-brand-dark text-sm font-bold flex items-center justify-center shadow-xs">
                    1
                  </span>
                  <AppIcon name="content_paste" className="text-brand-blue text-xl" />
                </div>
                <h4 className="text-base font-bold text-brand-dark">{t.step1Title}</h4>
                <p className="text-xs text-brand-muted leading-relaxed">
                  {t.step1Desc}
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-slate-200 text-xs font-medium text-brand-blue">
                {t.step1Foot}
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-brand-bg p-5 rounded-2xl border border-brand-border flex flex-col justify-between h-full hover:border-slate-300 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-brand-green text-brand-dark text-sm font-bold flex items-center justify-center shadow-xs">
                    2
                  </span>
                  <AppIcon name="psychology" className="text-emerald-700 text-xl" />
                </div>
                <h4 className="text-base font-bold text-brand-dark">{t.step2Title}</h4>
                <p className="text-xs text-brand-muted leading-relaxed">
                  {t.step2Desc}
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-slate-200 text-xs font-semibold text-emerald-700">
                {t.step2Foot}
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-brand-bg p-5 rounded-2xl border border-brand-border flex flex-col justify-between h-full hover:border-slate-300 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-brand-green text-brand-dark text-sm font-bold flex items-center justify-center shadow-xs">
                    3
                  </span>
                  <AppIcon name="local_shipping" className="text-emerald-700 text-xl" />
                </div>
                <h4 className="text-base font-bold text-brand-dark">{t.step3Title}</h4>
                <p className="text-xs text-brand-muted leading-relaxed">
                  {t.step3Desc}
                </p>
              </div>
              <div className="mt-4 pt-2.5 border-t border-slate-200 text-xs font-semibold text-emerald-700">
                {t.step3Foot}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FEATURES GRID (6 CARDS)
          ========================================================================= */}
      <section className="py-20 lg:py-24 bg-brand-bg" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="w-4 h-[2px] bg-brand-green rounded-full" />
              <span>{t.featBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl text-brand-dark font-bold tracking-[-0.025em] leading-tight">
              {t.featTitle}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-slate-200/80 overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px">
              {[
                { num: '01', icon: 'translate', title: t.feat1Title, desc: t.feat1Desc },
                { num: '02', icon: 'verified_user', title: t.feat2Title, desc: t.feat2Desc },
                { num: '03', icon: 'receipt_long', title: t.feat3Title, desc: t.feat3Desc },
                { num: '04', icon: 'sync_alt', title: t.feat4Title, desc: t.feat4Desc },
                { num: '05', icon: 'query_stats', title: t.feat5Title, desc: t.feat5Desc },
                { num: '06', icon: 'lock', title: t.feat6Title, desc: t.feat6Desc },
              ].map((item) => (
                <div
                  key={item.num}
                  className="group bg-white hover:bg-slate-50/75 transition-colors duration-200 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700 group-hover:bg-white group-hover:border-slate-300 group-hover:text-brand-dark transition-all flex items-center justify-center shadow-2xs">
                        <AppIcon name={item.icon} className="text-[18px]" />
                      </div>
                      <span className="text-[11px] font-mono font-medium text-slate-400 tabular-nums">
                        {item.num}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-[15.5px] font-semibold tracking-[-0.01em] text-brand-dark">
                        {item.title}
                      </h3>
                      <p className="text-[13.5px] text-slate-500 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          STEADFAST INTEGRATION HIGHLIGHT BANNER
          ========================================================================= */}
      <section className="py-16 bg-white border-y border-brand-border" id="integration">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
            {/* Decorative Glow */}
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-brand-green/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-2xl space-y-5 relative z-10">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  <span className="w-4 h-[2px] bg-brand-green rounded-full" />
                  <span>{t.bannerTag}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white leading-tight">
                  {t.bannerTitle}
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href={isAuthenticated ? '/dashboard' : '/register'}
                  className="bg-brand-green hover:bg-brand-green-hover text-brand-dark font-bold text-sm px-7 py-3.5 rounded-xl shadow-md shadow-brand-green/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>{t.bannerCta}</span>
                  <AppIcon name="arrow_forward" className="text-base" />
                </Link>
                <span className="text-xs text-slate-400 sm:ml-2">
                  {t.bannerNote}
                </span>
              </div>
            </div>

            {/* Fast Stats Badge */}
            <div className="w-full lg:w-auto bg-white/10 backdrop-blur-md p-6 sm:p-7 rounded-2xl border border-white/15 text-center min-w-[280px] relative z-10 space-y-3">
              <span className="text-xs font-semibold text-emerald-400 block uppercase tracking-wider">
                {t.bannerPartner}
              </span>
              <div className="flex items-center justify-center gap-2 text-2xl font-bold">
                <AppIcon name="bolt" className="text-brand-green" />
                <span>{t.bannerApiName}</span>
              </div>
              <p className="text-xs text-slate-300">
                {t.bannerApiDesc}
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  {t.bannerStatus}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PRICING TIERS
          ========================================================================= */}
      <section className="py-20 lg:py-24 bg-brand-bg" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="w-4 h-[2px] bg-brand-green rounded-full" />
              <span>{t.pricingBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl text-brand-dark font-bold tracking-[-0.025em] leading-tight">
              {t.pricingTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Free Tier */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:border-slate-300 transition-colors flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-slate-900">
                    {t.tier1Name}
                  </h3>
                  <span className="text-[11px] font-medium text-slate-500 bg-slate-100/90 border border-slate-200/70 px-2.5 py-0.5 rounded-md whitespace-nowrap">
                    {t.tier1Tag}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-[36px] leading-none font-bold tracking-[-0.03em] text-slate-900 tabular-nums">
                    {t.tier1Price}
                  </span>
                  <span className="text-[13px] font-medium text-slate-400">
                    {t.perMonth}
                  </span>
                </div>
                <p className="mt-3 text-[13.5px] text-slate-500 leading-relaxed">
                  {t.tier1Desc}
                </p>
                <ul className="mt-6 pt-6 border-t border-slate-100 space-y-3 text-[13.5px] text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-slate-400 text-[16px] mt-0.5 shrink-0" />
                    <span>
                      <strong className="font-semibold text-slate-800">{t.tier1F1Bold}</strong>{' '}
                      {t.tier1F1Rest}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-slate-400 text-[16px] mt-0.5 shrink-0" />
                    <span>{t.tier1F2}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-slate-400 text-[16px] mt-0.5 shrink-0" />
                    <span>{t.tier1F3}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-slate-400 text-[16px] mt-0.5 shrink-0" />
                    <span>{t.tier1F4}</span>
                  </li>
                </ul>
              </div>
              <Link
                href={isAuthenticated ? '/dashboard' : '/register'}
                className="mt-8 w-full h-10 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 hover:border-slate-300 font-semibold text-[13.5px] transition-colors inline-flex items-center justify-center"
              >
                {t.tier1Cta}
              </Link>
            </div>

            {/* Pro Tier (Popular) */}
            <div className="relative bg-white rounded-2xl p-6 sm:p-7 border border-emerald-600/50 ring-1 ring-emerald-600/15 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.10)] flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-[3px] bg-emerald-600" aria-hidden="true" />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-slate-900">
                    {t.tier2Name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-md whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {t.tier2Ribbon}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-[36px] leading-none font-bold tracking-[-0.03em] text-slate-900 tabular-nums">
                    {t.tier2Price}
                  </span>
                  <span className="text-[13px] font-medium text-slate-400">
                    {t.perMonth}
                  </span>
                </div>
                <p className="mt-3 text-[13.5px] text-slate-500 leading-relaxed">
                  {t.tier2Desc}
                </p>
                <ul className="mt-6 pt-6 border-t border-slate-100 space-y-3 text-[13.5px] text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-emerald-600 text-[16px] mt-0.5 shrink-0" />
                    <span>
                      <strong className="font-semibold text-slate-900">{t.tier2F1Bold}</strong>{' '}
                      {t.tier2F1Rest}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-emerald-600 text-[16px] mt-0.5 shrink-0" />
                    <span>{t.tier2F2}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-emerald-600 text-[16px] mt-0.5 shrink-0" />
                    <span>{t.tier2F3}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-emerald-600 text-[16px] mt-0.5 shrink-0" />
                    <span>{t.tier2F4}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-emerald-600 text-[16px] mt-0.5 shrink-0" />
                    <span>{t.tier2F5}</span>
                  </li>
                </ul>
              </div>
              <Link
                href={isAuthenticated ? '/dashboard' : '/register'}
                className="mt-8 w-full h-10 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[13.5px] shadow-xs transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>{t.tier2Cta}</span>
                <AppIcon name="arrow_forward" className="text-[16px]" />
              </Link>
            </div>

            {/* Scale Tier */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:border-slate-300 transition-colors flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-slate-900">
                    {t.tier3Name}
                  </h3>
                  <span className="text-[11px] font-medium text-slate-500 bg-slate-100/90 border border-slate-200/70 px-2.5 py-0.5 rounded-md whitespace-nowrap">
                    {t.tier3Tag}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-[36px] leading-none font-bold tracking-[-0.03em] text-slate-900 tabular-nums">
                    {t.tier3Price}
                  </span>
                  <span className="text-[13px] font-medium text-slate-400">
                    {t.perMonth}
                  </span>
                </div>
                <p className="mt-3 text-[13.5px] text-slate-500 leading-relaxed">
                  {t.tier3Desc}
                </p>
                <ul className="mt-6 pt-6 border-t border-slate-100 space-y-3 text-[13.5px] text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-slate-400 text-[16px] mt-0.5 shrink-0" />
                    <span>
                      <strong className="font-semibold text-slate-800">{t.tier3F1Bold}</strong>{' '}
                      {t.tier3F1Rest}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-slate-400 text-[16px] mt-0.5 shrink-0" />
                    <span>{t.tier3F2}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-slate-400 text-[16px] mt-0.5 shrink-0" />
                    <span>{t.tier3F3}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <AppIcon name="check" className="text-slate-400 text-[16px] mt-0.5 shrink-0" />
                    <span>{t.tier3F4}</span>
                  </li>
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-8 w-full h-10 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 hover:border-slate-300 font-semibold text-[13.5px] transition-colors inline-flex items-center justify-center"
              >
                {t.tier3Cta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          MINIMAL DARK FOOTER
          ========================================================================= */}
      <footer className="bg-[#080d14] text-slate-300 rounded-t-[28px] sm:rounded-t-[36px] mt-auto" id="contact">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-12 pb-8">
          {/* Top Brand Badge & Compact Feedback Input */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-9 border-b border-slate-800/80">
            <Link
              href="/"
              aria-label="ParcelPilot Home"
              className="w-11 h-11 rounded-xl bg-white text-slate-900 flex items-center justify-center shadow-sm hover:opacity-95 transition-opacity shrink-0"
            >
              <AppIcon name="local_shipping" className="text-[22px] text-emerald-600" />
            </Link>

            <form
              onSubmit={handleFeedbackSubmit}
              className="w-full sm:w-[400px] bg-slate-900/90 border border-slate-800 rounded-xl p-1.5 flex items-center gap-2 focus-within:border-slate-700 transition-colors"
            >
              <input
                type="text"
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder={
                  feedbackSent
                    ? lang === 'BN'
                      ? 'ধন্যবাদ! আপনার মতামত গৃহীত হয়েছে।'
                      : 'Thanks for your feedback!'
                    : lang === 'BN'
                      ? 'ফিচার সাজেশন বা মতামত লিখুন...'
                      : 'Suggest a feature or leave feedback...'
                }
                aria-label="Feedback input"
                className="flex-1 min-w-0 bg-transparent px-3 text-[13px] text-slate-200 placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 h-9 px-3.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-[12.5px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{lang === 'BN' ? 'পাঠান' : 'Submit'}</span>
                <AppIcon name="send" className="text-[13px]" />
              </button>
            </form>
          </div>

          {/* Middle 3 Minimal Navigation Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 py-10">
            {/* Column 1 */}
            <div>
              <h5 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white mb-4">
                {lang === 'BN' ? 'প্ল্যাটফর্ম' : 'PLATFORM'}
              </h5>
              <ul className="space-y-2.5 text-[13px] text-slate-400">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    {t.footerCol1L1}
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white transition-colors">
                    {t.navHowItWorks}
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    {t.navPricing}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h5 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white mb-4">
                {lang === 'BN' ? 'সহায়তা ও নীতি' : 'SUPPORT & LEGAL'}
              </h5>
              <ul className="space-y-2.5 text-[13px] text-slate-400">
                <li>
                  <a href="#integration" className="hover:text-white transition-colors">
                    {t.footerCol1L2}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    {t.footerPrivacy}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    {t.footerTerms}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div>
              <h5 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white mb-4">
                {lang === 'BN' ? 'যোগাযোগ' : 'CONTACT & CONNECT'}
              </h5>
              <div className="space-y-2.5 text-[13px] text-slate-300">
                <a
                  href="mailto:support@parcelpilot.bd"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <AppIcon name="mail" className="text-[15px] text-emerald-400 shrink-0" />
                  <span>support@parcelpilot.bd</span>
                </a>
                <a
                  href="tel:+8801700000000"
                  className="flex items-center gap-2 hover:text-white transition-colors tabular-nums"
                >
                  <AppIcon name="call" className="text-[15px] text-emerald-400 shrink-0" />
                  <span>+880 1700-000000</span>
                </a>

                <div className="pt-2 flex items-center gap-2">
                  <a
                    href="mailto:support@parcelpilot.bd"
                    aria-label="Email ParcelPilot"
                    className="w-8 h-8 rounded-lg bg-slate-800/80 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <AppIcon name="mail" className="text-[14px]" />
                  </a>
                  <a
                    href="#integration"
                    aria-label="Courier API"
                    className="w-8 h-8 rounded-lg bg-slate-800/80 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <AppIcon name="local_shipping" className="text-[14px]" />
                  </a>
                  <Link
                    href="/dashboard"
                    aria-label="Merchant Dashboard"
                    className="w-8 h-8 rounded-lg bg-slate-800/80 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <AppIcon name="dashboard" className="text-[14px]" />
                  </Link>
                  <Link
                    href="/dashboard/new-order"
                    aria-label="AI Order Parser"
                    className="w-8 h-8 rounded-lg bg-emerald-950/60 border border-emerald-500/40 hover:bg-emerald-900/60 text-emerald-400 flex items-center justify-center transition-colors"
                  >
                    <AppIcon name="bolt" className="text-[14px]" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-slate-500">
            <div>
              {lang === 'BN'
                ? '© ২০২৬ ParcelPilot। সর্বস্বত্ব সংরক্ষিত।'
                : '© 2026 ParcelPilot. All rights reserved.'}
            </div>
            <div>
              Represented by{' '}
              <a
                href="https://www.softixel.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
              >
                Softixel
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
