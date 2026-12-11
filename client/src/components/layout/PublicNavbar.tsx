'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import AppIcon from '@/components/ui/AppIcon';
import { getStoredUser } from '@/lib/auth';
import { LANDING_COPY } from '@/data/landingTranslations';

interface PublicNavbarProps {
  lang: 'EN' | 'BN';
  onLangChange: (lang: 'EN' | 'BN') => void;
  variant?: 'landing' | 'login' | 'register';
}

export default function PublicNavbar({
  lang,
  onLangChange,
  variant = 'landing',
}: PublicNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const checkAuth = () => {
      const token = localStorage.getItem('parcelpilot_token');
      const user = getStoredUser();
      setIsAuthenticated(Boolean(token || user));
    };
    const rafId = window.requestAnimationFrame(() => {
      onScroll();
      checkAuth();
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('storage', checkAuth);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('storage', checkAuth);
    };
  }, []);

  const t = LANDING_COPY[lang];
  const isLanding = variant === 'landing';
  const showDashboardOnly = isLanding && isAuthenticated;
  const dashboardLabel = lang === 'BN' ? 'ড্যাশবোর্ড' : 'Dashboard';
  const backHomeLabel = lang === 'EN' ? 'Back to Home' : 'হোমে ফিরুন';

  const secondaryHref = isLanding ? '/login' : '/';
  const secondaryLabel = isLanding ? t.navLogin : backHomeLabel;

  const primaryHref = variant === 'register' ? '/login' : '/register';
  const primaryLabel = variant === 'register' ? t.navLogin : t.navGetStarted;

  return (
    <header
      className={`sticky top-0 z-50 w-full nav-elevated-glass ${
        scrolled ? 'nav-elevated-glass-scrolled' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-brand-green text-brand-dark flex items-center justify-center shadow-md shadow-brand-green/20 group-hover:scale-105 transition-transform">
            <AppIcon name="local_shipping" className="text-2xl font-bold" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-brand-dark leading-none font-sans">
              Parcel<span className="text-brand-green">Pilot</span>
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-brand-muted uppercase mt-0.5">
              {t.brandSubtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links (Landing page only) */}
        {isLanding && (
          <nav className="hidden lg:flex items-center justify-center gap-1 xl:gap-1.5">
            <Link
              href="#features"
              className="nav-glass-item group h-10 px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13.5px] font-semibold text-slate-600 leading-none whitespace-nowrap focus:outline-none"
            >
              <span>{t.navFeatures}</span>
            </Link>
            <Link
              href="#how-it-works"
              className="nav-glass-item group h-10 px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13.5px] font-semibold text-slate-600 leading-none whitespace-nowrap focus:outline-none"
            >
              <span>{t.navHowItWorks}</span>
            </Link>
            <Link
              href="#pricing"
              className="nav-glass-item group h-10 px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13.5px] font-semibold text-slate-600 leading-none whitespace-nowrap focus:outline-none"
            >
              <span>{t.navPricing}</span>
              <span className="nav-free-badge inline-flex items-center h-5 px-2 rounded-full text-[10.5px] font-bold leading-none">
                {t.navFreeTier}
              </span>
            </Link>
            <Link
              href="#integration"
              className="nav-glass-item group h-10 px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13.5px] font-semibold text-slate-600 leading-none whitespace-nowrap focus:outline-none"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
              </span>
              <span>{t.navSteadfast}</span>
            </Link>
            <Link
              href="#contact"
              className="nav-glass-item group h-10 px-3.5 rounded-xl inline-flex items-center justify-center gap-1.5 text-[13.5px] font-semibold text-slate-600 leading-none whitespace-nowrap focus:outline-none"
            >
              <span>{t.navContact}</span>
            </Link>
          </nav>
        )}

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="hidden sm:inline-flex items-center h-10 p-1 rounded-xl bg-slate-100 border border-slate-200/90 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)]"
          >
            <button
              type="button"
              onClick={() => onLangChange('EN')}
              className={`h-8 px-3 rounded-lg inline-flex items-center justify-center text-xs font-semibold leading-none whitespace-nowrap transition-all duration-200 cursor-pointer font-sans ${
                lang === 'EN'
                  ? 'bg-white text-brand-dark font-bold shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12),inset_0_1px_0_#fff] ring-1 ring-slate-200/80'
                  : 'text-slate-500 hover:text-brand-dark hover:bg-white/70'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLangChange('BN')}
              className={`h-8 px-3 rounded-lg inline-flex items-center justify-center text-xs font-semibold leading-none whitespace-nowrap transition-all duration-200 cursor-pointer font-bangla ${
                lang === 'BN'
                  ? 'bg-white text-brand-dark font-bold shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12),inset_0_1px_0_#fff] ring-1 ring-slate-200/80'
                  : 'text-slate-500 hover:text-brand-dark hover:bg-white/70'
              }`}
            >
              বাংলা
            </button>
          </div>

          <span aria-hidden="true" className="hidden lg:block h-5 w-px bg-slate-200 mx-0.5" />

          {showDashboardOnly ? (
            <Link
              href="/dashboard"
              className="h-10 px-4 sm:px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors leading-none whitespace-nowrap focus:outline-none"
            >
              <AppIcon name="dashboard" className="text-[16px] text-emerald-400" />
              <span>{dashboardLabel}</span>
            </Link>
          ) : (
            <>
              <Link
                href={secondaryHref}
                className="nav-glass-login hidden lg:inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl text-sm font-semibold text-brand-dark leading-none whitespace-nowrap focus:outline-none"
              >
                {variant !== 'landing' && (
                  <AppIcon name="arrow_back" className="text-[16px]" />
                )}
                <span>{secondaryLabel}</span>
              </Link>

              <Link
                href={primaryHref}
                className="nav-glass-cta group h-10 px-4 sm:px-5 rounded-xl inline-flex items-center justify-center gap-1.5 sm:gap-2 font-bold text-sm text-brand-dark leading-none whitespace-nowrap focus:outline-none"
              >
                <span className="relative z-10">{primaryLabel}</span>
                <AppIcon
                  name="arrow_forward"
                  className="text-[18px] relative z-10 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </>
          )}

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="h-10 w-10 rounded-xl nav-glass-login inline-flex lg:hidden items-center justify-center text-slate-700 cursor-pointer focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <AppIcon name={mobileMenuOpen ? 'close' : 'menu'} className="text-2xl" />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/[0.99] backdrop-blur-2xl border-b border-slate-200/95 px-4 pt-3 pb-5 space-y-3 shadow-xl animate-in fade-in duration-200">
          {isLanding && (
            <nav className="flex flex-col space-y-1.5">
              <Link
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-item flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700"
              >
                <span>{t.navFeatures}</span>
              </Link>
              <Link
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-item flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700"
              >
                <span>{t.navHowItWorks}</span>
              </Link>
              <Link
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-item flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700"
              >
                <span>{t.navPricing}</span>
                <span className="nav-free-badge inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold leading-none">
                  {t.navFreeTier}
                </span>
              </Link>
              <Link
                href="#integration"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-item flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
                  <span>{t.navSteadfast}</span>
                </span>
              </Link>
              <Link
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-item flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700"
              >
                <span>{t.navContact}</span>
              </Link>
            </nav>
          )}
          <div className={`flex items-center justify-between ${isLanding ? 'pt-3 border-t border-slate-200/70' : ''}`}>
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center h-10 p-1 rounded-xl bg-slate-100 border border-slate-200/90 shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)]"
            >
              <button
                type="button"
                onClick={() => onLangChange('EN')}
                className={`h-8 px-3 rounded-lg inline-flex items-center justify-center text-xs font-semibold leading-none transition-all cursor-pointer font-sans ${
                  lang === 'EN'
                    ? 'bg-white text-brand-dark shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12),inset_0_1px_0_#fff] ring-1 ring-slate-200/80 font-bold'
                    : 'text-slate-600'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onLangChange('BN')}
                className={`h-8 px-3 rounded-lg inline-flex items-center justify-center text-xs font-semibold leading-none transition-all cursor-pointer font-bangla ${
                  lang === 'BN'
                    ? 'bg-white text-brand-dark shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12),inset_0_1px_0_#fff] ring-1 ring-slate-200/80 font-bold'
                    : 'text-slate-600'
                }`}
              >
                বাংলা
              </button>
            </div>
            {showDashboardOnly ? (
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="h-10 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white inline-flex items-center justify-center gap-2 text-sm font-semibold leading-none"
              >
                <AppIcon name="dashboard" className="text-[16px] text-emerald-400" />
                <span>{dashboardLabel}</span>
              </Link>
            ) : (
              <Link
                href={secondaryHref}
                onClick={() => setMobileMenuOpen(false)}
                className="nav-glass-login inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl text-sm font-semibold text-brand-dark leading-none"
              >
                {variant !== 'landing' && (
                  <AppIcon name="arrow_back" className="text-[16px]" />
                )}
                <span>{secondaryLabel}</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
