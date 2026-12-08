"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAccessibility } from "@/context/AccessibilityContext";
import { purgeLegacyPersonalStorage } from "@/utils/prototypeDemo";
import { FlaskConical, Compass, ArrowRight } from "lucide-react";

export default function DashboardRedirectPage() {
  const { language } = useAccessibility();
  const isHi = language === "hi";

  useEffect(() => {
    purgeLegacyPersonalStorage();
  }, []);

  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-4 py-12 flex-1 w-full text-left focus:outline-none space-y-6">
        <div className="rounded-2xl bg-marigold-soft border-2 border-marigold p-6 sm:p-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold bg-ink text-white px-3 py-1 rounded-full">
            <FlaskConical className="w-3.5 h-3.5 text-marigold" aria-hidden="true" />
            <span>{isHi ? "प्रोटोटाइप सैंडबॉक्स" : "Prototype Sandbox"}</span>
          </div>
          <h1 className="text-2xl font-bold text-ink">
            {isHi
              ? "व्यक्तिगत डैशबोर्ड को सुरक्षित प्रोटोटाइप सैंडबॉक्स से बदल दिया गया है"
              : "Citizen guidance and prototype demos are now cleanly separated"}
          </h1>
          <p className="text-sm text-ink-muted leading-relaxed">
            {isHi
              ? "आपकी गोपनीयता की रक्षा के लिए GovOne अब कोई व्यक्तिगत प्रोफ़ाइल या आधार/पैन डेटा सहेजता नहीं है। सेवा खोजने के लिए नागरिक गाइड चुनें, या सिमुलेशन देखने के लिए प्रोटोटाइप सैंडबॉक्स खोलें।"
              : "To protect your privacy, GovOne no longer displays or stores personal profile identifiers. Choose Find a service for real preparation guides, or open the Prototype Sandbox to explore fictional simulations."}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center gap-2"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>{isHi ? "सेवा खोजें (मुख्य मोड)" : "Find a service"}</span>
            </Link>
            <Link
              href="/prototype"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-surface border border-control-border hover:bg-cloud text-ink font-bold text-sm inline-flex items-center gap-2"
            >
              <span>{isHi ? "प्रोटोटाइप सैंडबॉक्स खोलें" : "Open Prototype Sandbox"}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
