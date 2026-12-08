"use client";

import React, { useState, useEffect, useRef, useId } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAccessibility } from "@/context/AccessibilityContext";
import { translations } from "@/data/translations";
import { categories, services, departments, organisations } from "@/data/servicesRegistry";
import { processSearch, getQuerySuggestions, SearchResponse, AutocompleteSuggestion } from "@/utils/searchEngine";
import { CategoryIllustration, ChecklistGuideIllustration } from "@/components/CivicIllustrations";
import {
  Search,
  ArrowRight,
  MapPin,
  X,
  HelpCircle,
  FlaskConical,
  ExternalLink,
  CheckCircle2,
  Info,
} from "lucide-react";

const INDIAN_STATES = [
  "All India",
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Delhi",
  "Gujarat",
  "Haryana",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
];

const EXAMPLE_QUERIES = [
  { text: "Mujhe driving licence renew karwana hai.", langHint: "Hinglish" },
  { text: "मेरी गाड़ी का चालान कैसे चेक करूँ?", langHint: "हिन्दी" },
  { text: "I need a new passport.", langHint: "English" },
  { text: "How do I check my PF balance?", langHint: "English" },
];

export default function HomePage() {
  const { language } = useAccessibility();
  const t = translations[language];

  const [searchQuery, setSearchQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [selectedState, setSelectedState] = useState("All India");
  const [searchResponse, setSearchResponse] = useState<SearchResponse | null>(null);

  // Accessible combobox state
  const [suggestions, setSuggestions] = useState<AutocompleteSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const comboboxContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);

  const searchInputId = useId();
  const listboxId = useId();
  const stateSelectId = useId();
  const stateHelpId = useId();

  // Live search update as user types or submits
  useEffect(() => {
    const activeQ = submittedQuery || searchQuery;
    if (activeQ.trim().length > 0) {
      const res = processSearch(activeQ, selectedState);
      setSearchResponse(res);
    } else {
      setSearchResponse(null);
    }
  }, [searchQuery, submittedQuery, selectedState]);

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (comboboxContainerRef.current && !comboboxContainerRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    setSubmittedQuery("");
    setActiveIndex(-1);
    if (val.trim().length > 0) {
      setSuggestions(getQuerySuggestions(val, language));
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const runExplicitSearch = (queryToRun: string) => {
    const trimmed = queryToRun.trim();
    setShowSuggestions(false);
    setActiveIndex(-1);
    if (!trimmed) {
      setSearchResponse(null);
      return;
    }
    setSearchQuery(trimmed);
    setSubmittedQuery(trimmed);
    const res = processSearch(trimmed, selectedState);
    setSearchResponse(res);
    setTimeout(() => {
      resultsHeadingRef.current?.focus();
    }, 40);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      selectSuggestion(suggestions[activeIndex]);
      return;
    }
    runExplicitSearch(searchQuery);
  };

  const selectSuggestion = (sug: AutocompleteSuggestion) => {
    setShowSuggestions(false);
    setActiveIndex(-1);
    runExplicitSearch(sug.query);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!showSuggestions) {
        const list = getQuerySuggestions(searchQuery, language);
        setSuggestions(list);
        setShowSuggestions(list.length > 0);
        setActiveIndex(0);
      } else if (suggestions.length > 0) {
        setActiveIndex((prev) => (prev + 1) % suggestions.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (showSuggestions && suggestions.length > 0) {
        setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
      setActiveIndex(-1);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSubmittedQuery("");
    setSearchResponse(null);
    setSuggestions([]);
    setShowSuggestions(false);
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  const activeDescendantId =
    showSuggestions && activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined;

  return (
    <>
      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 w-full focus:outline-none">
        {/* Hero & Search Section */}
        <section className="bg-surface border-b border-hairline">
          <div className="max-w-4xl mx-auto px-4 pt-10 pb-10 sm:pt-14 sm:pb-12 text-left">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-7">
              <div className="space-y-3 max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-forest bg-forest-soft px-3.5 py-1.5 rounded-full">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.heroEyebrow}</span>
                </p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-ink leading-[1.15] tracking-tight">
                  {t.heroTitle}
                </h1>
                <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                  {t.heroSubtitle}
                </p>
              </div>
              <div className="hidden md:block shrink-0">
                <ChecklistGuideIllustration className="w-24 h-24" />
              </div>
            </div>

            {/* Accessible Search Form */}
            <search>
              <form onSubmit={handleFormSubmit} className="space-y-3" noValidate>
                <div
                  ref={comboboxContainerRef}
                  className="relative bg-cloud border-2 border-royal rounded-2xl p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-xs"
                >
                  <label htmlFor={searchInputId} className="visually-hidden">
                    {t.searchLabel}
                  </label>
                  <div className="relative flex-1 flex items-center min-w-0">
                    <Search
                      className="absolute left-3.5 w-5 h-5 text-royal pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      ref={inputRef}
                      id={searchInputId}
                      type="text"
                      role="combobox"
                      aria-autocomplete="list"
                      aria-expanded={showSuggestions && suggestions.length > 0}
                      aria-controls={listboxId}
                      aria-activedescendant={activeDescendantId}
                      value={searchQuery}
                      onChange={handleQueryChange}
                      onKeyDown={handleInputKeyDown}
                      onFocus={() => {
                        if (searchQuery.trim().length > 0) {
                          const list = getQuerySuggestions(searchQuery, language);
                          setSuggestions(list);
                          setShowSuggestions(list.length > 0);
                        }
                      }}
                      placeholder={t.searchPlaceholder}
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="search"
                      className="w-full pl-11 pr-11 py-3 min-h-[48px] text-base text-ink bg-transparent placeholder:text-ink-muted/75 focus:outline-none rounded-xl"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={clearSearch}
                        aria-label={t.searchClear}
                        className="absolute right-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-ink-muted hover:text-ink hover:bg-sky/50 cursor-pointer"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="min-h-[48px] px-7 py-3 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-base transition-colors shrink-0 cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span>{t.searchButton}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {/* Accessible Autocomplete Listbox */}
                  {showSuggestions && suggestions.length > 0 && (
                    <ul
                      id={listboxId}
                      role="listbox"
                      aria-label={language === "hi" ? "खोज सुझाव" : "Search suggestions"}
                      className="absolute left-0 right-0 top-full mt-2 bg-surface border border-sky-border rounded-2xl shadow-lg z-30 overflow-hidden divide-y divide-hairline"
                    >
                      {suggestions.map((sug, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                          <li
                            key={`${sug.query}-${idx}`}
                            id={`${listboxId}-option-${idx}`}
                            role="option"
                            aria-selected={isActive}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              selectSuggestion(sug);
                            }}
                            className={`px-4 py-3.5 min-h-[48px] flex items-center justify-between gap-3 cursor-pointer text-sm sm:text-base transition-colors ${
                              isActive ? "bg-sky text-ink font-semibold" : "text-ink hover:bg-cloud"
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <Search className="w-4 h-4 text-royal shrink-0" aria-hidden="true" />
                              <span className="truncate">{sug.label}</span>
                            </span>
                            <ArrowRight className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* Optional Location Selector */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <label
                      htmlFor={stateSelectId}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink"
                    >
                      <MapPin className="w-4 h-4 text-royal" aria-hidden="true" />
                      <span>{t.locationLabel}:</span>
                    </label>
                    <select
                      id={stateSelectId}
                      aria-describedby={stateHelpId}
                      value={selectedState}
                      onChange={(e) => setSelectedState(e.target.value)}
                      className="min-h-[40px] px-3 py-1.5 rounded-xl border border-control-border bg-surface text-sm font-semibold text-ink cursor-pointer"
                    >
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <p id={stateHelpId} className="text-xs text-ink-muted">
                    {t.locationHelp}
                  </p>
                </div>
              </form>
            </search>

            {/* Example Need Prompts (English, Hinglish & Hindi Devanagari) */}
            <div className="mt-6 pt-5 border-t border-hairline">
              <p className="text-xs font-bold text-ink-muted mb-2.5">{t.tryExamplesLabel}</p>
              <div className="flex flex-wrap gap-2">
                {EXAMPLE_QUERIES.map((example) => (
                  <button
                    key={example.text}
                    type="button"
                    onClick={() => runExplicitSearch(example.text)}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl bg-cloud hover:bg-sky border border-hairline hover:border-sky-border text-xs sm:text-sm font-medium text-ink transition-colors cursor-pointer text-left"
                  >
                    {example.text}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Live Search Results Region */}
        <div className="max-w-4xl mx-auto px-4 pt-8" aria-live="polite">
          {searchResponse && (
            <section aria-labelledby="search-results-heading" className="space-y-5 pb-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  id="search-results-heading"
                  ref={resultsHeadingRef}
                  tabIndex={-1}
                  className="text-xl font-bold text-ink focus:outline-none"
                >
                  {t.resultsHeading} ({searchResponse.results.length})
                </h2>
                {selectedState !== "All India" && (
                  <span className="text-xs font-semibold bg-sky text-royal px-3 py-1 rounded-full">
                    {selectedState}
                  </span>
                )}
              </div>

              {/* Ambiguous Query Disambiguation Prompt */}
              {searchResponse.isAmbiguous && searchResponse.disambiguationPrompt && (
                <div className="rounded-2xl bg-marigold-soft border border-marigold p-4 sm:p-5 flex items-start gap-3">
                  <HelpCircle className="w-5 h-5 text-ink shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-ink">
                      {language === "hi"
                        ? searchResponse.disambiguationPromptHi
                        : searchResponse.disambiguationPrompt}
                    </p>
                    <p className="text-xs text-ink-muted">{t.didYouMeanHeading}</p>
                  </div>
                </div>
              )}

              {searchResponse.results.length > 0 ? (
                <div className="space-y-4">
                  {searchResponse.results.map(({ service, matchTier, matchedReason, matchedReasonHi }) => {
                    const dept = departments.find((d) => d.id === service.deptId);
                    const org = organisations.find((o) => o.code === dept?.orgCode);
                    const title = language === "hi" ? service.titleHi : service.title;
                    const desc = language === "hi" ? service.descriptionHi : service.description;

                    return (
                      <article
                        key={service.id}
                        className="rounded-2xl bg-surface border border-hairline hover:border-royal p-5 sm:p-6 transition-colors"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <CategoryIllustration
                              categoryId={service.categoryId}
                              serviceId={service.id}
                              className="w-12 h-12 shrink-0 hidden sm:block"
                            />
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                                    matchTier === "best"
                                      ? "bg-forest-soft text-forest"
                                      : "bg-sky text-royal"
                                  }`}
                                >
                                  {matchTier === "best" ? t.bestMatchLabel : t.otherPossibleLabel}
                                </span>
                                {service.isStateSpecific && (
                                  <span className="inline-flex items-center gap-1 text-xs font-semibold bg-marigold-soft text-ink px-2.5 py-0.5 rounded-full border border-marigold/60">
                                    <MapPin className="w-3 h-3" aria-hidden="true" />
                                    <span>{t.stateDependentBadge}</span>
                                  </span>
                                )}
                              </div>

                              <h3 className="text-lg sm:text-xl font-bold text-ink">{title}</h3>
                              <p className="text-sm text-ink-muted leading-relaxed">{desc}</p>
                              <p className="text-xs text-ink-muted pt-1">
                                <span className="font-semibold text-ink">{t.departmentLabel}:</span>{" "}
                                {language === "hi" ? dept?.nameHi : dept?.name}
                                {org ? ` (${language === "hi" ? org.nameHi : org.name})` : ""}
                              </p>
                              {service.isStateSpecific && selectedState !== "All India" && (
                                <p className="text-xs text-forest bg-forest-soft rounded-xl px-3 py-2 mt-2 inline-flex items-start gap-2">
                                  <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                                  <span>
                                    {selectedState}:{" "}
                                    {language === "hi"
                                      ? service.stateGuidanceHi
                                      : service.stateGuidanceEn}
                                  </span>
                                </p>
                              )}
                              <p className="text-xs text-ink-muted italic">
                                {language === "hi" ? matchedReasonHi : matchedReason}
                              </p>
                            </div>
                          </div>

                          <Link
                            href={`/services/${service.id}`}
                            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center justify-center gap-2 shrink-0 self-start sm:self-center"
                          >
                            <span>{t.viewJourneyCta}</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                /* Honest Zero-Results State */
                <div className="rounded-2xl bg-surface border border-hairline p-6 sm:p-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-marigold-soft text-ink mx-auto flex items-center justify-center">
                    <HelpCircle className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2 max-w-lg mx-auto">
                    <h3 className="text-lg font-bold text-ink">{t.noMatchTitle}</h3>
                    <p className="text-sm text-ink-muted leading-relaxed">{t.noMatchBody}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <Link
                      href="/services"
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center gap-2"
                    >
                      <span>{t.noMatchBrowseAll}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <a
                      href="https://www.india.gov.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-5 py-2.5 rounded-xl border border-control-border bg-surface hover:bg-cloud text-ink font-semibold text-sm inline-flex items-center gap-2"
                    >
                      <span>{t.noMatchNationalPortal}</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </section>
          )}
        </div>

        {/* Citizen-Oriented Categories Grid */}
        <section className="max-w-6xl mx-auto px-4 py-10 sm:py-12 space-y-6">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">{t.categoriesTitle}</h2>
            <p className="text-sm sm:text-base text-ink-muted max-w-2xl">{t.categoriesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat) => {
              const catServices = services.filter((s) => s.categoryId === cat.id);
              const title = language === "hi" ? cat.titleHi : cat.title;
              const desc = language === "hi" ? cat.descriptionHi : cat.description;
              const countLabel =
                catServices.length === 1 ? t.serviceCountSingular : t.serviceCountPlural;

              return (
                <div
                  key={cat.id}
                  className="rounded-2xl bg-surface border border-hairline p-5 flex flex-col justify-between gap-4 hover:border-sky-border transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <CategoryIllustration categoryId={cat.id} className="w-14 h-14 shrink-0" />
                      <span
                        className="text-xs font-bold px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor: cat.pastelBg,
                          color: "#18223A",
                          border: `1px solid ${cat.pastelBorder}`,
                        }}
                      >
                        {catServices.length} {countLabel}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-ink">
                        <Link
                          href={`/services?category=${cat.id}`}
                          className="hover:text-royal hover:underline"
                        >
                          {title}
                        </Link>
                      </h3>
                      <p className="text-sm text-ink-muted mt-1 leading-relaxed">{desc}</p>
                    </div>

                    {/* Direct links to actual supported services */}
                    <ul className="space-y-1.5 pt-2 border-t border-hairline">
                      {catServices.map((srv) => (
                        <li key={srv.id}>
                          <Link
                            href={`/services/${srv.id}`}
                            className="group flex items-center justify-between gap-2 py-1.5 px-2 -mx-2 rounded-lg text-sm font-medium text-ink hover:bg-cloud hover:text-royal transition-colors"
                          >
                            <span>{language === "hi" ? srv.shortTitleHi : srv.shortTitle}</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 text-ink-muted group-hover:text-royal shrink-0"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/services?category=${cat.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:underline pt-1"
                  >
                    <span>
                      {language === "hi" ? `${title} देखें` : `View ${title.toLowerCase()}`}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Clearly Separated Prototype Mode Callout */}
        <section className="max-w-6xl mx-auto px-4 pb-12">
          <div className="rounded-2xl bg-sky/60 border border-sky-border p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold bg-marigold text-ink px-3 py-1 rounded-full">
                <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.modePrototype}</span>
              </div>
              <h2 className="text-xl font-bold text-ink">{t.prototypeCalloutTitle}</h2>
              <p className="text-sm text-ink-muted leading-relaxed">{t.prototypeCalloutBody}</p>
            </div>
            <Link
              href="/prototype"
              className="min-h-[48px] px-6 py-3 rounded-xl bg-forest hover:bg-ink text-white font-bold text-sm inline-flex items-center justify-center gap-2 shrink-0"
            >
              <span>{t.prototypeCalloutBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
