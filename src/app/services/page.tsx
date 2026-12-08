"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAccessibility } from "@/context/AccessibilityContext";
import { translations } from "@/data/translations";
import { categories, services, departments, Service } from "@/data/servicesRegistry";
import { processSearch } from "@/utils/searchEngine";
import { CategoryIllustration } from "@/components/CivicIllustrations";
import { ArrowLeft, ArrowRight, MapPin, Search, X } from "lucide-react";

function ServicesCatalogContent() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("category") || "";
  const { language } = useAccessibility();
  const t = translations[language];

  const [activeCategory, setActiveCategory] = useState(catParam);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredServices, setFilteredServices] = useState<Service[]>(services);

  useEffect(() => {
    setActiveCategory(catParam);
  }, [catParam]);

  useEffect(() => {
    let list = services;
    if (activeCategory) {
      list = list.filter((s) => s.categoryId === activeCategory);
    }
    if (searchQuery.trim().length > 0) {
      const searchRes = processSearch(searchQuery);
      const matchedIds = new Set(searchRes.results.map((r) => r.service.id));
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (s) =>
          matchedIds.has(s.id) ||
          s.title.toLowerCase().includes(q) ||
          s.titleHi.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q)
      );
    }
    setFilteredServices(list);
  }, [activeCategory, searchQuery]);

  const activeCategoryObj = categories.find((c) => c.id === activeCategory);

  return (
    <main id="main-content" tabIndex={-1} className="max-w-6xl mx-auto px-4 py-8 flex-1 w-full text-left focus:outline-none">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-xl text-sm font-semibold text-royal hover:bg-sky/50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{language === "hi" ? "होम पर वापस जाएँ" : "Back to home"}</span>
        </Link>
      </div>

      <div className="space-y-6">
        {/* Header & Search */}
        <div className="rounded-2xl bg-surface border border-hairline p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-ink">
              {activeCategoryObj
                ? language === "hi"
                  ? activeCategoryObj.titleHi
                  : activeCategoryObj.title
                : language === "hi"
                ? "सभी 12 नागरिक सेवा गाइड"
                : "All 12 citizen service guides"}
            </h1>
            <p className="text-sm text-ink-muted mt-1">
              {language === "hi"
                ? `${services.length} में से ${filteredServices.length} सेवाएँ दिखाई जा रही हैं`
                : `Showing ${filteredServices.length} of ${services.length} supported services`}
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <label htmlFor="catalog-filter" className="visually-hidden">
              {language === "hi" ? "सेवाएँ फ़िल्टर करें" : "Filter services"}
            </label>
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="catalog-filter"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === "hi" ? "नाम या जरूरत से खोजें..." : "Filter by topic or keyword..."}
              className="w-full min-h-[44px] pl-10 pr-10 py-2 rounded-xl border border-control-border bg-cloud text-sm text-ink"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label={t.searchClear}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <nav aria-label={language === "hi" ? "श्रेणी फ़िल्टर" : "Service categories"} className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("")}
            aria-pressed={activeCategory === ""}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer border ${
              activeCategory === ""
                ? "bg-royal text-white border-royal"
                : "bg-surface text-ink border-hairline hover:bg-sky/50"
            }`}
          >
            {language === "hi" ? `सभी (${services.length})` : `All (${services.length})`}
          </button>

          {categories.map((cat) => {
            const count = services.filter((s) => s.categoryId === cat.id).length;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={isSelected}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer border ${
                  isSelected
                    ? "bg-royal text-white border-royal font-bold"
                    : "bg-surface text-ink border-hairline hover:bg-sky/50"
                }`}
              >
                {language === "hi" ? cat.titleHi : cat.title} ({count})
              </button>
            );
          })}
        </nav>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredServices.map((service) => {
              const cat = categories.find((c) => c.id === service.categoryId);
              const dept = departments.find((d) => d.id === service.deptId);
              return (
                <article
                  key={service.id}
                  className="rounded-2xl bg-surface border border-hairline hover:border-royal p-6 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <CategoryIllustration
                        categoryId={service.categoryId}
                        serviceId={service.id}
                        className="w-12 h-12 shrink-0"
                      />
                      <div className="flex flex-wrap justify-end gap-1.5">
                        {cat && (
                          <span
                            className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                            style={{
                              backgroundColor: cat.pastelBg,
                              color: "#18223A",
                              border: `1px solid ${cat.pastelBorder}`,
                            }}
                          >
                            {language === "hi" ? cat.titleHi : cat.title}
                          </span>
                        )}
                        {service.isStateSpecific && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold bg-marigold-soft text-ink px-2.5 py-0.5 rounded-full border border-marigold/60">
                            <MapPin className="w-3 h-3" aria-hidden="true" />
                            <span>{t.stateDependentBadge}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-ink">
                        {language === "hi" ? service.titleHi : service.title}
                      </h2>
                      <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
                        {language === "hi" ? service.descriptionHi : service.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-ink-muted">
                      <span className="font-semibold text-ink">{t.departmentLabel}:</span>{" "}
                      {language === "hi" ? dept?.nameHi : dept?.name}
                    </p>
                    <Link
                      href={`/services/${service.id}`}
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-sky hover:bg-royal hover:text-white text-royal font-bold text-sm inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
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
          <div className="rounded-2xl bg-surface border border-hairline p-8 text-center space-y-3">
            <p className="text-base font-bold text-ink">{t.noMatchTitle}</p>
            <p className="text-sm text-ink-muted">{t.noMatchBody}</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("");
                setSearchQuery("");
              }}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-royal text-white font-bold text-sm cursor-pointer"
            >
              {language === "hi" ? "फ़िल्टर रीसेट करें" : "Reset filters"}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center py-20 text-sm text-ink-muted">
            Loading services...
          </div>
        }
      >
        <ServicesCatalogContent />
      </Suspense>
      <Footer />
    </>
  );
}
