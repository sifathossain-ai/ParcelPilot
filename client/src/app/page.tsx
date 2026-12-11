'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { LANDING_COPY } from '@/data/landingTranslations';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<'EN' | 'BN'>('EN');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const rafId = window.requestAnimationFrame(onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const t = LANDING_COPY[lang];

  return (
    <div
      className={`bg-brand-bg text-brand-dark min-h-screen flex flex-col font-sans ${
        lang === 'BN' ? 'font-bangla' : ''
      }`}
    >
      {/* =========================================================================
          NAVIGATION HEADER
          ========================================================================= */}
      <header
        className={`sticky top-0 z-50 w-full nav-elevated-glass ${
          scrolled ? 'nav-elevated-glass-scrolled' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-brand-green text-brand-dark flex items-center justify-center shadow-md shadow-brand-green/20 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-2xl font-bold">local_shipping</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-brand-dark leading-none">
                Parcel<span className="text-brand-green">Pilot</span>
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-brand-muted uppercase mt-0.5">
                {t.brandSubtitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center justify-center gap-1 xl:gap-1.5">
            <a
              href="#features"
              className="nav-glass-item group h-10 px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13.5px] font-semibold text-slate-600 leading-none whitespace-nowrap focus:outline-none"
            >
              <span>{t.navFeatures}</span>
            </a>
            <a
              href="#how-it-works"
              className="nav-glass-item group h-10 px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13.5px] font-semibold text-slate-600 leading-none whitespace-nowrap focus:outline-none"
            >
              <span>{t.navHowItWorks}</span>
            </a>
            <a
              href="#pricing"
              className="nav-glass-item group h-10 px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13.5px] font-semibold text-slate-600 leading-none whitespace-nowrap focus:outline-none"
            >
              <span>{t.navPricing}</span>
              <span className="nav-free-badge inline-flex items-center h-5 px-2 rounded-full text-[10.5px] font-bold leading-none">
                {t.navFreeTier}
              </span>
            </a>
            <a
              href="#integration"
              className="nav-glass-item group h-10 px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13.5px] font-semibold text-slate-600 leading-none whitespace-nowrap focus:outline-none"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
              </span>
              <span>{t.navSteadfast}</span>
            </a>
            <a
              href="#contact"
              className="nav-glass-item group h-10 px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13.5px] font-semibold text-slate-600 leading-none whitespace-nowrap focus:outline-none"
            >
              <span>{t.navContact}</span>
            </a>
          </nav>

          {/* Right CTAs */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Language Switcher */}
            <div className="hidden sm:inline-flex items-center h-10 p-1 rounded-xl bg-slate-100/75 backdrop-blur-md border border-slate-200/80 shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)]">
              <button
                type="button"
                onClick={() => setLang('EN')}
                className={`h-8 px-3 rounded-lg inline-flex items-center justify-center text-xs font-semibold leading-none whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  lang === 'EN'
                    ? 'bg-white/95 text-brand-dark font-bold shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12),inset_0_1px_0_#fff] ring-1 ring-slate-200/70'
                    : 'text-slate-500 hover:text-brand-dark hover:bg-white/60'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('BN')}
                className={`h-8 px-3 rounded-lg inline-flex items-center justify-center text-xs font-semibold leading-none whitespace-nowrap transition-all duration-200 cursor-pointer font-bangla ${
                  lang === 'BN'
                    ? 'bg-white/95 text-brand-dark font-bold shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12),inset_0_1px_0_#fff] ring-1 ring-slate-200/70'
                    : 'text-slate-500 hover:text-brand-dark hover:bg-white/60'
                }`}
              >
                বাংলা
              </button>
            </div>

            <span aria-hidden="true" className="hidden lg:block h-5 w-px bg-slate-200/90 mx-0.5" />

            <Link
              href="/login"
              className="nav-glass-login hidden lg:inline-flex items-center justify-center h-10 px-4 rounded-xl text-sm font-semibold text-brand-dark leading-none whitespace-nowrap focus:outline-none"
            >
              <span>{t.navLogin}</span>
            </Link>

            <Link
              href="/register"
              className="nav-glass-cta group h-10 px-4 sm:px-5 rounded-xl inline-flex items-center justify-center gap-1.5 sm:gap-2 font-bold text-sm text-brand-dark leading-none whitespace-nowrap focus:outline-none"
            >
              <span className="relative z-10">{t.navGetStarted}</span>
              <span className="material-symbols-outlined text-[18px] relative z-10 transition-transform duration-200 group-hover:translate-x-0.5">
                arrow_forward
              </span>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-10 w-10 rounded-xl nav-glass-login inline-flex lg:hidden items-center justify-center text-slate-700 cursor-pointer focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <span className="material-symbols-outlined text-2xl">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/90 backdrop-blur-xl border-b border-slate-200/80 px-4 pt-3 pb-5 space-y-3 shadow-xl animate-in fade-in duration-200">
            <nav className="flex flex-col space-y-1.5">
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-item flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700"
              >
                <span>{t.navFeatures}</span>
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-item flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700"
              >
                <span>{t.navHowItWorks}</span>
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-item flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700"
              >
                <span>{t.navPricing}</span>
                <span className="nav-free-badge inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold leading-none">
                  {t.navFreeTier}
                </span>
              </a>
              <a
                href="#integration"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-item flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
                  <span>{t.navSteadfast}</span>
                </span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-item flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700"
              >
                <span>{t.navContact}</span>
              </a>
            </nav>
            <div className="pt-3 flex items-center justify-between border-t border-slate-200/70">
              <div className="inline-flex items-center h-10 p-1 rounded-xl bg-slate-100/80 border border-slate-200/80">
                <button
                  type="button"
                  onClick={() => setLang('EN')}
                  className={`h-8 px-3 rounded-lg inline-flex items-center justify-center text-xs font-semibold leading-none transition-all cursor-pointer ${
                    lang === 'EN' ? 'bg-white text-brand-dark shadow-xs font-bold' : 'text-slate-600'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('BN')}
                  className={`h-8 px-3 rounded-lg inline-flex items-center justify-center text-xs font-semibold leading-none transition-all cursor-pointer font-bangla ${
                    lang === 'BN' ? 'bg-white text-brand-dark shadow-xs font-bold' : 'text-slate-600'
                  }`}
                >
                  বাংলা
                </button>
              </div>
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-login inline-flex items-center justify-center h-10 px-4 rounded-xl text-sm font-semibold text-brand-dark leading-none"
              >
                <span>{t.navLogin}</span>
              </Link>
            </div>
          </div>
        )}
      </header>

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
            <div className="lg:col-span-7">
              <div className="hero-glass-box rounded-3xl p-6 sm:p-8 lg:p-9 flex flex-col items-start gap-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50/90 border border-emerald-200 text-xs font-semibold text-emerald-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {t.heroBadge}
                </div>

                <div className="space-y-2">
                  <h1 className="text-4xl sm:text-5xl lg:text-[52px] leading-[1.15] text-brand-dark font-extrabold tracking-tight">
                    {t.heroTitleTop}<br />
                    <span className="text-brand-green">{t.heroTitleAccent}</span>
                  </h1>
                  <p className="text-base sm:text-lg text-slate-600 font-medium font-bangla">
                    {t.heroTaglineBn}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-brand-muted max-w-lg leading-relaxed">
                  {t.heroDesc}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto pt-1">
                  <Link
                    href="/register"
                    className="bg-brand-green hover:bg-brand-green-hover text-brand-dark font-bold text-sm px-6 py-3 rounded-xl shadow-md shadow-brand-green/20 transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-lg">bolt</span>
                    <span>{t.heroCtaPrimary}</span>
                  </Link>
                  <a
                    href="#how-it-works"
                    className="bg-white/85 hover:bg-white text-brand-dark border border-brand-border font-semibold text-sm px-5 py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs"
                  >
                    <span className="material-symbols-outlined text-brand-blue text-lg">play_circle</span>
                    <span>{t.heroCtaSecondary}</span>
                  </a>
                </div>

                <div className="pt-4 flex items-center gap-3 border-t border-brand-border/80 w-full">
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
            </div>

            {/* Right Column: Interactive Visual Card Mockup (5 cols) */}
            <div className="lg:col-span-5 relative w-full">
              <div className="relative bg-white rounded-2xl p-5 shadow-xl border border-brand-border space-y-3.5">
                {/* Header with dots and badge */}
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                    <span className="text-xs font-medium text-slate-500 ml-1.5">{t.mockEngineTitle}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>{t.mockEngineLive}
                  </span>
                </div>

                {/* Raw customer chat box */}
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-brand-blue">chat</span>{t.mockCustomerChat}
                    </span>
                    <span className="text-[11px] text-slate-500">{t.mockMessenger}</span>
                  </div>
                  <div className="p-2.5 bg-white rounded-lg text-xs text-slate-700 border-l-2 border-amber-400 shadow-xs leading-relaxed font-bangla">
                    “ভাইয়া মিরপুর ১০ গোলচক্করের পেছনে রহিম বিল্ডিং ৩য় তলা ফ্ল্যাট বি-২। ফোন ০১৭৮৮৯৯১২৩৪, ক্যাশ অন ডেলিভারি ১২৫০ টাকা।”
                  </div>
                </div>

                {/* Parsing indicator pill */}
                <div className="flex items-center justify-center -my-1.5 relative z-10">
                  <div className="bg-slate-900 text-white px-3 py-0.5 rounded-full shadow-sm text-[11px] font-medium flex items-center gap-1.5 border border-slate-700">
                    <span className="material-symbols-outlined text-xs text-brand-green">sync</span>
                    <span>{t.mockParsedIn}</span>
                  </div>
                </div>

                {/* Verified consignment card */}
                <div className="bg-emerald-50/60 rounded-xl p-3.5 border border-emerald-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-emerald-600">verified</span>{t.mockVerified}
                    </span>
                    <span className="bg-white px-2 py-0.5 rounded border border-emerald-300 text-emerald-700 text-[11px] font-semibold">
                      {t.mockConfidence}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-white p-2 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px] font-semibold uppercase">{t.mockRecipientLabel}</span>
                      <span className="text-brand-dark font-semibold truncate block">রহিম উদ্দিন (Rahim)</span>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px] font-semibold uppercase">{t.mockPhoneLabel}</span>
                      <span className="text-emerald-700 font-semibold block">+880 1788-991234</span>
                    </div>
                    <div className="col-span-2 bg-white p-2 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px] font-semibold uppercase">{t.mockAddressLabel}</span>
                      <span className="text-slate-700 block truncate">Flat B-2, 3rd Floor, Rahim Building, Mirpur 10, Dhaka</span>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-slate-200">
                      <span className="text-slate-400 block text-[10px] font-semibold uppercase">{t.mockThanaLabel}</span>
                      <span className="text-brand-dark font-semibold block">Mirpur 10 • Dhaka</span>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="text-slate-400 block text-[10px] font-semibold uppercase">{t.mockCodLabel}</span>
                        <span className="text-brand-dark font-bold block">৳1,250</span>
                      </div>
                      <span className="bg-blue-50 text-brand-blue text-[10px] font-semibold px-1.5 py-0.5 rounded">
                        {t.mockInsideDhaka}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/login"
                    className="w-full bg-brand-green hover:bg-brand-green-hover text-brand-dark font-bold text-xs py-2.5 px-3 rounded-lg flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">local_shipping</span>
                    <span>{t.mockDispatchBtn}</span>
                    <span className="material-symbols-outlined text-xs ml-auto">north_east</span>
                  </Link>
                </div>
              </div>

              {/* Floating badge */}
              <div className="hidden sm:flex items-center gap-2.5 bg-white py-2 px-3 rounded-xl shadow-lg border border-brand-border absolute -bottom-4 -left-4 z-20">
                <div className="w-7 h-7 rounded-lg bg-brand-green text-brand-dark flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-base">receipt_long</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-brand-dark">{t.mockConsignmentId}</span>
                  <span className="text-[10px] text-emerald-600 font-medium">{t.mockStickerGen}</span>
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
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
              {t.problemBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] leading-tight text-brand-dark font-bold tracking-tight">
              {t.problemTitle}
            </h2>
            <p className="text-sm sm:text-base text-brand-muted">
              {t.problemDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Problem Card 1 */}
            <div className="bg-white rounded-2xl p-6 border border-brand-border shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">schedule</span>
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
                  <span className="material-symbols-outlined text-xl">sync_problem</span>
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
                  <span className="material-symbols-outlined text-xl">table_chart_view</span>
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
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-green bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {t.howBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl text-brand-dark font-extrabold tracking-tight">
              {t.howTitle}
            </h2>
            <p className="text-base text-brand-muted">
              {t.howDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="bg-brand-bg p-5 rounded-2xl border border-brand-border flex flex-col justify-between h-full hover:border-slate-300 transition-colors">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="w-8 h-8 rounded-lg bg-white border border-brand-border text-brand-dark text-sm font-bold flex items-center justify-center shadow-xs">
                    1
                  </span>
                  <span className="material-symbols-outlined text-brand-blue text-xl">content_paste</span>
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
                  <span className="material-symbols-outlined text-emerald-700 text-xl">psychology</span>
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
                  <span className="material-symbols-outlined text-emerald-700 text-xl">local_shipping</span>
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
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-blue bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              {t.featBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl text-brand-dark font-extrabold tracking-tight">
              {t.featTitle}
            </h2>
            <p className="text-base sm:text-lg text-brand-muted">
              {t.featDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-xs hover:border-brand-green hover:shadow-md transition-all flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">translate</span>
                </div>
                <h3 className="text-lg font-bold text-brand-dark">{t.feat1Title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {t.feat1Desc}
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-xs hover:border-brand-green hover:shadow-md transition-all flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">verified_user</span>
                </div>
                <h3 className="text-lg font-bold text-brand-dark">{t.feat2Title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {t.feat2Desc}
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-xs hover:border-brand-green hover:shadow-md transition-all flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">receipt_long</span>
                </div>
                <h3 className="text-lg font-bold text-brand-dark">{t.feat3Title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {t.feat3Desc}
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-xs hover:border-brand-green hover:shadow-md transition-all flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">sync_alt</span>
                </div>
                <h3 className="text-lg font-bold text-brand-dark">{t.feat4Title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {t.feat4Desc}
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-xs hover:border-brand-green hover:shadow-md transition-all flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">query_stats</span>
                </div>
                <h3 className="text-lg font-bold text-brand-dark">{t.feat5Title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {t.feat5Desc}
                </p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="bg-white p-6 rounded-2xl border border-brand-border shadow-xs hover:border-brand-green hover:shadow-md transition-all flex flex-col justify-between h-full">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">lock</span>
                </div>
                <h3 className="text-lg font-bold text-brand-dark">{t.feat6Title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {t.feat6Desc}
                </p>
              </div>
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

            <div className="max-w-2xl space-y-4 relative z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-green">
                {t.bannerTag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {t.bannerTitle}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {t.bannerDesc}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Link
                  href="/register"
                  className="bg-brand-green hover:bg-brand-green-hover text-brand-dark font-bold text-sm px-7 py-3.5 rounded-xl shadow-md shadow-brand-green/20 transition-all flex items-center justify-center gap-2"
                >
                  <span>{t.bannerCta}</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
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
                <span className="material-symbols-outlined text-brand-green">bolt</span>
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
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-green bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {t.pricingBadge}
            </span>
            <h2 className="text-3xl sm:text-4xl text-brand-dark font-extrabold tracking-tight">
              {t.pricingTitle}
            </h2>
            <p className="text-base text-brand-muted">
              {t.pricingDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Free Tier */}
            <div className="bg-white rounded-3xl p-8 border border-brand-border shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-brand-dark">{t.tier1Name}</span>
                  <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full">
                    {t.tier1Tag}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-brand-dark">{t.tier1Price}</span>
                  <span className="text-sm font-semibold text-brand-muted">{t.perMonth}</span>
                </div>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  {t.tier1Desc}
                </p>
                <ul className="pt-5 space-y-3 text-xs sm:text-sm text-slate-700 border-t border-slate-100">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span><strong>{t.tier1F1Bold}</strong> {t.tier1F1Rest}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span>{t.tier1F2}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span>{t.tier1F3}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span>{t.tier1F4}</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/register"
                className="mt-8 w-full bg-slate-100 hover:bg-slate-200 text-brand-dark font-bold text-sm py-3 rounded-xl transition-colors text-center block"
              >
                {t.tier1Cta}
              </Link>
            </div>

            {/* Pro Tier (Popular) */}
            <div className="bg-white rounded-3xl p-8 border-2 border-brand-green shadow-xl flex flex-col justify-between relative transform md:-translate-y-2">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-green text-brand-dark text-xs uppercase px-4 py-1 rounded-full font-black tracking-wide shadow-sm whitespace-nowrap">
                {t.tier2Ribbon}
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-brand-dark">{t.tier2Name}</span>
                  <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                    {t.tier2Tag}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-brand-dark">{t.tier2Price}</span>
                  <span className="text-sm font-semibold text-brand-muted">{t.perMonth}</span>
                </div>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  {t.tier2Desc}
                </p>
                <ul className="pt-5 space-y-3 text-xs sm:text-sm text-slate-700 border-t border-slate-100">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span><strong>{t.tier2F1Bold}</strong> {t.tier2F1Rest}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span>{t.tier2F2}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span>{t.tier2F3}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span>{t.tier2F4}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span>{t.tier2F5}</span>
                  </li>
                </ul>
              </div>
              <Link
                href="/register"
                className="mt-8 w-full bg-brand-green hover:bg-brand-green-hover text-brand-dark font-extrabold text-sm py-3 rounded-xl shadow-md shadow-brand-green/25 transition-all text-center block"
              >
                {t.tier2Cta}
              </Link>
            </div>

            {/* Scale Tier */}
            <div className="bg-white rounded-3xl p-8 border border-brand-border shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-brand-dark">{t.tier3Name}</span>
                  <span className="bg-blue-50 text-brand-blue text-xs font-bold px-3 py-1 rounded-full border border-blue-200">
                    {t.tier3Tag}
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-brand-dark">{t.tier3Price}</span>
                  <span className="text-sm font-semibold text-brand-muted">{t.perMonth}</span>
                </div>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  {t.tier3Desc}
                </p>
                <ul className="pt-5 space-y-3 text-xs sm:text-sm text-slate-700 border-t border-slate-100">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span><strong>{t.tier3F1Bold}</strong> {t.tier3F1Rest}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span>{t.tier3F2}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span>{t.tier3F3}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-brand-green text-base">check</span>
                    <span>{t.tier3F4}</span>
                  </li>
                </ul>
              </div>
              <a
                href="#contact"
                className="mt-8 w-full bg-slate-100 hover:bg-slate-200 text-brand-dark font-bold text-sm py-3 rounded-xl transition-colors text-center block"
              >
                {t.tier3Cta}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FINAL CTA BANNER
          ========================================================================= */}
      <section className="py-16 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-brand-dark text-white rounded-3xl p-8 sm:p-14 overflow-hidden shadow-2xl">
            {/* Ambient decorative blobs */}
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-brand-green/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 max-w-2xl space-y-6">
              <span className="text-xs font-black uppercase tracking-widest text-brand-green">
                {t.ctaTag}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                {t.ctaTitle}
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                {t.ctaDesc}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link
                  href="/register"
                  className="bg-brand-green hover:bg-brand-green-hover text-brand-dark font-black text-base px-8 py-4 rounded-xl shadow-lg shadow-brand-green/30 transition-all flex items-center justify-center gap-2"
                >
                  <span>{t.ctaButton}</span>
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </Link>
              </div>
              <p className="text-xs text-slate-400">
                {t.ctaFootnote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          COMPREHENSIVE FOOTER
          ========================================================================= */}
      <footer className="bg-brand-bg py-16" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-brand-border">
            {/* Brand Info */}
            <div className="space-y-4 md:col-span-1">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-green flex items-center justify-center text-brand-dark font-bold">
                  <span className="material-symbols-outlined text-xl">local_shipping</span>
                </div>
                <span className="text-xl font-extrabold text-brand-dark tracking-tight">
                  Parcel<span className="text-brand-green">Pilot</span>
                </span>
              </div>
              <p className="text-xs text-brand-muted leading-relaxed">
                {t.footerDesc}
              </p>
              <div className="flex items-center gap-3 pt-1 text-slate-500">
                <a
                  href="mailto:support@parcelpilot.bd"
                  className="w-8 h-8 rounded-lg bg-white border border-brand-border flex items-center justify-center hover:text-brand-green transition-colors"
                  aria-label="Email support"
                >
                  <span className="material-symbols-outlined text-base">mail</span>
                </a>
                <a
                  href="tel:+8801700000000"
                  className="w-8 h-8 rounded-lg bg-white border border-brand-border flex items-center justify-center hover:text-brand-green transition-colors"
                  aria-label="Phone hotline"
                >
                  <span className="material-symbols-outlined text-base">call</span>
                </a>
                <a
                  href="#contact"
                  className="w-8 h-8 rounded-lg bg-white border border-brand-border flex items-center justify-center hover:text-brand-green transition-colors"
                  aria-label="Live chat"
                >
                  <span className="material-symbols-outlined text-base">chat</span>
                </a>
              </div>
            </div>

            {/* Links: Product */}
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-brand-dark mb-4">{t.footerCol1}</h5>
              <ul className="space-y-2.5 text-xs font-medium text-brand-muted">
                <li><a href="#features" className="hover:text-brand-dark transition-colors">{t.footerCol1L1}</a></li>
                <li><a href="#integration" className="hover:text-brand-dark transition-colors">{t.footerCol1L2}</a></li>
                <li><a href="#features" className="hover:text-brand-dark transition-colors">{t.footerCol1L3}</a></li>
                <li><a href="#pricing" className="hover:text-brand-dark transition-colors">{t.footerCol1L4}</a></li>
                <li><a href="#features" className="hover:text-brand-dark transition-colors">{t.footerCol1L5}</a></li>
              </ul>
            </div>

            {/* Links: BD Ecosystem */}
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-brand-dark mb-4">{t.footerCol2}</h5>
              <ul className="space-y-2.5 text-xs font-medium text-brand-muted">
                <li>
                  <a href="#integration" className="hover:text-brand-dark transition-colors flex items-center gap-1.5">
                    Steadfast Courier
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.2 rounded">
                      {t.footerLive}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#integration" className="hover:text-brand-dark transition-colors flex items-center gap-1.5">
                    Pathao Logistics
                    <span className="bg-slate-200 text-slate-700 text-[10px] font-bold px-1.5 py-0.2 rounded">
                      {t.footerBeta}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#integration" className="hover:text-brand-dark transition-colors flex items-center gap-1.5">
                    RedX Express
                    <span className="bg-slate-200 text-slate-700 text-[10px] font-bold px-1.5 py-0.2 rounded">
                      {t.footerBeta}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#integration" className="hover:text-brand-dark transition-colors">Paperfly API</a>
                </li>
              </ul>
            </div>

            {/* Project & Institutional Credits */}
            <div className="space-y-3">
              <h5 className="text-xs font-bold uppercase tracking-wider text-brand-dark mb-2">
                {t.footerCol3}
              </h5>
              <p className="text-xs text-brand-muted leading-relaxed">
                {t.footerCol3Desc}
              </p>
              <div className="pt-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  {t.footerLocation}
                </span>
              </div>
            </div>
          </div>

          {/* Copyright Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-medium text-brand-muted gap-4">
            <div>
              {t.footerCopyright}
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-brand-dark transition-colors">{t.footerPrivacy}</a>
              <a href="#" className="hover:text-brand-dark transition-colors">{t.footerTerms}</a>
              <a href="#" className="hover:text-brand-dark transition-colors">{t.footerApiTerms}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
