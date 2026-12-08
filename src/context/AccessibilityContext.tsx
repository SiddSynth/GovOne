"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type FontSize = "normal" | "large" | "extra-large";
export type Language = "en" | "hi";

interface AccessibilityContextType {
  highContrast: boolean;
  fontSize: FontSize;
  language: Language;
  reducedMotion: boolean;
  toggleHighContrast: () => void;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  resetFontSize: () => void;
  setLanguage: (lang: Language) => void;
  toggleReducedMotion: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [highContrast, setHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState<FontSize>("normal");
  const [language, setLanguageState] = useState<Language>("en");
  const [reducedMotion, setReducedMotion] = useState(false);

  // Load persisted non-sensitive UI preferences and sanitize legacy prototype records
  useEffect(() => {
    try {
      const savedContrast = localStorage.getItem("govone-contrast") === "true";
      const savedSize = localStorage.getItem("govone-fontsize") as FontSize | null;
      const savedLang = localStorage.getItem("govone-lang") as Language | null;
      const savedMotion = localStorage.getItem("govone-reduced-motion") === "true";

      if (savedContrast) setHighContrast(savedContrast);
      if (savedSize === "normal" || savedSize === "large" || savedSize === "extra-large") {
        setFontSize(savedSize);
      }
      if (savedLang === "en" || savedLang === "hi") {
        setLanguageState(savedLang);
        document.documentElement.lang = savedLang;
      }
      if (savedMotion) {
        setReducedMotion(savedMotion);
      } else if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        setReducedMotion(true);
      }

      // Privacy safeguard: remove legacy prototype records that stored personal names/vehicle numbers
      if (localStorage.getItem("govone-applications")) {
        localStorage.removeItem("govone-applications");
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }, []);

  const toggleHighContrast = () => {
    setHighContrast((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("govone-contrast", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const increaseFontSize = () => {
    setFontSize((prev) => {
      const next: FontSize =
        prev === "normal" ? "large" : prev === "large" ? "extra-large" : "extra-large";
      try {
        localStorage.setItem("govone-fontsize", next);
      } catch {
        // ignore
      }
      return next;
    });
  };

  const decreaseFontSize = () => {
    setFontSize((prev) => {
      const next: FontSize =
        prev === "extra-large" ? "large" : prev === "large" ? "normal" : "normal";
      try {
        localStorage.setItem("govone-fontsize", next);
      } catch {
        // ignore
      }
      return next;
    });
  };

  const resetFontSize = () => {
    setFontSize("normal");
    try {
      localStorage.setItem("govone-fontsize", "normal");
    } catch {
      // ignore
    }
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("govone-lang", lang);
    } catch {
      // ignore
    }
  };

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("govone-reduced-motion", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const scaleClass =
    fontSize === "large"
      ? "font-scale-large"
      : fontSize === "extra-large"
      ? "font-scale-extra-large"
      : "font-scale-normal";

  return (
    <AccessibilityContext.Provider
      value={{
        highContrast,
        fontSize,
        language,
        reducedMotion,
        toggleHighContrast,
        increaseFontSize,
        decreaseFontSize,
        resetFontSize,
        setLanguage,
        toggleReducedMotion,
      }}
    >
      <div
        className={`min-h-screen flex flex-col bg-cloud text-ink ${
          highContrast ? "high-contrast" : ""
        } ${reducedMotion ? "reduced-motion" : ""} ${scaleClass}`}
      >
        {children}
      </div>
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider");
  }
  return context;
}
