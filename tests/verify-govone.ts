import assert from "node:assert/strict";
import { processSearch, getQuerySuggestions } from "../src/utils/searchEngine";
import { services, categories } from "../src/data/servicesRegistry";
import { validateOfficialDestination } from "../src/utils/officialDestinations";
import { SAMPLE_CITIZENS, SEEDED_DEMO_RECORDS } from "../src/utils/prototypeDemo";

let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS: ${name}`);
}

// 1. Registry & Category integrity
test("All 12 services are registered and mapped to the 6 citizen categories", () => {
  assert.equal(services.length, 12);
  assert.equal(categories.length, 6);
  const catIds = new Set(categories.map((c) => c.id));
  for (const s of services) {
    assert.ok(catIds.has(s.categoryId), `Service ${s.id} has unknown category ${s.categoryId}`);
  }
  for (const cat of categories) {
    const count = services.filter((s) => s.categoryId === cat.id).length;
    assert.ok(count > 0, `Category ${cat.id} has zero mapped services`);
  }
});

// 2. Official destination allowlist validation
test("All 12 service officialDeepLink URLs pass strict allowlist validation", () => {
  for (const s of services) {
    const res = validateOfficialDestination(s.officialDeepLink);
    assert.equal(res.safe, true, `Expected ${s.id} URL ${s.officialDeepLink} to be safe: ${res.reason}`);
  }
});

test("Unsafe or unallowlisted URLs are rejected", () => {
  assert.equal(validateOfficialDestination("http://voters.eci.gov.in").safe, false);
  assert.equal(validateOfficialDestination("javascript:alert(1)").safe, false);
  assert.equal(validateOfficialDestination("https://random-unverified.gov.in/login").safe, false);
  assert.equal(validateOfficialDestination("https://voters.eci.gov.in.evil.com").safe, false);
  assert.equal(validateOfficialDestination("https://user:pass@voters.eci.gov.in").safe, false);
  // Authorized non-.gov.in domain (Protean PAN) IS explicitly allowlisted
  const protean = validateOfficialDestination("https://onlineservices.proteantech.in/paam/endUserRegisterContact.html");
  assert.equal(protean.safe, true);
  assert.equal(protean.entry?.domainType, "authorized_provider");
});

// 3. Homepage advertised example queries
test("Hinglish query: Mujhe driving licence renew karwana hai.", () => {
  const res = processSearch("Mujhe driving licence renew karwana hai.");
  assert.ok(res.results.length > 0);
  assert.equal(res.results[0].service.id, "driving-licence-renew");
  assert.equal(res.results[0].matchTier, "best");
});

test("Devanagari query: मेरी गाड़ी का चालान कैसे चेक करूँ?", () => {
  const res = processSearch("मेरी गाड़ी का चालान कैसे चेक करूँ?");
  assert.ok(res.results.length > 0);
  assert.equal(res.results[0].service.id, "vehicle-challan-pay");
  assert.equal(res.results[0].matchTier, "best");
});

test("English query: I need a new passport.", () => {
  const res = processSearch("I need a new passport.");
  assert.ok(res.results.length > 0);
  assert.equal(res.results[0].service.id, "passport-apply");
  assert.equal(res.results[0].matchTier, "best");
});

test("English query: How do I check my PF balance?", () => {
  const res = processSearch("How do I check my PF balance?");
  assert.ok(res.results.length > 0);
  assert.equal(res.results[0].service.id, "epf-balance-status");
  assert.equal(res.results[0].matchTier, "best");
});

// 4. All 12 services reachable via English & Devanagari Hindi
test("Devanagari queries reach remaining registered services", () => {
  const pairs: [string, string][] = [
    ["आधार केंद्र कैसे खोजें", "aadhaar-locator"],
    ["पैन कार्ड में नाम सुधार", "pan-correction"],
    ["आयकर रिटर्न कैसे भरें", "itr-filing"],
    ["डिजिलॉकर से मार्कशीट", "digilocker-docs"],
    ["नया वोटर आईडी फॉर्म 6", "voter-registration"],
    ["प्रधानमंत्री आवास योजना", "pmay-housing"],
    ["साइबर क्राइम शिकायत", "cybercrime-report"],
    ["आरटीआई आवेदन", "rti-submit"],
  ];
  for (const [query, expectedId] of pairs) {
    const res = processSearch(query);
    assert.ok(res.results.length > 0, `No results for "${query}"`);
    assert.equal(res.results[0].service.id, expectedId, `Expected ${expectedId} for "${query}", got ${res.results[0].service.id}`);
  }
});

// 5. Substring & false-positive prevention
test("Query 'car' does not falsely match PAN Card or Voter Card", () => {
  const res = processSearch("car");
  const ids = res.results.map((r) => r.service.id);
  assert.ok(!ids.includes("pan-correction"), "car should not match pan-correction");
  assert.ok(!ids.includes("voter-registration"), "car should not match voter-registration");
});

// 6. Ambiguity & disambiguation
test("Ambiguous query 'card' triggers disambiguation across card services", () => {
  const res = processSearch("card");
  assert.equal(res.isAmbiguous, true);
  assert.ok(res.disambiguationPrompt);
  assert.ok(res.results.length >= 2);
});

test("Ambiguous query 'renew' triggers disambiguation", () => {
  const res = processSearch("renew");
  assert.equal(res.isAmbiguous, true);
  assert.ok(res.results.some((r) => r.service.id === "driving-licence-renew"));
  assert.ok(res.results.some((r) => r.service.id === "passport-apply"));
});

// 7. Unsupported & unrelated queries return empty
test("Unsupported & unrelated queries return empty results cleanly", () => {
  const unsupported = [
    "weather in delhi today",
    "book irctc train ticket",
    "how to apply for ration card",
    "birth certificate download",
    "cooking recipe for dal",
  ];
  for (const q of unsupported) {
    const res = processSearch(q);
    assert.equal(res.results.length, 0, `Expected 0 results for unsupported query "${q}", got ${res.results.map((r) => r.service.id).join(", ")}`);
  }
});

// 8. State filter does not distort search relevance
test("Optional state selection does not alter ranking scores", () => {
  const r1 = processSearch("driving licence renew", "All India");
  const r2 = processSearch("driving licence renew", "Maharashtra");
  assert.equal(r1.results[0].score, r2.results[0].score);
});

// 9. Autocomplete suggestions support both languages
test("Autocomplete returns bilingual suggestions", () => {
  const en = getQuerySuggestions("pass", "en");
  const hi = getQuerySuggestions("पास", "hi");
  assert.ok(en.length > 0);
  assert.ok(hi.length > 0);
});

// 10. Prototype sample citizens & tracking IDs use strict DEMO placeholders
test("Prototype sample data contains only DEMO placeholders", () => {
  for (const citizen of SAMPLE_CITIZENS) {
    assert.ok(citizen.sampleRefCode.startsWith("DEMO-"));
    assert.ok(citizen.sampleTaxRef.startsWith("DEMO-"));
    assert.ok(citizen.sampleVehicleRef.startsWith("DEMO-"));
    assert.ok(citizen.sampleUanRef.startsWith("DEMO-"));
  }
  for (const ref of Object.keys(SEEDED_DEMO_RECORDS)) {
    assert.ok(ref.startsWith("DEMO-"), `Seeded tracking ID ${ref} must start with DEMO-`);
  }
});

console.log(`\nAll ${passed} verification tests passed!`);
