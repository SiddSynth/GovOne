export interface SampleCitizenProfile {
  id: string;
  displayName: string;
  displayNameHi: string;
  sampleRefCode: string;
  sampleTaxRef: string;
  sampleVehicleRef: string;
  sampleUanRef: string;
  sampleCity: string;
  sampleAddress: string;
}

export interface DemoRunRecord {
  ref: string;
  serviceId: string;
  serviceTitle: string;
  sampleProfileId: string;
  sampleProfileLabel: string;
  simulatedStage: "Demo Submitted" | "Simulated Doc Check" | "Simulated Review" | "Demo Complete";
  createdAt: string;
  paymentSimulated?: boolean;
  note?: string;
}

export const DEMO_RUNS_STORAGE_KEY = "govone-demo-runs";
export const LEGACY_APPS_STORAGE_KEY = "govone-applications";

export const SAMPLE_CITIZENS: SampleCitizenProfile[] = [
  {
    id: "sample-asha",
    displayName: "Asha Verma (Sample Citizen)",
    displayNameHi: "आशा वर्मा (सैंपल नागरिक)",
    sampleRefCode: "DEMO-ID-0000-0001",
    sampleTaxRef: "DEMO-TAX-0001",
    sampleVehicleRef: "DEMO-VEH-0001",
    sampleUanRef: "DEMO-UAN-0001",
    sampleCity: "New Delhi (Sample)",
    sampleAddress: "12 Sample Lane, Demo Nagar, New Delhi (Fictional)",
  },
  {
    id: "sample-kabir",
    displayName: "Kabir Nair (Sample Citizen)",
    displayNameHi: "कबीर नायर (सैंपल नागरिक)",
    sampleRefCode: "DEMO-ID-0000-0002",
    sampleTaxRef: "DEMO-TAX-0002",
    sampleVehicleRef: "DEMO-VEH-0002",
    sampleUanRef: "DEMO-UAN-0002",
    sampleCity: "Bengaluru (Sample)",
    sampleAddress: "45 Model Road, Demo Layout, Bengaluru (Fictional)",
  },
];

export const SEEDED_DEMO_RECORDS: Record<string, DemoRunRecord> = {
  "DEMO-DLN-1402": {
    ref: "DEMO-DLN-1402",
    serviceId: "driving-licence-renew",
    serviceTitle: "Renew Driving Licence (DL)",
    sampleProfileId: "sample-asha",
    sampleProfileLabel: "Asha Verma (Sample Citizen)",
    simulatedStage: "Demo Complete",
    createdAt: "Sample Scenario",
    note: "Simulated completion state for educational preview only — no real licence issued.",
  },
  "DEMO-EPF-9923": {
    ref: "DEMO-EPF-9923",
    serviceId: "epf-balance-status",
    serviceTitle: "Check EPF Balance & Claim Status",
    sampleProfileId: "sample-kabir",
    sampleProfileLabel: "Kabir Nair (Sample Citizen)",
    simulatedStage: "Simulated Review",
    createdAt: "Sample Scenario",
    note: "Simulated intermediate stage illustrating how a unified portal could show progress.",
  },
  "DEMO-ECI-6421": {
    ref: "DEMO-ECI-6421",
    serviceId: "voter-registration",
    serviceTitle: "New Voter Registration (Form 6)",
    sampleProfileId: "sample-asha",
    sampleProfileLabel: "Asha Verma (Sample Citizen)",
    simulatedStage: "Simulated Doc Check",
    createdAt: "Sample Scenario",
    note: "Simulated document check stage — not connected to ECI or BLO systems.",
  },
  "DEMO-CHL-8821": {
    ref: "DEMO-CHL-8821",
    serviceId: "vehicle-challan-pay",
    serviceTitle: "Check & Pay Traffic Challan",
    sampleProfileId: "sample-kabir",
    sampleProfileLabel: "Kabir Nair (Sample Citizen)",
    simulatedStage: "Demo Submitted",
    createdAt: "Sample Scenario",
    paymentSimulated: true,
    note: "Simulated challan receipt using fictional DEMO-VEH-0002 vehicle placeholder.",
  },
};

/**
 * Safely deletes legacy `govone-applications` data that previously stored personal fields,
 * and returns only non-sensitive DEMO runs.
 */
export function purgeLegacyPersonalStorage(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const hadLegacy = Boolean(localStorage.getItem(LEGACY_APPS_STORAGE_KEY));
    if (hadLegacy) {
      localStorage.removeItem(LEGACY_APPS_STORAGE_KEY);
    }
    return hadLegacy;
  } catch {
    return false;
  }
}

export function loadDemoRuns(): DemoRunRecord[] {
  if (typeof window === "undefined") return [];
  purgeLegacyPersonalStorage();
  try {
    const raw = localStorage.getItem(DEMO_RUNS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is DemoRunRecord =>
        item && typeof item.ref === "string" && item.ref.startsWith("DEMO-")
    );
  } catch {
    return [];
  }
}

export function saveDemoRun(record: DemoRunRecord): void {
  if (typeof window === "undefined") return;
  purgeLegacyPersonalStorage();
  try {
    const existing = loadDemoRuns();
    const updated = [record, ...existing.filter((r) => r.ref !== record.ref)].slice(0, 10);
    localStorage.setItem(DEMO_RUNS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
}

export function clearAllDemoData(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(DEMO_RUNS_STORAGE_KEY);
    localStorage.removeItem(LEGACY_APPS_STORAGE_KEY);
  } catch {
    // ignore
  }
}
