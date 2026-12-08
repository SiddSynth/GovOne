"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAccessibility } from "@/context/AccessibilityContext";
import { services } from "@/data/servicesRegistry";
import {
  SAMPLE_CITIZENS,
  loadDemoRuns,
  clearAllDemoData,
  DemoRunRecord,
} from "@/utils/prototypeDemo";
import {
  FlaskConical,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Trash2,
  UserCheck,
  Search,
  AlertCircle,
} from "lucide-react";

export default function PrototypeSandboxPage() {
  const { language } = useAccessibility();
  const isHi = language === "hi";

  const [demoRuns, setDemoRuns] = useState<DemoRunRecord[]>([]);
  const [clearedNotice, setClearedNotice] = useState(false);

  useEffect(() => {
    setDemoRuns(loadDemoRuns());
  }, []);

  const handleClearDemoData = () => {
    clearAllDemoData();
    setDemoRuns([]);
    setClearedNotice(true);
  };

  const interactiveServices = services.filter((s) => s.hasMockForm);

  return (
    <>
      <Navbar />

      <main id="main-content" tabIndex={-1} className="max-w-5xl mx-auto px-4 py-8 flex-1 w-full text-left focus:outline-none space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-xl text-sm font-semibold text-royal hover:bg-sky/50"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{isHi ? "नागरिक सेवा गाइड पर वापस जाएँ" : "Back to Find a service"}</span>
          </Link>

          <Link
            href="/track"
            className="min-h-[42px] px-4 py-2 rounded-xl border border-control-border bg-surface hover:bg-sky/40 text-ink font-semibold text-sm inline-flex items-center gap-2"
          >
            <Search className="w-4 h-4 text-royal" aria-hidden="true" />
            <span>{isHi ? "डेमो ट्रैकिंग देखें" : "Open demo tracking"}</span>
          </Link>
        </div>

        {/* Mandatory Simulation Banner */}
        <section className="rounded-2xl bg-marigold-soft border-2 border-marigold p-6 sm:p-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold bg-ink text-white px-3 py-1 rounded-full">
            <FlaskConical className="w-3.5 h-3.5 text-marigold" aria-hidden="true" />
            <span>{isHi ? "प्रोटोटाइप सैंडबॉक्स मोड" : "Prototype Sandbox Mode"}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink">
            {isHi
              ? "यह एक सिमुलेशन है। किसी भी सरकारी विभाग को कोई आवेदन नहीं भेजा जाएगा।"
              : "This is a simulation. No application will be submitted to any government department."}
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-3xl">
            {isHi
              ? "यह अलग वातावरण दिखाता है कि भविष्य में एक एकीकृत नागरिक सेवा अनुभव कैसा दिख सकता है। यहाँ केवल निश्चित काल्पनिक सैंपल प्रोफ़ाइल का उपयोग होता है — कृपया कोई वास्तविक आधार, पैन या फोन नंबर न डालें।"
              : "This separate demonstration space shows what a unified citizen-service workflow could feel like. It uses fixed fictional sample citizen profiles and DEMO reference IDs—no real Aadhaar, PAN, vehicle numbers, or payments are collected."}
          </p>
        </section>

        {/* Fixed Sample Citizen Profiles */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-ink">
            {isHi ? "काल्पनिक सैंपल नागरिक प्रोफ़ाइल" : "Fixed fictional sample citizens"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SAMPLE_CITIZENS.map((citizen) => (
              <div
                key={citizen.id}
                className="rounded-2xl bg-surface border border-hairline p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-sky text-royal flex items-center justify-center">
                      <UserCheck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-ink">
                        {isHi ? citizen.displayNameHi : citizen.displayName}
                      </h3>
                      <p className="text-xs text-ink-muted">{citizen.sampleCity}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold bg-marigold-soft text-ink border border-marigold px-2.5 py-0.5 rounded-full">
                    {isHi ? "केवल डेमो" : "Fictional demo"}
                  </span>
                </div>
                <dl className="grid grid-cols-2 gap-2 text-xs bg-cloud rounded-xl p-3 border border-hairline">
                  <div>
                    <dt className="text-ink-muted">Sample ID:</dt>
                    <dd className="font-semibold text-ink">{citizen.sampleRefCode}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-muted">Sample Vehicle:</dt>
                    <dd className="font-semibold text-ink">{citizen.sampleVehicleRef}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* Walkthrough Links */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-ink">
            {isHi ? "सिम्युलेटेड सेवा वॉकथ्रू आज़माएँ" : "Try a simulated application walkthrough"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {interactiveServices.map((srv) => (
              <div
                key={srv.id}
                className="rounded-2xl bg-surface border border-hairline p-5 flex flex-col justify-between gap-4 hover:border-royal transition-colors"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-forest bg-forest-soft px-2.5 py-0.5 rounded-full inline-block">
                    {isHi ? "सिमुलेशन" : "Simulated walkthrough"}
                  </span>
                  <h3 className="text-base font-bold text-ink">
                    {isHi ? srv.titleHi : srv.title}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed line-clamp-2">
                    {isHi ? srv.descriptionHi : srv.description}
                  </p>
                </div>

                <Link
                  href={`/services/${srv.id}/apply`}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>{isHi ? "डेमो शुरू करें" : "Launch simulation"}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Local Demo Run History & Privacy Clear Control */}
        <section className="rounded-2xl bg-surface border border-hairline p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-ink">
                {isHi ? "आपकी हालिया डेमो प्रविष्टियाँ" : "Recent demo walkthroughs in this browser"}
              </h2>
              <p className="text-xs text-ink-muted mt-0.5">
                {isHi
                  ? "कोई भी वास्तविक व्यक्तिगत पहचान संग्रहीत नहीं की जाती — केवल DEMO कोड और सेवा का नाम सहेजा जाता है।"
                  : "Zero personal identifiers are stored — only non-sensitive DEMO reference IDs and sample scenario names."}
              </p>
            </div>
            <button
              type="button"
              onClick={handleClearDemoData}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-danger/40 bg-danger-soft text-danger hover:bg-danger hover:text-white font-bold text-xs inline-flex items-center gap-2 cursor-pointer transition-colors self-start"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>{isHi ? "सहेजा गया डेमो डेटा मिटाएँ" : "Clear stored demo data"}</span>
            </button>
          </div>

          {clearedNotice && (
            <div role="status" className="rounded-xl bg-forest-soft border border-forest/30 p-3 text-xs font-semibold text-forest flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isHi
                  ? "ब्राउज़र में सहेजा गया सभी डेमो और पुराना डेटा हटा दिया गया है।"
                  : "All stored demo records (and any legacy prototype storage) have been removed from this browser."}
              </span>
            </div>
          )}

          {demoRuns.length > 0 ? (
            <div className="space-y-2.5">
              {demoRuns.map((run) => (
                <div
                  key={run.ref}
                  className="rounded-xl bg-cloud border border-hairline p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold bg-marigold-soft text-ink px-2.5 py-0.5 rounded-full border border-marigold">
                        {run.ref}
                      </span>
                      <span className="font-bold text-sm text-ink">{run.serviceTitle}</span>
                    </div>
                    <p className="text-xs text-ink-muted mt-1">
                      {run.sampleProfileLabel} • {run.simulatedStage}
                    </p>
                  </div>
                  <Link
                    href={`/track?ref=${run.ref}`}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-sky text-royal hover:bg-royal hover:text-white font-bold text-xs inline-flex items-center gap-1.5 transition-colors self-start sm:self-center"
                  >
                    <span>{isHi ? "डेमो स्थिति देखें" : "Inspect demo stages"}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-cloud border border-hairline p-6 text-center text-sm text-ink-muted flex flex-col items-center gap-2">
              <AlertCircle className="w-5 h-5 text-ink-muted" aria-hidden="true" />
              <p>
                {isHi
                  ? "अभी कोई डेमो वॉकथ्रू सहेजा नहीं गया है। ऊपर से किसी सेवा का सिमुलेशन शुरू करें।"
                  : "No demo runs recorded yet in this browser. Launch any simulation above or inspect pre-seeded DEMO IDs in Demo Tracking."}
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
