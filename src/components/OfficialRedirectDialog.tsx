"use client";

import React, { useEffect, useRef } from "react";
import { validateOfficialDestination } from "@/utils/officialDestinations";
import { useAccessibility } from "@/context/AccessibilityContext";
import { translations } from "@/data/translations";
import { ExternalLink, ShieldCheck, AlertTriangle, X } from "lucide-react";

interface OfficialRedirectDialogProps {
  isOpen: boolean;
  onClose: () => void;
  serviceTitle: string;
  departmentName: string;
  destinationUrl: string;
  nextSteps: string;
}

/**
 * Native modal <dialog> for safe official portal redirection.
 * Validates the destination URL against GovOne's explicit allowlist and requires HTTPS.
 */
export default function OfficialRedirectDialog({
  isOpen,
  onClose,
  serviceTitle,
  departmentName,
  destinationUrl,
  nextSteps,
}: OfficialRedirectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { language } = useAccessibility();
  const t = translations[language];

  const validation = validateOfficialDestination(destinationUrl);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="redirect-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-hairline bg-surface p-0 text-ink shadow-xl"
    >
      <div className="p-6 sm:p-7 space-y-5 text-left">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className={`p-2.5 rounded-xl shrink-0 ${
                validation.safe ? "bg-forest-soft text-forest" : "bg-danger-soft text-danger"
              }`}
            >
              {validation.safe ? (
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-6 h-6" aria-hidden="true" />
              )}
            </div>
            <div>
              <h1 id="redirect-dialog-title" className="text-lg font-bold text-ink leading-snug">
                {validation.safe
                  ? t.redirectTitle
                  : language === "hi"
                  ? "गंतव्य लिंक सत्यापित नहीं हो सका"
                  : "Destination could not be verified"}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.redirectCancel}
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-ink-muted hover:bg-cloud hover:text-ink cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {validation.safe && validation.url && validation.entry ? (
          <>
            <dl className="rounded-xl bg-cloud border border-hairline p-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-semibold text-ink-muted">{t.redirectServiceLabel}</dt>
                <dd className="font-bold text-ink mt-0.5">{serviceTitle}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-ink-muted">{t.redirectProviderLabel}</dt>
                <dd className="font-semibold text-ink mt-0.5">
                  {departmentName}
                  {validation.entry.domainType === "authorized_provider" && (
                    <span className="ml-2 inline-block text-xs font-semibold bg-marigold-soft text-ink px-2 py-0.5 rounded-md border border-marigold">
                      {language === "hi" ? "अधिकृत सेवा प्रदाता" : "Authorized service provider"}
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-ink-muted">{t.redirectDomainLabel}</dt>
                <dd className="font-bold text-royal break-all mt-0.5">{validation.hostname}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-ink-muted">{t.redirectNextLabel}</dt>
                <dd className="text-ink-muted leading-relaxed mt-0.5">{nextSteps}</dd>
              </div>
            </dl>

            <p className="text-xs text-ink-muted bg-forest-soft/70 border border-forest/20 rounded-xl p-3.5 leading-relaxed">
              {t.redirectSafetyNote}
            </p>

            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                autoFocus
                className="min-h-[44px] px-5 py-2.5 rounded-xl border border-control-border bg-surface hover:bg-cloud text-ink font-semibold text-sm cursor-pointer"
              >
                {t.redirectCancel}
              </button>
              <a
                href={validation.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center justify-center gap-2"
              >
                <span>{t.redirectConfirm}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-danger bg-danger-soft border border-danger/30 rounded-xl p-4">
              {validation.reason || "Unsafe or unverified external destination blocked."}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                autoFocus
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-royal text-white font-bold text-sm cursor-pointer"
              >
                {t.redirectCancel}
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
