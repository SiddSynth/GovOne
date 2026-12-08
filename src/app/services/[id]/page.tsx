"use client";

import React, { use, useState, useEffect, useRef } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OfficialRedirectDialog from "@/components/OfficialRedirectDialog";
import { useAccessibility } from "@/context/AccessibilityContext";
import { translations } from "@/data/translations";
import { services, categories, departments, organisations, InfoCertainty } from "@/data/servicesRegistry";
import { CategoryIllustration } from "@/components/CivicIllustrations";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  ExternalLink,
  FlaskConical,
  HelpCircle,
  Info,
  MapPin,
  Printer,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

type JourneyStage = 1 | 2 | 3 | 4;

export default function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { language } = useAccessibility();
  const t = translations[language];

  const service = services.find((s) => s.id === id);

  const [activeStage, setActiveStage] = useState<JourneyStage>(1);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [eligibilityAnswers, setEligibilityAnswers] = useState<Record<string, boolean>>({});
  const [showEligibilitySummary, setShowEligibilitySummary] = useState(false);
  const [showRedirectDialog, setShowRedirectDialog] = useState(false);

  const stageHeadingRef = useRef<HTMLHeadingElement>(null);

  // Load non-sensitive checklist state from localStorage
  useEffect(() => {
    if (!service) return;
    try {
      const saved = localStorage.getItem(`govone-checklist-${service.id}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          setCheckedDocs(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [service]);

  if (!service) {
    return (
      <>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-4 py-16 text-center flex-1">
          <h1 className="text-2xl font-bold text-ink mb-2">
            {language === "hi" ? "सेवा नहीं मिली" : "Service not found"}
          </h1>
          <p className="text-sm text-ink-muted mb-6">
            {t.noMatchBody}
          </p>
          <Link
            href="/services"
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-royal text-white text-sm font-bold inline-flex items-center gap-2"
          >
            <span>{t.noMatchBrowseAll}</span>
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const category = categories.find((c) => c.id === service.categoryId);
  const department = departments.find((d) => d.id === service.deptId);
  const organisation = organisations.find((o) => o.code === department?.orgCode);

  const documents = service.requirements.filter((r) => r.type === "document");
  const mandatoryDocs = documents.filter((d) => d.isMandatory);
  const conditionalDocs = documents.filter((d) => !d.isMandatory);
  const eligibilityRules = service.requirements.filter((r) => r.type === "eligibility_rule");

  const checkedCount = documents.filter((d) => !!checkedDocs[d.id]).length;
  const totalDocs = documents.length;
  const progressPercent = totalDocs > 0 ? Math.round((checkedCount / totalDocs) * 100) : 0;

  const toggleDoc = (docId: string) => {
    setCheckedDocs((prev) => {
      const next = { ...prev, [docId]: !prev[docId] };
      try {
        localStorage.setItem(`govone-checklist-${service.id}`, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetChecklist = () => {
    setCheckedDocs({});
    try {
      localStorage.removeItem(`govone-checklist-${service.id}`);
    } catch {
      // ignore
    }
  };

  const goToStage = (stage: JourneyStage) => {
    setActiveStage(stage);
    setTimeout(() => {
      stageHeadingRef.current?.focus();
    }, 30);
  };

  const certaintyBadge = (certainty: InfoCertainty) => {
    if (certainty === "verified") {
      return {
        label: t.verifiedBadge,
        classes: "bg-forest-soft text-forest border-forest/25",
      };
    }
    if (certainty === "state_dependent") {
      return {
        label: t.stateDependentInfoBadge,
        classes: "bg-marigold-soft text-ink border-marigold",
      };
    }
    return {
      label: t.confirmPortalBadge,
      classes: "bg-sky text-royal border-sky-border",
    };
  };

  const allEligibilityYes =
    eligibilityRules.length > 0 && eligibilityRules.every((rule) => eligibilityAnswers[rule.id] === true);

  const serviceTitle = language === "hi" ? service.titleHi : service.title;
  const serviceDesc = language === "hi" ? service.descriptionHi : service.description;
  const deptName = language === "hi" ? department?.nameHi || "" : department?.name || "";

  const stages: { num: JourneyStage; label: string }[] = [
    { num: 1, label: t.journeyStage1 },
    { num: 2, label: t.journeyStage2 },
    { num: 3, label: t.journeyStage3 },
    { num: 4, label: t.journeyStage4 },
  ];

  const feeBadge = certaintyBadge(service.feeCertainty);
  const timeBadge = certaintyBadge(service.timelineCertainty);

  return (
    <>
      <Navbar />

      <main id="main-content" tabIndex={-1} className="max-w-5xl mx-auto px-4 py-8 flex-1 w-full text-left focus:outline-none">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-ink-muted no-print">
          <Link href="/" className="hover:text-royal hover:underline py-1">
            {t.navHome}
          </Link>
          <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          <Link href="/services" className="hover:text-royal hover:underline py-1">
            {t.backToAllServices}
          </Link>
          {category && (
            <>
              <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              <Link href={`/services?category=${category.id}`} className="hover:text-royal hover:underline py-1">
                {language === "hi" ? category.titleHi : category.title}
              </Link>
            </>
          )}
          <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="font-semibold text-ink truncate max-w-[220px] sm:max-w-md">
            {language === "hi" ? service.shortTitleHi : service.shortTitle}
          </span>
        </nav>

        {/* Service Hero Card */}
        <section className="rounded-2xl bg-surface border border-hairline p-6 sm:p-8 mb-6 print-avoid-break">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="flex items-start gap-4">
              <CategoryIllustration
                categoryId={service.categoryId}
                serviceId={service.id}
                className="w-16 h-16 shrink-0"
              />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  {category && (
                    <span
                      className="text-xs font-bold px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: category.pastelBg,
                        color: "#18223A",
                        border: `1px solid ${category.pastelBorder}`,
                      }}
                    >
                      {language === "hi" ? category.titleHi : category.title}
                    </span>
                  )}
                  {service.isStateSpecific && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold bg-marigold-soft text-ink px-3 py-1 rounded-full border border-marigold">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.stateDependentBadge}</span>
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-ink leading-tight">
                  {serviceTitle}
                </h1>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-3xl">
                  {serviceDesc}
                </p>
                <p className="text-xs text-ink-muted pt-1">
                  <span className="font-bold text-ink">{t.departmentLabel}:</span> {deptName}
                  {organisation ? ` • ${language === "hi" ? organisation.nameHi : organisation.name}` : ""}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-control-border bg-cloud hover:bg-sky text-ink font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer no-print"
            >
              <Printer className="w-4 h-4 text-royal" aria-hidden="true" />
              <span>{t.printGuide}</span>
            </button>
          </div>
        </section>

        {/* Your Service Journey Interactive Stepper */}
        <section aria-label={t.journeyTitle} className="space-y-6">
          <div className="no-print">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-royal">
                {t.journeyTitle}
              </h2>
              <span className="text-xs font-medium text-ink-muted">
                {language === "hi" ? "एक समय में एक कदम" : "One thing at a time."}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" role="tablist" aria-label={t.journeyTitle}>
              {stages.map((st) => {
                const isActive = activeStage === st.num;
                return (
                  <button
                    key={st.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => goToStage(st.num)}
                    className={`min-h-[48px] px-3.5 py-3 rounded-xl text-left text-xs sm:text-sm font-bold transition-colors cursor-pointer border ${
                      isActive
                        ? "bg-royal text-white border-royal"
                        : "bg-surface text-ink border-hairline hover:bg-sky/50"
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* STAGE 1: Understand the service */}
          <div className={`${activeStage === 1 ? "block" : "hidden print:block"} rounded-2xl bg-surface border border-hairline p-6 sm:p-8 space-y-6 print-avoid-break`}>
            <h2
              ref={activeStage === 1 ? stageHeadingRef : undefined}
              tabIndex={-1}
              className="text-xl font-bold text-ink focus:outline-none"
            >
              {t.journeyStage1} — {language === "hi" ? "यह सेवा किसके लिए है और क्या अपेक्षा रखें" : "What this service does and what to expect"}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-cloud border border-hairline p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-ink">
                  {language === "hi" ? "यह किसके लिए लागू है" : "Who this applies to"}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {language === "hi" ? service.applicabilityHi : service.applicability}
                </p>
              </div>

              <div className="rounded-xl bg-cloud border border-hairline p-4 space-y-2">
                <h3 className="text-sm font-bold text-ink">
                  {language === "hi" ? "सत्यापन और स्रोत स्थिति" : "Information verification"}
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold bg-forest-soft text-forest px-2.5 py-1 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {service.verification.status === "verified" ? t.verifiedBadge : t.confirmPortalBadge}
                    </span>
                  </span>
                  <span className="text-xs text-ink-muted">
                    {t.lastVerifiedLabel}: {service.verification.lastVerified}
                  </span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {language === "hi" ? service.verification.notesHi : service.verification.notesEn}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Fee guidance */}
              <div className="rounded-xl border border-hairline p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-ink">
                    <CreditCard className="w-4 h-4 text-royal" aria-hidden="true" />
                    <span>{language === "hi" ? "अनुमानित सरकारी शुल्क" : "Published fee guidance"}</span>
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${feeBadge.classes}`}>
                    {feeBadge.label}
                  </span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {language === "hi" ? service.estimatedFeesHi : service.estimatedFees}
                </p>
              </div>

              {/* Processing timeline guidance */}
              <div className="rounded-xl border border-hairline p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-ink">
                    <Clock className="w-4 h-4 text-royal" aria-hidden="true" />
                    <span>{language === "hi" ? "अनुमानित समय" : "Processing estimate"}</span>
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${timeBadge.classes}`}>
                    {timeBadge.label}
                  </span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {language === "hi" ? service.averageProcessingTimeHi : service.averageProcessingTime}
                </p>
              </div>
            </div>

            {/* State-dependent notice */}
            <div className="rounded-xl bg-sky/40 border border-sky-border p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-royal shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm text-ink leading-relaxed">
                <p className="font-bold">
                  {service.isStateSpecific
                    ? language === "hi"
                      ? "राज्य-आधारित नियम"
                      : "State-dependent details"
                    : language === "hi"
                    ? "केंद्रीय सेवा जानकारी"
                    : "Central portal guidance"}
                </p>
                <p className="text-ink-muted mt-0.5">
                  {language === "hi" ? service.stateGuidanceHi : service.stateGuidanceEn}
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2 no-print">
              <button
                type="button"
                onClick={() => goToStage(2)}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{language === "hi" ? "अगला: कागज़ तैयार करें" : "Next: Get your documents ready"}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* STAGE 2: Get your documents ready */}
          <div className={`${activeStage === 2 ? "block" : "hidden print:block"} rounded-2xl bg-surface border border-hairline p-6 sm:p-8 space-y-6 print-avoid-break`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2
                  ref={activeStage === 2 ? stageHeadingRef : undefined}
                  tabIndex={-1}
                  className="text-xl font-bold text-ink focus:outline-none"
                >
                  {t.journeyStage2} — {language === "hi" ? "अपने दस्तावेज़ इकट्ठा करें" : "Let's get your documents ready."}
                </h2>
                <p className="text-sm text-ink-muted mt-1">
                  {language === "hi"
                    ? "यह सूची केवल आपकी तैयारी के लिए है। यहाँ कोई दस्तावेज़ नंबर, फोटो या फ़ाइल नहीं ली जाती।"
                    : "No file uploads or document numbers needed here — tick off items as you gather them."}
                </p>
              </div>
              <button
                type="button"
                onClick={resetChecklist}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-control-border bg-cloud hover:bg-sky text-ink text-xs font-semibold inline-flex items-center gap-1.5 self-start cursor-pointer no-print"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.resetChecklist}</span>
              </button>
            </div>

            {/* Preparation Progress Bar */}
            <div className="rounded-xl bg-cloud border border-hairline p-4 space-y-2 no-print" aria-live="polite">
              <div className="flex items-center justify-between text-sm font-bold text-ink">
                <span>{t.checklistProgressTitle}</span>
                <span>
                  {checkedCount} / {totalDocs}{" "}
                  {language === "hi" ? "तैयार" : "ready"} ({progressPercent}%)
                </span>
              </div>
              <progress
                value={checkedCount}
                max={Math.max(1, totalDocs)}
                className="w-full h-3 rounded-full overflow-hidden accent-royal"
              />
              <p className="text-xs text-ink-muted">{t.checklistProgressDisclaimer}</p>
            </div>

            {/* Mandatory Documents */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-royal" aria-hidden="true" />
                <span>{language === "hi" ? "अनिवार्य दस्तावेज़" : "Required documents"}</span>
              </h3>

              <div className="space-y-2.5">
                {mandatoryDocs.map((doc) => {
                  const isChecked = !!checkedDocs[doc.id];
                  const checkboxId = `chk-${doc.id}`;
                  return (
                    <div
                      key={doc.id}
                      className={`rounded-xl border p-4 transition-colors flex items-start gap-3.5 ${
                        isChecked
                          ? "bg-forest-soft/60 border-forest/35"
                          : "bg-surface border-hairline hover:border-sky-border"
                      }`}
                    >
                      <input
                        id={checkboxId}
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleDoc(doc.id)}
                        className="mt-0.5 w-5 h-5 rounded accent-forest cursor-pointer shrink-0"
                      />
                      <label htmlFor={checkboxId} className="flex-1 cursor-pointer space-y-1">
                        <span className={`block text-sm font-medium leading-snug ${isChecked ? "line-through text-ink-muted" : "text-ink"}`}>
                          {language === "hi" ? doc.descriptionHi : doc.description}
                        </span>
                        <span className="inline-block text-[11px] font-bold bg-sky text-royal px-2 py-0.5 rounded-full">
                          {t.mandatoryLabel}
                        </span>
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Conditional Documents */}
            {conditionalDocs.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-marigold border border-ink/40" aria-hidden="true" />
                  <span>{language === "hi" ? "स्थिति के अनुसार आवश्यक दस्तावेज़" : "Conditional documents (if applicable)"}</span>
                </h3>

                <div className="space-y-2.5">
                  {conditionalDocs.map((doc) => {
                    const isChecked = !!checkedDocs[doc.id];
                    const checkboxId = `chk-${doc.id}`;
                    const note = language === "hi" ? doc.conditionNoteHi : doc.conditionNote;
                    return (
                      <div
                        key={doc.id}
                        className={`rounded-xl border p-4 transition-colors flex items-start gap-3.5 ${
                          isChecked
                            ? "bg-forest-soft/60 border-forest/35"
                            : "bg-surface border-hairline hover:border-sky-border"
                        }`}
                      >
                        <input
                          id={checkboxId}
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleDoc(doc.id)}
                          className="mt-0.5 w-5 h-5 rounded accent-forest cursor-pointer shrink-0"
                        />
                        <label htmlFor={checkboxId} className="flex-1 cursor-pointer space-y-1">
                          <span className={`block text-sm font-medium leading-snug ${isChecked ? "line-through text-ink-muted" : "text-ink"}`}>
                            {language === "hi" ? doc.descriptionHi : doc.description}
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-block text-[11px] font-bold bg-marigold-soft text-ink px-2 py-0.5 rounded-full border border-marigold">
                              {t.conditionalLabel}
                            </span>
                            {note && <span className="text-xs text-ink-muted">{note}</span>}
                          </div>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quick Eligibility Self-Check */}
            {eligibilityRules.length > 0 && (
              <div className="rounded-xl bg-cloud border border-hairline p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-royal" aria-hidden="true" />
                  <h3 className="text-base font-bold text-ink">{t.eligibilityTitle}</h3>
                </div>

                <div className="space-y-4">
                  {eligibilityRules.map((rule) => (
                    <fieldset key={rule.id} className="space-y-2">
                      <legend className="text-sm font-medium text-ink leading-relaxed">
                        {language === "hi" ? rule.descriptionHi : rule.description}
                      </legend>
                      <div className="flex gap-5">
                        <label className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer min-h-[36px]">
                          <input
                            type="radio"
                            name={`elig-${rule.id}`}
                            checked={eligibilityAnswers[rule.id] === true}
                            onChange={() => {
                              setEligibilityAnswers((p) => ({ ...p, [rule.id]: true }));
                              setShowEligibilitySummary(false);
                            }}
                            className="w-4 h-4 accent-royal"
                          />
                          <span>{language === "hi" ? "हाँ" : "Yes"}</span>
                        </label>
                        <label className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer min-h-[36px]">
                          <input
                            type="radio"
                            name={`elig-${rule.id}`}
                            checked={eligibilityAnswers[rule.id] === false}
                            onChange={() => {
                              setEligibilityAnswers((p) => ({ ...p, [rule.id]: false }));
                              setShowEligibilitySummary(false);
                            }}
                            className="w-4 h-4 accent-royal"
                          />
                          <span>{language === "hi" ? "नहीं" : "No"}</span>
                        </label>
                      </div>
                    </fieldset>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowEligibilitySummary(true)}
                  className="min-h-[44px] px-5 py-2 rounded-xl border border-royal text-royal hover:bg-royal hover:text-white font-bold text-sm transition-colors cursor-pointer no-print"
                >
                  {t.eligibilityAction}
                </button>

                {showEligibilitySummary && (
                  <div
                    role="status"
                    className={`rounded-xl p-4 border text-sm ${
                      allEligibilityYes
                        ? "bg-forest-soft border-forest/30 text-forest"
                        : "bg-marigold-soft border-marigold text-ink"
                    }`}
                  >
                    <p className="font-bold">
                      {allEligibilityYes
                        ? language === "hi"
                          ? "आपके उत्तर सामान्य शर्तों के अनुरूप हैं"
                          : "Your answers align with standard guidance"
                        : language === "hi"
                        ? "आगे बढ़ने से पहले कृपया पात्रता नियम दोबारा जांचें"
                        : "Please double-check official rules before applying"}
                    </p>
                    <p className="text-xs mt-1 opacity-90">
                      {language === "hi"
                        ? "यह केवल एक स्व-जाँच है; अंतिम पात्रता का निर्णय केवल आधिकारिक पोर्टल/विभाग द्वारा किया जाता है।"
                        : "This is a self-check guide only. Final eligibility is determined solely by the official authority."}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap justify-between gap-3 pt-2 no-print">
              <button
                type="button"
                onClick={() => goToStage(1)}
                className="min-h-[46px] px-5 py-2.5 rounded-xl border border-control-border bg-surface hover:bg-cloud text-ink font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{t.prevStepBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => goToStage(3)}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{language === "hi" ? "अगला: आधिकारिक प्रक्रिया देखें" : "Next: Review official process"}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* STAGE 3: Review the official process */}
          <div className={`${activeStage === 3 ? "block" : "hidden print:block"} rounded-2xl bg-surface border border-hairline p-6 sm:p-8 space-y-6 print-avoid-break`}>
            <h2
              ref={activeStage === 3 ? stageHeadingRef : undefined}
              tabIndex={-1}
              className="text-xl font-bold text-ink focus:outline-none"
            >
              {t.journeyStage3} — {language === "hi" ? "आधिकारिक पोर्टल पर क्या होगा" : "What happens on the official website"}
            </h2>

            <ol className="space-y-4">
              {service.steps.map((step) => (
                <li
                  key={step.number}
                  className="rounded-xl bg-cloud border border-hairline p-4 sm:p-5 flex items-start gap-4"
                >
                  <span className="w-8 h-8 rounded-xl bg-royal text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {step.number}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-ink">
                      {language === "hi" ? step.titleHi : step.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {language === "hi" ? step.instructionsHi : step.instructions}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex flex-wrap justify-between gap-3 pt-2 no-print">
              <button
                type="button"
                onClick={() => goToStage(2)}
                className="min-h-[46px] px-5 py-2.5 rounded-xl border border-control-border bg-surface hover:bg-cloud text-ink font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{t.prevStepBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => goToStage(4)}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{language === "hi" ? "अगला: आधिकारिक पोर्टल पर जाएँ" : "Next: Continue to official portal"}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* STAGE 4: Continue to the official portal */}
          <div className={`${activeStage === 4 ? "block" : "hidden print:block"} rounded-2xl bg-surface border border-hairline p-6 sm:p-8 space-y-6 print-avoid-break`}>
            <h2
              ref={activeStage === 4 ? stageHeadingRef : undefined}
              tabIndex={-1}
              className="text-xl font-bold text-ink focus:outline-none"
            >
              {t.journeyStage4} —{" "}
              {language === "hi"
                ? "अब आप आधिकारिक वेबसाइट पर जाने के लिए तैयार हैं।"
                : "You're ready to continue on the official website."}
            </h2>

            <div className="rounded-xl bg-forest-soft border border-forest/25 p-5 space-y-3">
              <div className="flex items-center gap-2 text-forest font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  {language === "hi"
                    ? `तैयारी चेकलिस्ट: ${totalDocs} में से ${checkedCount} दस्तावेज़ चिह्नित`
                    : `Preparation checklist: ${checkedCount} of ${totalDocs} items checked`}
                </span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">
                {language === "hi" ? service.officialPortalNextStepsHi : service.officialPortalNextSteps}
              </p>
              <p className="text-xs text-ink-muted">
                {t.checklistProgressDisclaimer}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 no-print">
              <button
                type="button"
                onClick={() => setShowRedirectDialog(true)}
                className="min-h-[50px] px-6 py-3 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{t.continueOfficialBtn}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[50px] px-5 py-3 rounded-xl border border-control-border bg-cloud hover:bg-sky text-ink font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-royal" aria-hidden="true" />
                <span>{t.printGuide}</span>
              </button>
            </div>

            <div className="flex justify-start pt-1 no-print">
              <button
                type="button"
                onClick={() => goToStage(3)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-hairline hover:bg-cloud text-ink-muted font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.prevStepBtn}</span>
              </button>
            </div>
          </div>

          {/* Clearly Separated Prototype Walkthrough Option */}
          {service.hasMockForm && (
            <div className="rounded-2xl bg-marigold-soft/60 border border-marigold p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
                  <FlaskConical className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === "hi"
                      ? "शैक्षिक प्रोटोटाइप मोड (सिमुलेशन)"
                      : "Educational prototype mode (simulation)"}
                  </span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {language === "hi"
                    ? "काल्पनिक सैंपल नागरिक डेटा के साथ देखें कि ऑनलाइन फॉर्म कैसा दिखता है। कोई वास्तविक आवेदन नहीं भेजा जाएगा।"
                    : "Explore a guided form simulation using fictional sample citizen data. No real personal data is entered or submitted."}
                </p>
              </div>
              <Link
                href={`/services/${service.id}/apply`}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-forest hover:bg-ink text-white font-bold text-sm inline-flex items-center justify-center gap-2 shrink-0"
              >
                <span>
                  {language === "hi" ? "सिमुलेशन देखें" : "Open prototype simulation"}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>
      </main>

      <OfficialRedirectDialog
        isOpen={showRedirectDialog}
        onClose={() => setShowRedirectDialog(false)}
        serviceTitle={serviceTitle}
        departmentName={deptName}
        destinationUrl={service.officialDeepLink}
        nextSteps={language === "hi" ? service.officialPortalNextStepsHi : service.officialPortalNextSteps}
      />

      <Footer />
    </>
  );
}
