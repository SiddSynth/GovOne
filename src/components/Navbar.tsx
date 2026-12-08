"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAccessibility } from "@/context/AccessibilityContext";
import { translations } from "@/data/translations";
import { GovOneMark } from "@/components/CivicIllustrations";
import { Eye, Sun, Globe, Menu, X, FlaskConical, Compass, Sparkles } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const {
    highContrast,
    toggleHighContrast,
    fontSize,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    language,
    setLanguage,
    reducedMotion,
    toggleReducedMotion,
  } = useAccessibility();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[language];

  const isPrototypeRoute =
    pathname?.startsWith("/prototype") ||
    pathname?.startsWith("/dashboard") ||
    pathname?.startsWith("/track") ||
    pathname?.endsWith("/apply");

  return (
    <header className="sticky top-0 z-40 w-full bg-surface border-b border-hairline no-print">
      {/* Top Accessibility & Transparency Utility Bar */}
      <div className="w-full bg-forest text-white px-4 py-1.5 text-xs">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <a
            href="#main-content"
            className="visually-hidden focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-marigold text-ink px-4 py-2 rounded-xl font-bold shadow-sm"
          >
            {t.skipToContent}
          </a>

          <p className="text-[11px] sm:text-xs font-medium text-white/95 flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-marigold shrink-0" aria-hidden="true" />
            <span>{t.prototypeBadge}</span>
          </p>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Contrast toggle */}
            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              aria-label={highContrast ? t.a11yContrastDisable : t.a11yContrastEnable}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 min-h-[32px] rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold cursor-pointer transition-colors"
            >
              {highContrast ? (
                <Sun className="w-3.5 h-3.5 text-marigold" aria-hidden="true" />
              ) : (
                <Eye className="w-3.5 h-3.5 text-marigold" aria-hidden="true" />
              )}
              <span>{t.a11yContrast}</span>
            </button>

            {/* Text Size controls */}
            <div className="inline-flex items-center rounded-lg bg-white/10 p-0.5" role="group" aria-label="Text size">
              <button
                type="button"
                onClick={decreaseFontSize}
                disabled={fontSize === "normal"}
                aria-label={t.a11yTextSmaller}
                className="px-2 py-0.5 min-h-[28px] min-w-[28px] rounded-md text-[11px] font-bold hover:bg-white/20 disabled:opacity-45 cursor-pointer"
              >
                A-
              </button>
              <button
                type="button"
                onClick={resetFontSize}
                aria-label={t.a11yTextReset}
                aria-pressed={fontSize === "normal"}
                className="px-2 py-0.5 min-h-[28px] min-w-[28px] rounded-md text-[11px] font-bold hover:bg-white/20 cursor-pointer"
              >
                A
              </button>
              <button
                type="button"
                onClick={increaseFontSize}
                disabled={fontSize === "extra-large"}
                aria-label={t.a11yTextLarger}
                className="px-2 py-0.5 min-h-[28px] min-w-[28px] rounded-md text-[11px] font-bold hover:bg-white/20 disabled:opacity-45 cursor-pointer"
              >
                A+
              </button>
            </div>

            {/* Reduced motion toggle */}
            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={reducedMotion}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 min-h-[32px] rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold cursor-pointer transition-colors"
            >
              <Sparkles className="w-3 h-3 text-marigold" aria-hidden="true" />
              <span>{t.a11yMotion}</span>
            </button>

            {/* Language Switcher */}
            <div
              className="inline-flex items-center rounded-lg bg-white/10 p-0.5"
              role="group"
              aria-label={t.a11yLanguageLabel}
            >
              <Globe className="w-3.5 h-3.5 text-marigold mx-1.5" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-pressed={language === "en"}
                className={`px-2 py-0.5 min-h-[28px] rounded-md text-[11px] font-bold cursor-pointer transition-colors ${
                  language === "en" ? "bg-marigold text-ink" : "text-white hover:bg-white/20"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                aria-pressed={language === "hi"}
                className={`px-2 py-0.5 min-h-[28px] rounded-md text-[11px] font-bold cursor-pointer transition-colors ${
                  language === "hi" ? "bg-marigold text-ink" : "text-white hover:bg-white/20"
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl p-1 -ml-1 hover:bg-cloud transition-colors"
        >
          <GovOneMark className="w-10 h-10 shrink-0" />
          <div className="flex flex-col text-left">
            <span className="font-bold text-lg text-ink leading-tight tracking-tight">
              {t.brandName}
            </span>
            <span className="text-xs text-ink-muted font-medium leading-tight">
              {t.brandTagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2" aria-label="Primary">
          <Link
            href="/"
            className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              pathname === "/"
                ? "bg-sky text-royal"
                : "text-ink hover:bg-cloud"
            }`}
          >
            {t.navHome}
          </Link>
          <Link
            href="/services"
            className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              pathname === "/services" || (pathname?.startsWith("/services/") && !pathname?.endsWith("/apply"))
                ? "bg-sky text-royal"
                : "text-ink hover:bg-cloud"
            }`}
          >
            {t.navServices}
          </Link>
          <Link
            href="/about"
            className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              pathname === "/about"
                ? "bg-sky text-royal"
                : "text-ink hover:bg-cloud"
            }`}
          >
            {t.navAbout}
          </Link>

          <span className="h-5 w-px bg-hairline mx-1" aria-hidden="true" />

          {/* Distinct Experience Mode Link */}
          <Link
            href={isPrototypeRoute ? "/" : "/prototype"}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors border ${
              isPrototypeRoute
                ? "bg-royal text-white border-royal hover:bg-royal-hover"
                : "bg-marigold-soft text-ink border-marigold hover:bg-marigold"
            }`}
          >
            {isPrototypeRoute ? (
              <>
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>{t.modeCitizen}</span>
              </>
            ) : (
              <>
                <FlaskConical className="w-4 h-4 text-ink" aria-hidden="true" />
                <span>{t.modePrototype}</span>
              </>
            )}
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-primary-nav"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-hairline bg-cloud text-ink hover:bg-sky cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-hairline bg-surface px-4 py-3 space-y-1.5"
        >
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-4 py-3 rounded-xl text-sm font-semibold ${
              pathname === "/" ? "bg-sky text-royal" : "text-ink hover:bg-cloud"
            }`}
          >
            {t.navHome}
          </Link>
          <Link
            href="/services"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-4 py-3 rounded-xl text-sm font-semibold ${
              pathname?.startsWith("/services") && !pathname?.endsWith("/apply")
                ? "bg-sky text-royal"
                : "text-ink hover:bg-cloud"
            }`}
          >
            {t.navServices}
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-4 py-3 rounded-xl text-sm font-semibold ${
              pathname === "/about" ? "bg-sky text-royal" : "text-ink hover:bg-cloud"
            }`}
          >
            {t.navAbout}
          </Link>
          <Link
            href="/prototype"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold bg-marigold-soft text-ink border border-marigold"
          >
            <FlaskConical className="w-4 h-4" aria-hidden="true" />
            <span>{t.navPrototype}</span>
          </Link>
          <Link
            href="/track"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-4 py-3 rounded-xl text-sm font-semibold text-ink hover:bg-cloud"
          >
            {t.navTrack}
          </Link>
        </nav>
      )}
    </header>
  );
}
