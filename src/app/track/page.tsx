"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAccessibility } from "@/context/AccessibilityContext";
import {
  SEEDED_DEMO_RECORDS,
  DemoRunRecord,
  loadDemoRuns,
  clearAllDemoData,
  purgeLegacyPersonalStorage,
} from "@/utils/prototypeDemo";
import {
  Search,
  FlaskConical,
  AlertCircle,
  Trash2,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

const SIMULATED_STAGES: {
  id: DemoRunRecord["simulatedStage"];
  labelEn: string;
  labelHi: string;
  descEn: string;
  descHi: string;
}[] = [
  {
    id: "Demo Submitted",
    labelEn: "Demo Submitted",
    labelHi: "डेमो सबमिट किया गया",
    descEn: "Simulated walkthrough step recorded locally in the prototype.",
    descHi: "प्रोटोटाइप में स्थानीय रूप से रिकॉर्ड किया गया सिम्युलेटेड चरण।",
  },
  {
    id: "Simulated Doc Check",
    labelEn: "Simulated Doc Check",
    labelHi: "सिम्युलेटेड दस्तावेज़ जाँच",
    descEn: "Illustrates how an official portal communicates document verification.",
    descHi: "दिखाता है कि आधिकारिक पोर्टल दस्तावेज़ जाँच की स्थिति कैसे दिखा सकता है।",
  },
  {
    id: "Simulated Review",
    labelEn: "Simulated Review",
    labelHi: "सिम्युलेटेड समीक्षा",
    descEn: "Example intermediate stage — no real department officer review occurs here.",
    descHi: "उदाहरण मध्यवर्ती चरण — यहाँ कोई वास्तविक सरकारी समीक्षा नहीं होती।",
  },
  {
    id: "Demo Complete",
    labelEn: "Demo Complete",
    labelHi: "डेमो पूर्ण",
    descEn: "Illustrative final state showing how completion notices could look.",
    descHi: "पूर्णता संदेश का उदाहरण दर्शाने वाला अंतिम डेमो चरण।",
  },
];

function TrackContent() {
  const searchParams = useSearchParams();
  const refParam = searchParams.get("ref") || "";
  const { language } = useAccessibility();
  const isHi = language === "hi";

  const [searchRef, setSearchRef] = useState(refParam);
  const [activeRecord, setActiveRecord] = useState<DemoRunRecord | null>(null);
  const [searchAttempted, setSearchAttempted] = useState(false);
  const [clearedNotice, setClearedNotice] = useState(false);

  const lookupDemoRecord = (rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) return;

    const browserRuns = loadDemoRuns();
    const localMatch = browserRuns.find((r) => r.ref.toUpperCase() === clean);
    if (localMatch) {
      setActiveRecord(localMatch);
      setSearchAttempted(true);
      return;
    }

    const seeded = SEEDED_DEMO_RECORDS[clean];
    setActiveRecord(seeded || null);
    setSearchAttempted(true);
  };

  useEffect(() => {
    purgeLegacyPersonalStorage();
    if (refParam) {
      setSearchRef(refParam);
      lookupDemoRecord(refParam);
    }
  }, [refParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    lookupDemoRecord(searchRef);
  };

  const handleClear = () => {
    clearAllDemoData();
    setActiveRecord(null);
    setSearchAttempted(false);
    setClearedNotice(true);
  };

  const stageIndex = activeRecord
    ? SIMULATED_STAGES.findIndex((s) => s.id === activeRecord.simulatedStage)
    : -1;

  return (
    <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-4 py-8 flex-1 w-full text-left focus:outline-none space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/prototype"
          className="inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-xl text-sm font-semibold text-royal hover:bg-sky/50"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{isHi ? "प्रोटोटाइप सैंडबॉक्स" : "Back to Prototype Sandbox"}</span>
        </Link>

        <button
          type="button"
          onClick={handleClear}
          className="min-h-[40px] px-3.5 py-1.5 rounded-xl border border-danger/40 bg-danger-soft text-danger hover:bg-danger hover:text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isHi ? "डेमो डेटा मिटाएँ" : "Clear stored demo data"}</span>
        </button>
      </div>

      {/* Mandatory Simulation Banner */}
      <div className="rounded-2xl bg-marigold-soft border-2 border-marigold p-5 space-y-1.5">
        <div className="inline-flex items-center gap-2 text-xs font-bold bg-ink text-white px-3 py-1 rounded-full">
          <FlaskConical className="w-3.5 h-3.5 text-marigold" aria-hidden="true" />
          <span>{isHi ? "डेमो स्थिति ट्रैकर" : "Simulated Tracking Viewer"}</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-ink">
          {isHi
            ? "यह एक सिमुलेशन है। किसी भी सरकारी विभाग को कोई आवेदन नहीं भेजा जाएगा।"
            : "This is a simulation. No application will be submitted to any government department."}
        </h1>
        <p className="text-xs text-ink-muted leading-relaxed">
          {isHi
            ? "यहाँ केवल काल्पनिक DEMO कोड दिखाए जाते हैं। यह वास्तविक सरकारी स्थिति या अधिकारी अनुमोदन नहीं दर्शाता।"
            : "Only fictional DEMO reference IDs and sample stages are shown here. Real application tracking happens on each official portal."}
        </p>
      </div>

      {clearedNotice && (
        <div role="status" className="rounded-xl bg-forest-soft border border-forest/30 p-3 text-xs font-semibold text-forest flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isHi ? "स्थानीय डेमो डेटा हटा दिया गया है।" : "Stored browser demo data has been cleared."}
          </span>
        </div>
      )}

      {/* Search Form */}
      <form onSubmit={handleSubmit} className="rounded-2xl bg-surface border border-hairline p-2.5 flex flex-col sm:flex-row gap-2">
        <label htmlFor="demo-ref-input" className="visually-hidden">
          {isHi ? "DEMO संदर्भ कोड दर्ज करें" : "Enter DEMO Reference ID"}
        </label>
        <div className="relative flex-1 flex items-center">
          <Search className="absolute left-3.5 w-4 h-4 text-royal pointer-events-none" aria-hidden="true" />
          <input
            id="demo-ref-input"
            type="text"
            value={searchRef}
            onChange={(e) => setSearchRef(e.target.value)}
            placeholder="DEMO-DLN-1402"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-cloud text-sm font-semibold text-ink focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={!searchRef.trim()}
          className="min-h-[44px] px-6 py-2 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm cursor-pointer disabled:opacity-50"
        >
          {isHi ? "डेमो स्थिति देखें" : "Inspect demo ID"}
        </button>
      </form>

      {/* Result */}
      {activeRecord ? (
        <div className="space-y-6">
          <section className="rounded-2xl bg-surface border border-hairline p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
              <h2 className="text-base font-bold text-ink">
                {isHi ? "काल्पनिक डेमो रिकॉर्ड" : "Fictional Demo Record"}
              </h2>
              <span className="text-xs font-bold bg-marigold-soft text-ink border border-marigold px-3 py-1 rounded-full">
                {activeRecord.ref}
              </span>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs text-ink-muted">{isHi ? "सेवा:" : "Service:"}</dt>
                <dd className="font-bold text-ink mt-0.5">{activeRecord.serviceTitle}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">{isHi ? "सैंपल प्रोफ़ाइल:" : "Sample Profile:"}</dt>
                <dd className="font-semibold text-ink mt-0.5">{activeRecord.sampleProfileLabel}</dd>
              </div>
            </dl>

            {activeRecord.note && (
              <p className="text-xs text-ink-muted bg-cloud border border-hairline rounded-xl p-3">
                {activeRecord.note}
              </p>
            )}
          </section>

          <section className="rounded-2xl bg-surface border border-hairline p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-ink">
                {isHi ? "सिम्युलेटेड प्रक्रिया चरण (केवल उदाहरण)" : "Simulated processing stages (illustrative only)"}
              </h2>
              <p className="text-xs text-ink-muted">
                {isHi
                  ? "नोट: यह आपकी दस्तावेज़ तैयारी प्रगति से अलग है और किसी वास्तविक सरकारी अधिकारी की जाँच नहीं दर्शाता।"
                  : "Distinct from your personal preparation checklist — this illustrates possible portal status stages without connecting to real officials."}
              </p>
            </div>

            <ol className="space-y-4">
              {SIMULATED_STAGES.map((st, idx) => {
                const isDone = idx < stageIndex;
                const isCurrent = idx === stageIndex;
                return (
                  <li
                    key={st.id}
                    className={`rounded-xl border p-4 flex items-start gap-3.5 ${
                      isCurrent
                        ? "bg-sky/50 border-royal"
                        : isDone
                        ? "bg-forest-soft/60 border-forest/30"
                        : "bg-cloud border-hairline"
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        isCurrent
                          ? "bg-royal text-white"
                          : isDone
                          ? "bg-forest text-white"
                          : "bg-surface border border-control-border text-ink-muted"
                      }`}
                    >
                      {isDone ? "✓" : idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">
                        {isHi ? st.labelHi : st.labelEn}
                        {isCurrent && (
                          <span className="ml-2 text-[11px] font-bold bg-marigold text-ink px-2 py-0.5 rounded-full">
                            {isHi ? "वर्तमान डेमो चरण" : "Current demo stage"}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-ink-muted mt-1">
                        {isHi ? st.descHi : st.descEn}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
      ) : (
        searchAttempted && (
          <div className="rounded-2xl bg-surface border border-hairline p-6 text-center space-y-2">
            <AlertCircle className="w-8 h-8 text-royal mx-auto" aria-hidden="true" />
            <h2 className="text-base font-bold text-ink">
              {isHi ? "कोई DEMO रिकॉर्ड नहीं मिला" : "No DEMO record found"}
            </h2>
            <p className="text-sm text-ink-muted">
              {isHi
                ? "नीचे दिए गए प्री-सीडेड DEMO कोड में से एक चुनें या प्रोटोटाइप वॉकथ्रू चलाएँ।"
                : "Try one of the sample DEMO IDs below or run a simulated walkthrough first."}
            </p>
          </div>
        )
      )}

      {/* Pre-seeded Fictional Demo IDs */}
      <section className="rounded-2xl bg-surface border border-hairline p-6 space-y-3">
        <h2 className="text-sm font-bold text-ink">
          {isHi ? "परीक्षण के लिए सैंपल DEMO कोड" : "Sample DEMO IDs for testing"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.values(SEEDED_DEMO_RECORDS).map((rec) => (
            <button
              key={rec.ref}
              type="button"
              onClick={() => {
                setSearchRef(rec.ref);
                lookupDemoRecord(rec.ref);
              }}
              className="text-left rounded-xl bg-cloud hover:bg-sky border border-hairline hover:border-royal p-3.5 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm text-royal">{rec.ref}</span>
                <span className="text-[11px] font-semibold text-ink-muted">{rec.simulatedStage}</span>
              </div>
              <p className="text-xs text-ink-muted mt-1">{rec.serviceTitle}</p>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function TrackPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="flex-1 py-16 text-center text-sm text-ink-muted">Loading...</div>}>
        <TrackContent />
      </Suspense>
      <Footer />
    </>
  );
}
