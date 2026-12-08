"use client";

import React from "react";
import Link from "next/link";
import { useAccessibility } from "@/context/AccessibilityContext";
import { translations } from "@/data/translations";
import { GovOneMark } from "@/components/CivicIllustrations";
import { ExternalLink } from "lucide-react";

export default function Footer() {
  const { language } = useAccessibility();
  const t = translations[language];

  return (
    <footer className="w-full bg-surface border-t border-hairline mt-auto text-ink-muted text-sm no-print">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
        {/* Brand & Philosophy */}
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <GovOneMark className="w-8 h-8 shrink-0" />
            <div>
              <span className="font-bold text-base text-ink block leading-tight">
                {t.brandName}
              </span>
              <span className="text-xs text-ink-muted">{t.brandTagline}</span>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-ink-muted max-w-md">
            {t.footerDisclaimer}
          </p>
          <p className="text-xs font-semibold text-forest">{t.footerCreator}</p>
        </div>

        {/* Navigation Links */}
        <div className="md:col-span-2">
          <h2 className="font-bold text-ink mb-3 text-xs uppercase tracking-wider">
            {t.footerLinksHeading}
          </h2>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/" className="hover:text-royal hover:underline py-1 inline-block">
                {t.navHome}
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-royal hover:underline py-1 inline-block">
                {t.navServices}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-royal hover:underline py-1 inline-block">
                {t.navAbout}
              </Link>
            </li>
          </ul>
        </div>

        {/* Prototype & Transparency */}
        <div className="md:col-span-2">
          <h2 className="font-bold text-ink mb-3 text-xs uppercase tracking-wider">
            {t.footerPrivacyHeading}
          </h2>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/prototype" className="hover:text-royal hover:underline py-1 inline-block">
                {t.navPrototype}
              </Link>
            </li>
            <li>
              <Link href="/track" className="hover:text-royal hover:underline py-1 inline-block">
                {t.navTrack}
              </Link>
            </li>
            <li>
              <Link href="/about#privacy" className="hover:text-royal hover:underline py-1 inline-block">
                {language === "hi" ? "गोपनीयता नीति" : "Privacy & data"}
              </Link>
            </li>
          </ul>
        </div>

        {/* Verified Official Resources */}
        <div className="md:col-span-3">
          <h2 className="font-bold text-ink mb-3 text-xs uppercase tracking-wider">
            {t.footerOfficialHeading}
          </h2>
          <ul className="space-y-2 text-xs">
            <li>
              <a
                href="https://www.india.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-royal hover:underline inline-flex items-center gap-1 py-1"
              >
                <span>india.gov.in</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://www.digilocker.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-royal hover:underline inline-flex items-center gap-1 py-1"
              >
                <span>digilocker.gov.in</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                href="https://pgportal.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-royal hover:underline inline-flex items-center gap-1 py-1"
              >
                <span>pgportal.gov.in (CPGRAMS)</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-cloud border-t border-hairline px-4 py-4 text-xs text-ink-muted">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            {language === "hi"
              ? "शैक्षिक और नागरिक डिज़ाइन प्रदर्शन • कोई सरकारी संबद्धता नहीं"
              : "Educational & civic design prototype • No government affiliation"}
          </span>
          <span>&copy; {new Date().getFullYear()} SiddSynth • GovOne</span>
        </div>
      </div>
    </footer>
  );
}
