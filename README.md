# GovOne — Government, made human

> **"Government services should be organised around people's lives, not government departments."**

GovOne is an independent, educational civic-technology prototype built by **SiddSynth**. It helps Indian citizens discover what government service they need, prepare their documents before starting, and transition safely to the official website.

**Important Disclaimer:** GovOne is an independent educational prototype, **not** an official government portal. It has no government affiliation, authorization, or live integration with government databases, and does not process real applications or payments.

---

## Screenshots

| Citizen Discovery (Desktop) | Mobile-First Layout |
| --- | --- |
| ![GovOne Desktop Homepage](docs/screenshots/home-desktop.png) | ![GovOne Mobile Homepage](docs/screenshots/home-mobile.png) |

| Safe Official Redirection Dialog | Separate Prototype Sandbox |
| --- | --- |
| ![Official Redirection Dialog](docs/screenshots/service-redirect-dialog.png) | ![Prototype Sandbox Tracking](docs/screenshots/prototype-tracking.png) |

---

## Core Experience & Separation of Modes

GovOne visibly separates citizen guidance from educational simulations:

1. **Find a service (Default Citizen Mode — `/`, `/services`, `/services/[id]`, `/about`):**
   - Natural-language need discovery across **English**, **Hinglish**, and **Hindi (Devanagari)** without requiring login.
   - Six citizen-oriented categories: *Drive and travel*, *My documents*, *Money and tax*, *Home and benefits*, *My vote*, and *Report fraud*.
   - **Your Service Journey:** A 4-stage interactive preparation guide (*1. Understand*, *2. Prepare docs*, *3. Official process*, *4. Official portal*) with mandatory vs. conditional checklists, local progress tracking (no personal data), print-friendly preparation sheet, and verified portal metadata.
   - **Safe Official Redirection:** Native modal `<dialog>` verifying the destination against an explicit HTTPS allowlist before opening external sites.

2. **Explore the prototype (Sandbox Mode — `/prototype`, `/services/[id]/apply`, `/track`):**
   - Explicitly bannered simulation environment demonstrating how a unified digital workflow could feel.
   - Uses fixed, clearly fictional sample citizens (`Asha Verma (Sample Citizen)` / `Kabir Nair (Sample Citizen)`) with `DEMO-` placeholders.
   - Generates `DEMO-` reference IDs, removes any scannable payment QR codes or real payment links, and clearly labels simulated steps (`Demo Submitted` → `Simulated Doc Check` → `Simulated Review` → `Demo Complete`).

---

## Search Methodology (No LLM Dependencies)

Located in `src/utils/searchEngine.ts`, GovOne's intent matching is deterministic and transparent:
- **Unicode & Punctuation Normalization:** Normalizes input using `NFC` while preserving both Latin and Devanagari (`\u0900-\u097F`) scripts.
- **Stop-Word Filtering & Tokenization:** Strips conversational filler across English, Hinglish, and Hindi (`mujhe`, `mera`, `ka`, `kaise`, `मुझे`, `मेरी`, `कैसे`, etc.) and filters generic nouns (`card`, `certificate`, `form`) from triggering false positives on unrelated queries.
- **Phrase, Concept & Synonym Matching:** Matches service-specific phrases, Hinglish spelling variations (`licence`/`license`, `aadhaar`/`aadhar`/`adhar`, `challan`/`chalan`), and explicit Devanagari search terms.
- **Ambiguity Disambiguation:** When a query plausibly fits multiple services (e.g., `"card"`, `"renew"`, `"update"`), GovOne surfaces clarifying prompts alongside `"Best match"` or `"Other possible services"` labels—without fabricated AI confidence percentages.
- **Honest Directory Boundaries:** Unsupported queries (such as `"weather in delhi"` or `"ration card"`) return empty results with a transparent notice explaining the 12-service scope.

---

## Privacy Guarantees

- **Zero Personal Data Collection:** GovOne does not ask for, accept, or store real Aadhaar numbers, PAN numbers, phone numbers, addresses, UAN credentials, passwords, or uploaded documents.
- **Non-Sensitive Local Storage Only:** Browser storage is restricted to UI preferences (`govone-contrast`, `govone-fontsize`, `govone-lang`, `govone-reduced-motion`), document preparation ticks (`govone-checklist-<id>`), and non-sensitive `DEMO-` walkthrough metadata (`govone-demo-runs`).
- **Legacy Storage Cleanup:** Any legacy `govone-applications` records from earlier iterations are automatically purged, and users can wipe demo browser data anytime with the **Clear stored demo data** button.

---

## Verified 12-Service Directory

Every service entry in `src/data/servicesRegistry.ts` was audited on **2026-12-07** with source metadata and explicit destination allowlisting in `src/utils/officialDestinations.ts`:

| Category | Service | Portal / Authority | Verified Hostname |
| --- | --- | --- | --- |
| Drive and travel | Renew Driving Licence (DL) | Sarathi Parivahan (MoRTH) | `sarathi.parivahan.gov.in` |
| Drive and travel | Check & Pay Traffic Challan | NextGen eChallan (MoRTH) | `echallan.parivahan.gov.in` |
| Drive and travel | Apply for Fresh or Reissue Passport | Passport Seva (MEA) | `www.passportindia.gov.in` |
| My documents | Retrieve Documents via DigiLocker | DigiLocker (MeitY) | `www.digilocker.gov.in` |
| My documents | Locate Aadhaar Enrolment / Update Centre | UIDAI | `appointments.uidai.gov.in` |
| My documents | Request PAN Card Correction or Reprint | Protean eGov (Authorized by Income Tax Dept) | `onlineservices.proteantech.in` |
| Money and tax | File Income Tax Return (ITR) | Income Tax e-Filing Portal | `www.incometax.gov.in` |
| Money and tax | Check EPF Balance & Claim Status | EPFO Member Passbook | `passbook.epfindia.gov.in` |
| Home and benefits | Pradhan Mantri Awas Yojana (PMAY) Housing | PMAY Urban (MoHUA) | `pmaymis.gov.in` |
| My vote | New Voter Registration (Form 6) | Election Commission of India | `voters.eci.gov.in` |
| My vote | File Right to Information (RTI) Request | RTI Online (DoPT) | `rtionline.gov.in` |
| Report fraud | Report Cyber Crime & Online Fraud | National Cyber Crime Reporting Portal (MHA) | `cybercrime.gov.in` |

---

## Accessibility & Language Support

- **Typography:** `Noto Sans` for English and `Noto Sans Devanagari` for Hindi (`src/app/layout.tsx`).
- **Controls:** High Contrast mode, 3-step text scaling (`A-`, `A`, `A+`), Reduced Motion toggle (respecting `prefers-reduced-motion`), and live **English / हिन्दी** switching across navigation, search, categories, checklists, redirection dialogs, and prototype views.
- **Navigation & Semantics:** Keyboard-navigable combobox autocomplete, native `<dialog>` top-layer modals, visible `:focus-visible` outlines, skip-to-content link, and >= 44px touch targets.
- Targets WCAG 2.2 AA guidelines across tested flows (not formally certified by an external audit).

---

## Known Limitations

- **Directory Scope:** Covers 12 common services; state-specific municipal services, ration cards, caste/income/birth certificates, and rural PMAY-G portals are outside the current prototype directory.
- **State-Dependent Fees & Rules:** State-level fees (e.g., RTO smart card charges, state RTI portals) vary and must be confirmed directly on the destination portal.
- **No Live Government APIs:** Eligibility self-checks and Prototype Sandbox walkthroughs do not query live government endpoints.

---

## Technology Stack

- **Framework:** Next.js 15 (App Router)
- **Library:** React 19
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Icons & Visuals:** Lucide React + custom lightweight geometric SVG illustrations (`src/components/CivicIllustrations.tsx`)
- **Language:** TypeScript

---

## Local Development, Testing & Deployment

### Prerequisites
- Node.js 18+ (verified on Node.js v24.18.0)

### Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

### Run Automated Verification Tests
```bash
npm test
```
Runs `tests/verify-govone.ts` covering English, Hinglish, Devanagari Hindi search, ambiguity handling, unsupported queries, URL allowlist security, and prototype `DEMO-` privacy safeguards.

### Production Build
```bash
npm run build
npm run start
```

### Deploy to Vercel
1. Push changes to your GitHub repository (`SiddSynth/GovOne`).
2. Connect the repository in Vercel (Next.js App Router is detected automatically with `npm run build` and no required environment variables).
