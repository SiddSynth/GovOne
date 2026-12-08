"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAccessibility } from "@/context/AccessibilityContext";
import { GovOneMark } from "@/components/CivicIllustrations";
import { ArrowLeft, ArrowRight, ShieldCheck, Search, FlaskConical, Lock } from "lucide-react";

export default function AboutPage() {
  const { language } = useAccessibility();
  const isHi = language === "hi";

  return (
    <>
      <Navbar />

      <main id="main-content" tabIndex={-1} className="max-w-4xl mx-auto px-4 py-10 flex-1 w-full text-left focus:outline-none space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-xl text-sm font-semibold text-royal hover:bg-sky/50"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{isHi ? "होम पर वापस जाएँ" : "Back to home"}</span>
          </Link>
        </div>

        <section className="rounded-2xl bg-surface border border-hairline p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3">
            <GovOneMark className="w-12 h-12 shrink-0" />
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-ink">
                {isHi ? "GovOne के बारे में" : "About GovOne"}
              </h1>
              <p className="text-sm text-forest font-semibold">
                {isHi
                  ? "सिद्धसिंथ (SiddSynth) द्वारा एक नागरिक प्रौद्योगिकी प्रयोग।"
                  : "A civic technology experiment by SiddSynth."}
              </p>
            </div>
          </div>

          <p className="text-base text-ink-muted leading-relaxed">
            {isHi
              ? "GovOne इस सरल विचार पर आधारित है कि सरकारी सेवाएँ विभागों के बजाय लोगों की रोज़मर्रा की जरूरतों के अनुसार व्यवस्थित होनी चाहिए। यह नागरिकों को यह समझने में मदद करता है कि उन्हें किस सेवा की जरूरत है, क्या दस्तावेज़ तैयार रखने हैं और आधिकारिक वेबसाइट पर कैसे जाना है।"
              : "GovOne is built around a simple idea: government services should be organised around people's lives, not government departments. It helps Indian citizens understand what service they need, prepare their documents before starting, and transition safely to official websites."}
          </p>

          <div className="rounded-xl bg-marigold-soft border border-marigold p-4 text-sm text-ink leading-relaxed">
            <strong>{isHi ? "स्वतंत्र शैक्षिक प्रोटोटाइप:" : "Independent educational status:"}</strong>{" "}
            {isHi
              ? "GovOne कोई आधिकारिक सरकारी पोर्टल नहीं है। इसका किसी भी सरकारी मंत्रालय या विभाग से कोई संबंध, अनुमति या लाइव डेटाबेस जुड़ाव नहीं है।"
              : "GovOne is an independent educational prototype, not an official government portal. It has no government affiliation, authorization, or live integration with government databases."}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-surface border border-hairline p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-sky text-royal flex items-center justify-center">
              <Search className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-ink">
              {isHi ? "यह कैसे काम करता है" : "How search & guidance work"}
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              {isHi
                ? "खोज प्रणाली बिना किसी महंगे AI या बाहरी API के एक पारदर्शी नियम-आधारित शब्दकोश (अंग्रेजी, हिंग्लिश और हिंदी देवनागरी) का उपयोग करती है। यदि कोई प्रश्न अस्पष्ट हो या हमारी 12 सेवाओं की सूची से बाहर हो, तो हम स्पष्ट रूप से बताते हैं।"
                : "Search uses a deterministic, client-friendly rule-based engine with Unicode normalization, stop-word filtering, English/Hinglish spelling variations, and Hindi Devanagari terms—with no LLM dependencies. When a query is ambiguous or outside our current 12-service directory, GovOne says so honestly."}
            </p>
          </div>

          <div className="rounded-2xl bg-surface border border-hairline p-6 space-y-3" id="privacy">
            <div className="w-10 h-10 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-ink">
              {isHi ? "गोपनीयता और डेटा सुरक्षा" : "Privacy by design"}
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              {isHi
                ? "GovOne आपका नाम, आधार, पैन, फोन नंबर, वाहन नंबर या कोई दस्तावेज़ एकत्र या सेव नहीं करता। केवल आपकी भाषा, कंट्रास्ट, टेक्स्ट आकार और चेकलिस्ट के टिक स्थानीय ब्राउज़र में सहेजे जाते हैं।"
                : "GovOne does not collect, request, or store Aadhaar numbers, PAN numbers, vehicle registrations, phone numbers, or uploaded documents. Only non-sensitive accessibility preferences and preparation checklist ticks are saved locally in your browser."}
            </p>
          </div>

          <div className="rounded-2xl bg-surface border border-hairline p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-forest-soft text-forest flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-ink">
              {isHi ? "सत्यापित बाहरी लिंक" : "Safe official redirection"}
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              {isHi
                ? "हर बाहरी वेबसाइट लिंक को एक स्पष्ट रूप से जाँची गई HTTPS Allowlist से सत्यापित किया जाता है (जिसमें सरकारी डोमेन और Protean eGov जैसे अधिकृत सेवा प्रदाता शामिल हैं)।"
                : "Every external destination is validated against an explicitly maintained HTTPS allowlist (including government domains and verified authorized service providers such as Protean eGov for PAN) before opening."}
            </p>
          </div>

          <div className="rounded-2xl bg-surface border border-hairline p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-marigold-soft text-ink flex items-center justify-center">
              <FlaskConical className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-ink">
              {isHi ? "अलग प्रोटोटाइप सैंडबॉक्स" : "Separate prototype sandbox"}
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              {isHi
                ? "DigiLocker प्रीफिल, नकली भुगतान और DEMO ट्रैकिंग जैसे प्रयोग मुख्य नागरिक मार्गदर्शन से पूरी तरह अलग रखे गए हैं और केवल काल्पनिक सैंपल प्रोफ़ाइल का उपयोग करते हैं।"
                : "Mock workflows—like sample DigiLocker prefill, simulated fee payment, and DEMO tracking—live in a separate Prototype Sandbox using fixed fictional sample citizen data."}
            </p>
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/services"
            className="min-h-[46px] px-6 py-2.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center gap-2"
          >
            <span>{isHi ? "सभी 12 सेवाएँ देखें" : "Browse all 12 services"}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/prototype"
            className="min-h-[46px] px-6 py-2.5 rounded-xl bg-marigold-soft border border-marigold text-ink font-bold text-sm inline-flex items-center gap-2"
          >
            <FlaskConical className="w-4 h-4" aria-hidden="true" />
            <span>{isHi ? "प्रोटोटाइप सैंडबॉक्स खोलें" : "Explore prototype sandbox"}</span>
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
