import { services, Service } from "../data/servicesRegistry";

export type MatchTier = "best" | "possible";

export interface SearchResult {
  service: Service;
  score: number;
  matchTier: MatchTier;
  matchedReason: string;
  matchedReasonHi: string;
}

export interface SearchResponse {
  query: string;
  normalizedTokens: string[];
  results: SearchResult[];
  isAmbiguous: boolean;
  disambiguationPrompt?: string;
  disambiguationPromptHi?: string;
}

const STOP_WORDS = new Set([
  // English
  "i", "me", "my", "we", "our", "you", "your", "a", "an", "the", "is", "am", "are",
  "was", "were", "be", "been", "to", "for", "of", "in", "on", "at", "by", "with",
  "from", "do", "does", "did", "can", "could", "would", "should", "will", "how",
  "what", "where", "when", "which", "who", "want", "need", "please", "help", "get",
  "find", "apply", "online", "service", "services", "portal", "india", "government",
  // Hinglish
  "mujhe", "mujhko", "mera", "meri", "mere", "hum", "hume", "aap", "ka", "ki", "ke",
  "ko", "se", "me", "mein", "pe", "par", "hai", "hain", "ho", "hota", "hoti",
  "kaise", "kya", "kaha", "kahan", "kab", "karna", "karwana", "karwani", "karwao",
  "karun", "karoon", "kare", "karen", "karne", "chahiye", "chahie", "batao",
  "bataye", "bataiye", "dekhna", "dekho", "banwana", "banana", "milega", "lagta",
  // Hindi Devanagari
  "मुझे", "मेरा", "मेरी", "मेरे", "हम", "हमें", "आप", "का", "की", "के", "को", "से",
  "में", "पर", "है", "हैं", "हो", "कैसे", "क्या", "कहाँ", "कब", "करना", "करवाना",
  "करूँ", "करें", "करने", "चाहिए", "बताओ", "बताएं", "देखना", "बनवाना", "बनाना",
  "मिलेगा", "ऑनलाइन", "सेवा",
]);

/**
 * Maps spelling variations, Hinglish words, and Devanagari tokens to canonical concepts.
 * Every key represents a clean concept; matching happens on normalized whole tokens or phrases.
 */
const SYNONYM_GROUPS: Record<string, string[]> = {
  licence: [
    "licence", "license", "lisence", "lisense", "laisens", "dl", "driving", "driver",
    "rto", "sarathi", "form 1a", "लाइसेंस", "ड्राइविंग", "डीएल", "आरटीओ", "सारथी",
  ],
  renew: [
    "renew", "renewal", "renue", "reissue", "expire", "expired", "expiry", "validity",
    "रिन्यू", "नवीनीकरण", "समाप्त", "रीइश्यू",
  ],
  challan: [
    "challan", "chalan", "echallan", "e-challan", "fine", "penalty", "traffic",
    "overspeeding", "over-speeding", "overspeed", "redlight", "jurmana", "चालान",
    "ई-चालान", "ट्रैफिक", "जुर्माना",
  ],
  vehicle: [
    "vehicle", "gaadi", "gadi", "gari", "vahan", "car", "bike", "scooter", "scooty",
    "motorcycle", "chassis", "rc", "numberplate", "गाड़ी", "वाहन", "कार", "बाइक", "स्कूटर",
  ],
  passport: [
    "passport", "pasport", "passpot", "psk", "popsk", "tatkaal", "tatkal", "mea",
    "visa", "abroad", "foreign", "पासपोर्ट", "तत्काल", "विदेश",
  ],
  epf: [
    "epf", "pf", "epfo", "uan", "provident", "passbook", "withdrawal", "pension",
    "claim", "पीएफ", "ईपीएफ", "ईपीएफओ", "यूएएन", "पासबुक", "भविष्य", "पेंशन",
  ],
  tax: [
    "itr", "tax", "incometax", "income-tax", "tds", "26as", "ais", "refund",
    "form16", "filing", "आयकर", "टैक्स", "रिटर्न", "आईटीआर", "रिफंड",
  ],
  pan: [
    "pan", "pancard", "protean", "nsdl", "utiitsl", "पैन", "पैनकार्ड",
  ],
  aadhaar: [
    "aadhaar", "aadhar", "adhar", "adhaar", "uidai", "myaadhaar", "biometric",
    "enrolment", "enrollment", "kendra", "आधार", "बायोमेट्रिक", "नामांकन", "केंद्र",
  ],
  digilocker: [
    "digilocker", "locker", "marksheet", "marksheets",
    "डिजिलॉकर", "मार्कशीट", "दस्तावेज़", "कागज़ात",
  ],
  voter: [
    "voter", "vote", "voting", "epic", "election", "elections", "eci", "nvsp",
    "electoral", "matdata", "chunav", "वोटर", "मतदाता", "वोट", "चुनाव",
  ],
  housing: [
    "pmay", "awas", "awaas", "housing", "house", "home", "flat", "makan", "ghar",
    "subsidy", "ews", "lig", "mig", "आवास", "मकान", "घर", "सब्सिडी", "पीएमएवाई",
  ],
  cyber: [
    "cyber", "cybercrime", "fraud", "scam", "scammed", "phishing", "hack", "hacked",
    "hacker", "thagi", "dhokha", "upi", "1930", "stolen", "साइबर", "धोखाधड़ी",
    "ठगी", "फ्रॉड", "हैकिंग", "शिकायत",
  ],
  rti: [
    "rti", "information", "suchna", "jankari", "pio", "rtionline", "आरटीआई",
    "सूचना", "अधिकार",
  ],
  update: [
    "update", "correct", "correction", "change", "edit", "modify", "reprint",
    "सुधार", "अपडेट", "बदलना", "रीप्रिंट",
  ],
  balance: [
    "balance", "status", "check", "बैलेंस", "स्थिति", "जांच", "चेक", "चेककरना",
  ],
};

const GENERIC_TOKENS = new Set([
  "card", "कार्ड", "request", "new", "status", "check", "file", "centre", "center",
  "केंद्र", "आवेदन", "सुधार", "form", "फॉर्म", "details", "viwaran", "विवरण",
  "certificate", "certificates", "सर्टिफिकेट", "download", "डाउनलोड",
]);

// Build reverse lookup: token -> canonical concept(s)
const TOKEN_TO_CONCEPTS = new Map<string, Set<string>>();
for (const [concept, terms] of Object.entries(SYNONYM_GROUPS)) {
  const addMapping = (raw: string) => {
    const norm = normalizeText(raw);
    if (!norm) return;
    if (!TOKEN_TO_CONCEPTS.has(norm)) {
      TOKEN_TO_CONCEPTS.set(norm, new Set());
    }
    TOKEN_TO_CONCEPTS.get(norm)!.add(concept);
  };
  addMapping(concept);
  for (const term of terms) {
    addMapping(term);
  }
}

// Service-specific concept weights so each service has crisp, domain-accurate matching
interface ServiceSearchProfile {
  primaryConcepts: string[];
  secondaryConcepts: string[];
  phrases: string[];
}

const SERVICE_PROFILES: Record<string, ServiceSearchProfile> = {
  "driving-licence-renew": {
    primaryConcepts: ["licence", "renew"],
    secondaryConcepts: ["vehicle"],
    phrases: [
      "driving licence", "driving license", "dl renew", "dl renewal", "renew licence",
      "renew license", "licence renew", "license renew", "form 1a", "ड्राइविंग लाइसेंस",
      "लाइसेंस रिन्यू", "लाइसेंस नवीनीकरण",
    ],
  },
  "vehicle-challan-pay": {
    primaryConcepts: ["challan", "vehicle"],
    secondaryConcepts: [],
    phrases: [
      "traffic challan", "pay challan", "check challan", "gaadi ka challan",
      "car fine", "bike challan", "गाड़ी का चालान", "ट्रैफिक चालान", "ई-चालान",
    ],
  },
  "passport-apply": {
    primaryConcepts: ["passport"],
    secondaryConcepts: ["renew"],
    phrases: [
      "new passport", "fresh passport", "reissue passport", "renew passport",
      "tatkaal passport", "passport seva", "नया पासपोर्ट", "तत्काल पासपोर्ट",
    ],
  },
  "digilocker-docs": {
    primaryConcepts: ["digilocker"],
    secondaryConcepts: [],
    phrases: [
      "digi locker", "fetch document", "digital document", "download marksheet",
      "डिजिलॉकर", "डिजिटल दस्तावेज़",
    ],
  },
  "aadhaar-locator": {
    primaryConcepts: ["aadhaar"],
    secondaryConcepts: ["update"],
    phrases: [
      "aadhaar centre", "aadhaar center", "aadhar center", "aadhar centre",
      "seva kendra", "enrolment center", "enrollment center", "aadhaar update",
      "आधार केंद्र", "आधार कार्ड", "आधार अपडेट", "आधार सेवा केंद्र",
    ],
  },
  "pan-correction": {
    primaryConcepts: ["pan"],
    secondaryConcepts: ["update"],
    phrases: [
      "pan card", "pan correction", "pan update", "pan reprint", "change name pan",
      "पैन कार्ड", "पैन सुधार", "नाम सुधार",
    ],
  },
  "itr-filing": {
    primaryConcepts: ["tax"],
    secondaryConcepts: [],
    phrases: [
      "income tax", "income tax return", "file itr", "tax refund", "form 16",
      "form 26as", "आयकर रिटर्न", "इनकम टैक्स", "टैक्स रिफंड",
    ],
  },
  "epf-balance-status": {
    primaryConcepts: ["epf"],
    secondaryConcepts: ["balance"],
    phrases: [
      "pf balance", "epf balance", "pf passbook", "pf claim", "pf withdrawal",
      "uan balance", "पीएफ बैलेंस", "ईपीएफ पासबुक", "भविष्य निधि",
    ],
  },
  "pmay-housing": {
    primaryConcepts: ["housing"],
    secondaryConcepts: [],
    phrases: [
      "awas yojana", "pradhan mantri awas", "housing scheme", "home subsidy",
      "pm awas", "आवास योजना", "प्रधानमंत्री आवास", "पीएमएवाई",
    ],
  },
  "voter-registration": {
    primaryConcepts: ["voter"],
    secondaryConcepts: [],
    phrases: [
      "voter id", "voter card", "new voter", "form 6", "epic card", "voter list",
      "वोटर आईडी", "मतदाता पंजीकरण", "फॉर्म 6", "मतदाता सूची",
    ],
  },
  "rti-submit": {
    primaryConcepts: ["rti"],
    secondaryConcepts: [],
    phrases: [
      "right to information", "file rti", "rti online", "rti request",
      "सूचना का अधिकार", "आरटीआई",
    ],
  },
  "cybercrime-report": {
    primaryConcepts: ["cyber"],
    secondaryConcepts: [],
    phrases: [
      "cyber crime", "cybercrime", "online fraud", "upi fraud", "bank scam",
      "report fraud", "1930", "साइबर क्राइम", "ऑनलाइन फ्रॉड", "ऑनलाइन ठगी",
    ],
  },
};

export function normalizeText(input: string): string {
  return input
    .normalize("NFC")
    .toLowerCase()
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/[.,!?;:'"()[\]{}।॥/\\|_~`@#$%^&*+=<>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function tokenizeQuery(normalized: string): { allTokens: string[]; meaningfulTokens: string[] } {
  if (!normalized) return { allTokens: [], meaningfulTokens: [] };
  const allTokens = normalized.split(" ").filter(Boolean);
  const meaningfulTokens = allTokens.filter((t) => !STOP_WORDS.has(t));
  return { allTokens, meaningfulTokens };
}

function getConceptsForTokens(tokens: string[]): Set<string> {
  const concepts = new Set<string>();
  for (const token of tokens) {
    const direct = TOKEN_TO_CONCEPTS.get(token);
    if (direct) {
      direct.forEach((c) => concepts.add(c));
      continue;
    }
    // Check safe stem prefix matching only for Latin/Devanagari tokens >= 5 chars
    if (token.length >= 5) {
      for (const [dictToken, mappedConcepts] of TOKEN_TO_CONCEPTS.entries()) {
        if (dictToken.length >= 5 && (dictToken.startsWith(token) || token.startsWith(dictToken))) {
          mappedConcepts.forEach((c) => concepts.add(c));
        }
      }
    }
  }
  return concepts;
}

/**
 * Deterministic, rule-based multilingual search across English, Hinglish, and Hindi Devanagari.
 * Note: stateFilter is intentionally NOT used to distort relevance scores or fake state eligibility.
 */
export function processSearch(query: string, _stateFilter?: string): SearchResponse {
  const normalized = normalizeText(query);
  if (!normalized) {
    return { query, normalizedTokens: [], results: [], isAmbiguous: false };
  }

  const { allTokens, meaningfulTokens } = tokenizeQuery(normalized);
  const tokensToUse = meaningfulTokens.length > 0 ? meaningfulTokens : allTokens;
  const matchedConcepts = getConceptsForTokens(tokensToUse);

  // Handle genuinely broad single-concept queries directly with clarifying options
  const specificConcepts = new Set(
    [...matchedConcepts].filter((c) => c !== "renew" && c !== "update" && c !== "balance")
  );
  const isPureCardQuery =
    tokensToUse.length === 1 && (tokensToUse[0] === "card" || tokensToUse[0] === "कार्ड");

  if (isPureCardQuery) {
    const cardIds = ["pan-correction", "aadhaar-locator", "voter-registration"];
    const cardResults: SearchResult[] = cardIds
      .map((cid) => services.find((srv) => srv.id === cid))
      .filter((s): s is Service => Boolean(s))
      .map((s) => ({
        service: s,
        score: 10,
        matchTier: "possible" as const,
        matchedReason: "Card-related service in directory",
        matchedReasonHi: "कार्ड से संबंधित उपलब्ध सेवा",
      }));
    return {
      query,
      normalizedTokens: tokensToUse,
      results: cardResults,
      isAmbiguous: true,
      disambiguationPrompt: "Which card do you need help with — PAN, Aadhaar, or Voter ID?",
      disambiguationPromptHi: "आपको किस कार्ड में मदद चाहिए — पैन कार्ड, आधार या वोटर आईडी?",
    };
  }

  if (specificConcepts.size === 0 && matchedConcepts.has("renew")) {
    const renewIds = ["driving-licence-renew", "passport-apply"];
    const renewResults: SearchResult[] = renewIds
      .map((rid) => services.find((srv) => srv.id === rid))
      .filter((s): s is Service => Boolean(s))
      .map((s) => ({
        service: s,
        score: 10,
        matchTier: "possible" as const,
        matchedReason: "Renewal or reissue service",
        matchedReasonHi: "नवीनीकरण या री-इश्यू सेवा",
      }));
    return {
      query,
      normalizedTokens: tokensToUse,
      results: renewResults,
      isAmbiguous: true,
      disambiguationPrompt: "Are you looking to renew your driving licence or reissue a passport?",
      disambiguationPromptHi: "क्या आप ड्राइविंग लाइसेंस रिन्यू करना चाहते हैं या पासपोर्ट री-इश्यू कराना चाहते हैं?",
    };
  }

  if (specificConcepts.size === 0 && matchedConcepts.has("update")) {
    const updateIds = ["aadhaar-locator", "pan-correction"];
    const updateResults: SearchResult[] = updateIds
      .map((uid) => services.find((srv) => srv.id === uid))
      .filter((s): s is Service => Boolean(s))
      .map((s) => ({
        service: s,
        score: 10,
        matchTier: "possible" as const,
        matchedReason: "Detail update service",
        matchedReasonHi: "विवरण सुधार सेवा",
      }));
    return {
      query,
      normalizedTokens: tokensToUse,
      results: updateResults,
      isAmbiguous: true,
      disambiguationPrompt: "Are you trying to update your Aadhaar details or PAN card details?",
      disambiguationPromptHi: "क्या आप अपना आधार अपडेट कराना चाहते हैं या पैन कार्ड विवरण सुधारना चाहते हैं?",
    };
  }

  const scoredResults: SearchResult[] = [];

  for (const service of services) {
    const profile = SERVICE_PROFILES[service.id];
    let score = 0;
    const reasonsEn: string[] = [];
    const reasonsHi: string[] = [];

    // 1. Phrase matching (highest precision)
    const allServicePhrases = [
      ...(profile?.phrases || []),
      ...service.aliases.map(normalizeText),
      ...service.devanagariTerms.map(normalizeText),
    ];

    let phraseMatched = false;
    for (const phrase of allServicePhrases) {
      if (phrase && normalized.includes(phrase)) {
        score += 30;
        phraseMatched = true;
        break;
      }
    }
    if (phraseMatched) {
      reasonsEn.push("Matches your phrase directly");
      reasonsHi.push("आपके वाक्य से सीधा मेल");
    }

    // 2. Primary concept matching
    let primaryHits = 0;
    for (const concept of profile?.primaryConcepts || []) {
      if (matchedConcepts.has(concept)) {
        primaryHits++;
        score += 20;
      }
    }

    // 3. Secondary concept matching (only meaningful if a primary concept OR exact tag also matched, or multiple secondary)
    let secondaryHits = 0;
    for (const concept of profile?.secondaryConcepts || []) {
      if (matchedConcepts.has(concept)) {
        secondaryHits++;
        if (primaryHits > 0 || phraseMatched) {
          score += 8;
        }
      }
    }

    // 4. Exact whole-token matches against title, tags, and Devanagari terms
    const titleTokens = new Set(tokenizeQuery(normalizeText(service.title)).meaningfulTokens);
    const hiTitleTokens = new Set(tokenizeQuery(normalizeText(service.titleHi)).meaningfulTokens);
    const tagTokens = new Set(
      service.tags.flatMap((tag) => tokenizeQuery(normalizeText(tag)).meaningfulTokens)
    );
    const devaTokens = new Set(
      service.devanagariTerms.flatMap((term) => tokenizeQuery(normalizeText(term)).meaningfulTokens)
    );

    let exactTokenHits = 0;
    for (const token of tokensToUse) {
      if (token.length < 2 || GENERIC_TOKENS.has(token)) continue;
      if (titleTokens.has(token) || hiTitleTokens.has(token)) {
        score += 10;
        exactTokenHits++;
      } else if (tagTokens.has(token) || devaTokens.has(token)) {
        score += 7;
        exactTokenHits++;
      }
    }

    // Guard against generic single-word false positives (e.g., "update" or "renew" or "check" alone)
    if (primaryHits === 0 && !phraseMatched && exactTokenHits === 0 && secondaryHits === 0) {
      continue;
    }

    // Require minimum evidence threshold so stray weak matches don't pollute results
    if (score >= 10) {
      if (reasonsEn.length === 0) {
        if (primaryHits > 0) {
          reasonsEn.push("Matches the topic you asked about");
          reasonsHi.push("आपके विषय से मेल खाता है");
        } else {
          reasonsEn.push("Matches related service terms");
          reasonsHi.push("संबंधित शब्दों से मेल खाता है");
        }
      }

      scoredResults.push({
        service,
        score,
        matchTier: "possible",
        matchedReason: reasonsEn[0],
        matchedReasonHi: reasonsHi[0],
      });
    }
  }

  // Deterministic sort: score descending, then title ascending
  scoredResults.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.service.title.localeCompare(b.service.title);
  });

  // Assign plain tier labels (never AI confidence percentages)
  if (scoredResults.length > 0) {
    const topScore = scoredResults[0].score;
    for (let i = 0; i < scoredResults.length; i++) {
      if (i === 0 && (scoredResults.length === 1 || topScore - scoredResults[1].score >= 8)) {
        scoredResults[i].matchTier = "best";
      } else if (topScore - scoredResults[i].score <= 4 && i === 0) {
        scoredResults[i].matchTier = "possible";
      } else {
        scoredResults[i].matchTier = "possible";
      }
    }
  }

  // Detect genuine ambiguity so we ask a clarifying question instead of guessing
  let isAmbiguous = false;
  let disambiguationPrompt: string | undefined;
  let disambiguationPromptHi: string | undefined;

  if (scoredResults.length >= 2) {
    const top = scoredResults[0];
    const second = scoredResults[1];
    const closeScores = top.score - second.score <= 8;

    if (closeScores) {
      isAmbiguous = true;
      const topTwoIds = new Set([top.service.id, second.service.id]);
      if (topTwoIds.has("driving-licence-renew") && topTwoIds.has("vehicle-challan-pay")) {
        disambiguationPrompt = "Are you looking to renew your driving licence or check a traffic challan?";
        disambiguationPromptHi = "क्या आप ड्राइविंग लाइसेंस रिन्यू करना चाहते हैं या ट्रैफिक चालान जांचना चाहते हैं?";
      } else if (topTwoIds.has("pan-correction") && topTwoIds.has("itr-filing")) {
        disambiguationPrompt = "Are you looking to update your PAN card or file an Income Tax Return (ITR)?";
        disambiguationPromptHi = "क्या आप पैन कार्ड में सुधार करना चाहते हैं या आयकर रिटर्न (ITR) भरना चाहते हैं?";
      } else if (topTwoIds.has("driving-licence-renew") && topTwoIds.has("passport-apply")) {
        disambiguationPrompt = "Are you looking to renew your driving licence or apply for/reissue a passport?";
        disambiguationPromptHi = "क्या आप ड्राइविंग लाइसेंस रिन्यू कराना चाहते हैं या नया/री-इश्यू पासपोर्ट बनवाना चाहते हैं?";
      } else {
        disambiguationPrompt = "Multiple services in our directory may fit your request. Which one do you need?";
        disambiguationPromptHi = "हमारी सूची में एक से अधिक सेवाएँ मेल खाती हैं। आपको इनमें से किसकी जरूरत है?";
      }
    }
  }

  return {
    query,
    normalizedTokens: tokensToUse,
    results: scoredResults,
    isAmbiguous,
    disambiguationPrompt,
    disambiguationPromptHi,
  };
}

export interface AutocompleteSuggestion {
  label: string;
  query: string;
  serviceId?: string;
}

export function getQuerySuggestions(query: string, lang: "en" | "hi" = "en"): AutocompleteSuggestion[] {
  const normalized = normalizeText(query);
  if (!normalized) {
    return lang === "hi"
      ? [
          { label: "ड्राइविंग लाइसेंस रिन्यू करवाना है", query: "ड्राइविंग लाइसेंस रिन्यू", serviceId: "driving-licence-renew" },
          { label: "मेरी गाड़ी का चालान कैसे चेक करूँ?", query: "मेरी गाड़ी का चालान कैसे चेक करूँ?", serviceId: "vehicle-challan-pay" },
          { label: "नया पासपोर्ट आवेदन", query: "पासपोर्ट", serviceId: "passport-apply" },
          { label: "पीएफ बैलेंस कैसे देखें?", query: "पीएफ बैलेंस", serviceId: "epf-balance-status" },
        ]
      : [
          { label: "Renew driving licence (DL)", query: "Renew driving licence", serviceId: "driving-licence-renew" },
          { label: "Check & pay traffic challan", query: "Check traffic challan", serviceId: "vehicle-challan-pay" },
          { label: "I need a new passport", query: "I need a new passport", serviceId: "passport-apply" },
          { label: "How do I check my PF balance?", query: "How do I check my PF balance?", serviceId: "epf-balance-status" },
        ];
  }

  const searchRes = processSearch(query);
  const suggestions: AutocompleteSuggestion[] = [];
  const seen = new Set<string>();

  for (const item of searchRes.results.slice(0, 5)) {
    const title = lang === "hi" ? item.service.titleHi : item.service.title;
    if (!seen.has(item.service.id)) {
      seen.add(item.service.id);
      suggestions.push({
        label: title,
        query: lang === "hi" ? item.service.shortTitleHi : item.service.shortTitle,
        serviceId: item.service.id,
      });
    }
  }

  // Fallback partial match on short titles if nothing matched full rules yet while typing
  if (suggestions.length === 0 && normalized.length >= 2) {
    for (const s of services) {
      const haystack = normalizeText(`${s.title} ${s.titleHi} ${s.tags.join(" ")} ${s.devanagariTerms.join(" ")}`);
      if (haystack.includes(normalized)) {
        suggestions.push({
          label: lang === "hi" ? s.titleHi : s.title,
          query: lang === "hi" ? s.shortTitleHi : s.shortTitle,
          serviceId: s.id,
        });
      }
      if (suggestions.length >= 5) break;
    }
  }

  return suggestions.slice(0, 5);
}
