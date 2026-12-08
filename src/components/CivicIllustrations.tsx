import React from "react";

interface IllustrationProps {
  className?: string;
  title?: string;
}

/**
 * Original GovOne logomark: a welcoming rounded doorway/pathway with a marigold guide dot
 * and stepping horizon — conveying guidance and accessibility without national emblems.
 */
export function GovOneMark({ className = "w-9 h-9", title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <rect width="40" height="40" rx="12" fill="#DCE7FF" />
      <path
        d="M11 31V18C11 13.0294 15.0294 9 20 9C24.9706 9 29 13.0294 29 18V31"
        stroke="#2544B8"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M16 31V21C16 18.7909 17.7909 17 20 17C22.2091 17 24 18.7909 24 21V31"
        fill="#FFFFFF"
        stroke="#203B30"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="20" cy="12.5" r="2.5" fill="#FFCE70" stroke="#18223A" strokeWidth="1.2" />
      <path d="M8 31H32" stroke="#203B30" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Driving and transport illustration: rounded vehicle profile + licence card corner */
export function DriveTransportIllustration({ className = "w-14 h-14", title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#DCE7FF" />
      <path
        d="M14 38C14 35.7909 15.7909 34 18 34H46C48.2091 34 50 35.7909 50 38V42C50 43.1046 49.1046 44 48 44H16C14.8954 44 14 43.1046 14 42V38Z"
        fill="#2544B8"
      />
      <path
        d="M19 34L22.5 24.5C23.1 22.9 24.6 21.8 26.3 21.8H37.7C39.4 21.8 40.9 22.9 41.5 24.5L45 34H19Z"
        fill="#FFFFFF"
        stroke="#18223A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="44" r="4.5" fill="#FFCE70" stroke="#18223A" strokeWidth="2" />
      <circle cx="42" cy="44" r="4.5" fill="#FFCE70" stroke="#18223A" strokeWidth="2" />
      <path d="M26 28H38" stroke="#2544B8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Identity documents illustration: folder and structured ID card */
export function IdentityDocsIllustration({ className = "w-14 h-14", title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#E3F3EC" />
      <rect x="13" y="18" width="38" height="28" rx="6" fill="#FFFFFF" stroke="#203B30" strokeWidth="2" />
      <rect x="18" y="24" width="11" height="11" rx="3" fill="#FFCE70" stroke="#18223A" strokeWidth="1.5" />
      <path d="M33 26H45" stroke="#2544B8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M33 32H45" stroke="#18223A" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 40H39" stroke="#4A5573" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Travel illustration: passport booklet with stylized globe emblem */
export function TravelPassportIllustration({ className = "w-14 h-14", title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#DCE7FF" />
      <rect x="18" y="13" width="28" height="38" rx="5" fill="#2544B8" stroke="#18223A" strokeWidth="2" />
      <circle cx="32" cy="29" r="7" stroke="#FFCE70" strokeWidth="2" />
      <ellipse cx="32" cy="29" rx="3" ry="7" stroke="#FFCE70" strokeWidth="1.5" />
      <path d="M25 29H39" stroke="#FFCE70" strokeWidth="1.5" />
      <path d="M25 42H39" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Personal finance & tax illustration: passbook ledger + rupee coin */
export function PersonalFinanceIllustration({ className = "w-14 h-14", title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#FFF4DB" />
      <rect x="14" y="18" width="26" height="30" rx="4" fill="#FFFFFF" stroke="#18223A" strokeWidth="2" />
      <path d="M20 26H34" stroke="#2544B8" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 32H30" stroke="#4A5573" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 38H28" stroke="#4A5573" strokeWidth="2" strokeLinecap="round" />
      <circle cx="42" cy="36" r="11" fill="#FFCE70" stroke="#18223A" strokeWidth="2" />
      <path d="M38.5 32.5H45.5M38.5 35.5H45.5M40.5 32.5C43 32.5 43.5 35.5 41 36.5L44.5 40.5" stroke="#18223A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Housing and benefits illustration: clean geometric home with warm doorway */
export function HousingBenefitsIllustration({ className = "w-14 h-14", title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#EAF4E1" />
      <path
        d="M14 31L32 16L50 31V47C50 48.1046 49.1046 49 48 49H16C14.8954 49 14 48.1046 14 47V31Z"
        fill="#FFFFFF"
        stroke="#203B30"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M11 32L32 15L53 32" stroke="#203B30" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="27" y="34" width="10" height="15" rx="2" fill="#FFCE70" stroke="#18223A" strokeWidth="1.8" />
    </svg>
  );
}

/** Voting & civic participation illustration: non-partisan ballot box with checkmark */
export function VotingIllustration({ className = "w-14 h-14", title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#EBEBFF" />
      <rect x="16" y="30" width="32" height="19" rx="4" fill="#2544B8" stroke="#18223A" strokeWidth="2" />
      <rect x="23" y="15" width="18" height="17" rx="3" fill="#FFFFFF" stroke="#18223A" strokeWidth="2" />
      <path d="M27.5 23.5L30.5 26.5L36.5 20.5" stroke="#203B30" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 34H43" stroke="#FFCE70" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Digital safety illustration: protective shield + calm checkmark */
export function DigitalSafetyIllustration({ className = "w-14 h-14", title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#FDECE8" />
      <path
        d="M32 14L48 20V32C48 41.5 41.2 48.2 32 51C22.8 48.2 16 41.5 16 32V20L32 14Z"
        fill="#FFFFFF"
        stroke="#203B30"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="31" r="7.5" fill="#FFCE70" stroke="#18223A" strokeWidth="1.5" />
      <path d="M28.5 31L31 33.5L35.5 28.5" stroke="#18223A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Preparation checklist / manual illustration for Service Journey */
export function ChecklistGuideIllustration({ className = "w-14 h-14", title }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <rect x="4" y="4" width="56" height="56" rx="16" fill="#DCE7FF" />
      <rect x="16" y="13" width="32" height="38" rx="5" fill="#FFFFFF" stroke="#18223A" strokeWidth="2" />
      <rect x="25" y="10" width="14" height="6" rx="2.5" fill="#FFCE70" stroke="#18223A" strokeWidth="1.5" />
      <path d="M22 25L24.5 27.5L28.5 23.5" stroke="#203B30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 25.5H42" stroke="#2544B8" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 34L24.5 36.5L28.5 32.5" stroke="#203B30" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 34.5H42" stroke="#18223A" strokeWidth="2" strokeLinecap="round" />
      <circle cx="25" cy="43" r="2" fill="#2544B8" />
      <path d="M32 43H40" stroke="#4A5573" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Map categoryId or serviceId to an appropriate custom illustration */
export function CategoryIllustration({
  categoryId,
  serviceId,
  className = "w-12 h-12",
}: {
  categoryId: string;
  serviceId?: string;
  className?: string;
}) {
  if (serviceId === "passport-apply") {
    return <TravelPassportIllustration className={className} />;
  }
  switch (categoryId) {
    case "drive-travel":
      return <DriveTransportIllustration className={className} />;
    case "my-documents":
      return <IdentityDocsIllustration className={className} />;
    case "money-tax":
      return <PersonalFinanceIllustration className={className} />;
    case "home-benefits":
      return <HousingBenefitsIllustration className={className} />;
    case "my-vote":
      return <VotingIllustration className={className} />;
    case "report-fraud":
      return <DigitalSafetyIllustration className={className} />;
    default:
      return <ChecklistGuideIllustration className={className} />;
  }
}
