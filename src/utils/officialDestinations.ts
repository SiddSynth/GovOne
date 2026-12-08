export interface AllowlistEntry {
  hostname: string;
  providerName: string;
  domainType: "gov_domain" | "authorized_provider";
  verifiedDate: string;
  notes: string;
}

/**
 * Explicitly maintained allowlist of verified official portals and authorized service providers.
 * Never trust a URL solely because it contains ".gov.in" or ".nic.in" — validate against this list.
 */
export const OFFICIAL_DESTINATION_ALLOWLIST: Record<string, AllowlistEntry> = {
  "echallan.parivahan.gov.in": {
    hostname: "echallan.parivahan.gov.in",
    providerName: "Ministry of Road Transport and Highways (NextGen eChallan)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official traffic challan status and payment portal.",
  },
  "sarathi.parivahan.gov.in": {
    hostname: "sarathi.parivahan.gov.in",
    providerName: "Ministry of Road Transport and Highways (Sarathi Parivahan)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official state-wise driving licence portal.",
  },
  "passbook.epfindia.gov.in": {
    hostname: "passbook.epfindia.gov.in",
    providerName: "Employees' Provident Fund Organisation (EPFO Member Passbook)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official EPFO e-Passbook login portal.",
  },
  "unifiedportal-mem.epfindia.gov.in": {
    hostname: "unifiedportal-mem.epfindia.gov.in",
    providerName: "Employees' Provident Fund Organisation (Unified Member Portal)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official EPFO UAN member services portal.",
  },
  "voters.eci.gov.in": {
    hostname: "voters.eci.gov.in",
    providerName: "Election Commission of India (Voters' Service Portal)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official Form 6 registration and electoral roll portal.",
  },
  "www.incometax.gov.in": {
    hostname: "www.incometax.gov.in",
    providerName: "Income Tax Department, Government of India",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official Income Tax e-Filing portal.",
  },
  "eportal.incometax.gov.in": {
    hostname: "eportal.incometax.gov.in",
    providerName: "Income Tax Department, Government of India",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official Income Tax e-Filing login endpoint.",
  },
  "www.passportindia.gov.in": {
    hostname: "www.passportindia.gov.in",
    providerName: "Ministry of External Affairs (Passport Seva)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official Passport Seva home and fee calculator.",
  },
  "portal2.passportindia.gov.in": {
    hostname: "portal2.passportindia.gov.in",
    providerName: "Ministry of External Affairs (Passport Seva)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official Passport Seva application portal.",
  },
  "www.digilocker.gov.in": {
    hostname: "www.digilocker.gov.in",
    providerName: "Ministry of Electronics & IT (DigiLocker)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official national digital document wallet.",
  },
  "pmaymis.gov.in": {
    hostname: "pmaymis.gov.in",
    providerName: "Ministry of Housing and Urban Affairs (PMAY-U MIS)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official PMAY Urban application and status portal.",
  },
  "pmay-urban.gov.in": {
    hostname: "pmay-urban.gov.in",
    providerName: "Ministry of Housing and Urban Affairs (PMAY-U 2.0)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official PMAY Urban 2.0 scheme website.",
  },
  "cybercrime.gov.in": {
    hostname: "cybercrime.gov.in",
    providerName: "Ministry of Home Affairs (National Cyber Crime Reporting Portal)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official cybercrime reporting portal (Helpline: 1930).",
  },
  "rtionline.gov.in": {
    hostname: "rtionline.gov.in",
    providerName: "Department of Personnel & Training (RTI Online)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official Central Government RTI filing portal.",
  },
  "onlineservices.proteantech.in": {
    hostname: "onlineservices.proteantech.in",
    providerName: "Protean eGov Technologies (Authorized by Income Tax Dept)",
    domainType: "authorized_provider",
    verifiedDate: "2026-12-07",
    notes: "Official PAN application/correction portal (formerly NSDL e-Gov), listed by incometaxindia.gov.in.",
  },
  "appointments.uidai.gov.in": {
    hostname: "appointments.uidai.gov.in",
    providerName: "Unique Identification Authority of India (UIDAI)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official UIDAI Aadhaar enrolment centre locator & appointment scheduler.",
  },
  "bookappointment.uidai.gov.in": {
    hostname: "bookappointment.uidai.gov.in",
    providerName: "Unique Identification Authority of India (UIDAI)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official UIDAI appointment booking portal.",
  },
  "myaadhaar.uidai.gov.in": {
    hostname: "myaadhaar.uidai.gov.in",
    providerName: "Unique Identification Authority of India (myAadhaar)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official UIDAI self-service portal.",
  },
  "www.india.gov.in": {
    hostname: "www.india.gov.in",
    providerName: "National Portal of India",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official directory of Government of India services.",
  },
  "pgportal.gov.in": {
    hostname: "pgportal.gov.in",
    providerName: "CPGRAMS (Centralized Public Grievance Redress and Monitoring System)",
    domainType: "gov_domain",
    verifiedDate: "2026-12-07",
    notes: "Official public grievance portal.",
  },
};

export interface DestinationValidationResult {
  safe: boolean;
  url?: string;
  hostname?: string;
  entry?: AllowlistEntry;
  reason?: string;
}

/**
 * Validates that an external destination URL uses HTTPS, contains no embedded credentials,
 * and matches an explicitly verified official hostname in our allowlist.
 */
export function validateOfficialDestination(rawUrl: string): DestinationValidationResult {
  if (!rawUrl || typeof rawUrl !== "string") {
    return { safe: false, reason: "Destination URL is missing." };
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { safe: false, reason: "Destination URL is malformed." };
  }

  if (parsed.protocol !== "https:") {
    return { safe: false, reason: `Insecure protocol "${parsed.protocol}" is blocked. HTTPS is required.` };
  }

  if (parsed.username || parsed.password) {
    return { safe: false, reason: "URLs containing embedded credentials are blocked." };
  }

  const hostname = parsed.hostname.toLowerCase();
  const entry = OFFICIAL_DESTINATION_ALLOWLIST[hostname];

  if (!entry) {
    return {
      safe: false,
      hostname,
      reason: `Hostname "${hostname}" is not in GovOne's verified destination allowlist.`,
    };
  }

  return {
    safe: true,
    url: parsed.toString(),
    hostname,
    entry,
  };
}
