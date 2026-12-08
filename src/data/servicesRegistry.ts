export interface GovernmentOrganisation {
  code: string;
  name: string;
  nameHi: string;
  level: "central" | "state";
}

export interface Department {
  id: string;
  name: string;
  nameHi: string;
  orgCode: string;
  officialUrl: string;
}

export interface Category {
  id: string;
  title: string;
  titleHi: string;
  slug: string;
  description: string;
  descriptionHi: string;
  pastelBg: string;
  pastelBorder: string;
  accentInk: string;
}

export interface ServiceRequirement {
  id: string;
  type: "document" | "eligibility_rule";
  description: string;
  descriptionHi: string;
  isMandatory: boolean;
  conditionNote?: string;
  conditionNoteHi?: string;
}

export interface ServiceStep {
  number: number;
  title: string;
  titleHi: string;
  instructions: string;
  instructionsHi: string;
}

export type InfoCertainty = "verified" | "state_dependent" | "confirm_on_portal";

export interface ServiceVerification {
  status: "verified" | "confirm_on_portal";
  lastVerified: string;
  sourceName: string;
  sourceUrl: string;
  notesEn: string;
  notesHi: string;
}

export interface Service {
  id: string;
  categoryId: string;
  deptId: string;
  title: string;
  titleHi: string;
  shortTitle: string;
  shortTitleHi: string;
  description: string;
  descriptionHi: string;
  applicability: string;
  applicabilityHi: string;
  averageProcessingTime: string;
  averageProcessingTimeHi: string;
  timelineCertainty: InfoCertainty;
  estimatedFees: string;
  estimatedFeesHi: string;
  feeCertainty: InfoCertainty;
  officialDeepLink: string;
  officialPortalNextSteps: string;
  officialPortalNextStepsHi: string;
  isStateSpecific: boolean;
  stateGuidanceEn: string;
  stateGuidanceHi: string;
  verification: ServiceVerification;
  tags: string[];
  aliases: string[];
  devanagariTerms: string[];
  requirements: ServiceRequirement[];
  steps: ServiceStep[];
  hasMockForm?: boolean;
  hasMockPayment?: boolean;
  hasMockEligibility?: boolean;
  hasMockTracking?: boolean;
  mockTrackingPrefix?: string;
}

// 1. Organisations
export const organisations: GovernmentOrganisation[] = [
  {
    code: "MoRTH",
    name: "Ministry of Road Transport and Highways",
    nameHi: "सड़क परिवहन और राजमार्ग मंत्रालय",
    level: "central",
  },
  {
    code: "EPFO",
    name: "Employees' Provident Fund Organisation",
    nameHi: "कर्मचारी भविष्य निधि संगठन (EPFO)",
    level: "central",
  },
  {
    code: "ECI",
    name: "Election Commission of India",
    nameHi: "भारत निर्वाचन आयोग",
    level: "central",
  },
  {
    code: "MoF",
    name: "Income Tax Department, Ministry of Finance",
    nameHi: "आयकर विभाग, वित्त मंत्रालय",
    level: "central",
  },
  {
    code: "MEA",
    name: "Ministry of External Affairs",
    nameHi: "विदेश मंत्रालय",
    level: "central",
  },
  {
    code: "MeitY",
    name: "Ministry of Electronics and Information Technology",
    nameHi: "इलेक्ट्रॉनिक्स और सूचना प्रौद्योगिकी मंत्रालय",
    level: "central",
  },
  {
    code: "MoHUA",
    name: "Ministry of Housing and Urban Affairs",
    nameHi: "आवासन और शहरी कार्य मंत्रालय",
    level: "central",
  },
  {
    code: "MHA",
    name: "Ministry of Home Affairs (I4C)",
    nameHi: "गृह मंत्रालय (साइबर अपराध समन्वय)",
    level: "central",
  },
  {
    code: "DoPT",
    name: "Department of Personnel and Training",
    nameHi: "कार्मिक और प्रशिक्षण विभाग",
    level: "central",
  },
  {
    code: "UIDAI",
    name: "Unique Identification Authority of India",
    nameHi: "भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI)",
    level: "central",
  },
];

// 2. Departments / Portals
export const departments: Department[] = [
  {
    id: "morth-vahan",
    name: "NextGen eChallan / Parivahan",
    nameHi: "नेक्स्टजेन ई-चालान / परिवहन",
    orgCode: "MoRTH",
    officialUrl: "https://echallan.parivahan.gov.in",
  },
  {
    id: "morth-sarathi",
    name: "Sarathi Parivahan",
    nameHi: "सारथी परिवहन सेवा",
    orgCode: "MoRTH",
    officialUrl: "https://sarathi.parivahan.gov.in",
  },
  {
    id: "epfo-portal",
    name: "EPFO Member Passbook & Unified Portal",
    nameHi: "ईपीएफओ सदस्य पासबुक और पोर्टल",
    orgCode: "EPFO",
    officialUrl: "https://passbook.epfindia.gov.in",
  },
  {
    id: "eci-voter",
    name: "Voters' Service Portal (ECI)",
    nameHi: "मतदाता सेवा पोर्टल (ECI)",
    orgCode: "ECI",
    officialUrl: "https://voters.eci.gov.in",
  },
  {
    id: "mof-incometax",
    name: "Income Tax e-Filing Portal",
    nameHi: "आयकर ई-फाइलिंग पोर्टल",
    orgCode: "MoF",
    officialUrl: "https://www.incometax.gov.in",
  },
  {
    id: "mof-pan-protean",
    name: "Protean eGov PAN Portal (Authorized by Income Tax Dept)",
    nameHi: "प्रोटीन ई-गव पैन पोर्टल (आयकर विभाग द्वारा अधिकृत)",
    orgCode: "MoF",
    officialUrl: "https://onlineservices.proteantech.in",
  },
  {
    id: "mea-passport",
    name: "Passport Seva",
    nameHi: "पासपोर्ट सेवा",
    orgCode: "MEA",
    officialUrl: "https://www.passportindia.gov.in",
  },
  {
    id: "meity-digilocker",
    name: "DigiLocker",
    nameHi: "डिजिलॉकर",
    orgCode: "MeitY",
    officialUrl: "https://www.digilocker.gov.in",
  },
  {
    id: "mohua-pmay",
    name: "PMAY Urban Portal",
    nameHi: "प्रधानमंत्री आवास योजना (शहरी) पोर्टल",
    orgCode: "MoHUA",
    officialUrl: "https://pmaymis.gov.in",
  },
  {
    id: "mha-cyber",
    name: "National Cyber Crime Reporting Portal",
    nameHi: "राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल",
    orgCode: "MHA",
    officialUrl: "https://cybercrime.gov.in",
  },
  {
    id: "dopt-rti",
    name: "RTI Online",
    nameHi: "आरटीआई ऑनलाइन पोर्टल",
    orgCode: "DoPT",
    officialUrl: "https://rtionline.gov.in",
  },
  {
    id: "uidai-portal",
    name: "UIDAI Aadhaar Seva & myAadhaar",
    nameHi: "UIDAI आधार सेवा और myAadhaar",
    orgCode: "UIDAI",
    officialUrl: "https://appointments.uidai.gov.in",
  },
];

// 3. Citizen-oriented Categories (all 12 services mapped cleanly, zero dead-ends)
export const categories: Category[] = [
  {
    id: "drive-travel",
    title: "Drive and travel",
    titleHi: "गाड़ी और यात्रा",
    slug: "drive-travel",
    description: "Driving licence renewal, traffic challans, and Indian passports",
    descriptionHi: "ड्राइविंग लाइसेंस नवीनीकरण, ट्रैफिक चालान और पासपोर्ट सेवाएँ",
    pastelBg: "#DCE7FF",
    pastelBorder: "#8AA3DC",
    accentInk: "#2544B8",
  },
  {
    id: "my-documents",
    title: "My documents",
    titleHi: "मेरे दस्तावेज़",
    slug: "my-documents",
    description: "Aadhaar centres, DigiLocker records, and PAN card updates",
    descriptionHi: "आधार केंद्र, डिजिलॉकर दस्तावेज़ और पैन कार्ड सुधार",
    pastelBg: "#E3F3EC",
    pastelBorder: "#7BB39A",
    accentInk: "#203B30",
  },
  {
    id: "money-tax",
    title: "Money and tax",
    titleHi: "पैसा और टैक्स",
    slug: "money-tax",
    description: "Income tax return (ITR) filing and EPF provident fund balance",
    descriptionHi: "आयकर रिटर्न (ITR) और ईपीएफ बैलेंस व क्लेम स्थिति",
    pastelBg: "#FFF4DB",
    pastelBorder: "#D4A34A",
    accentInk: "#6E4A00",
  },
  {
    id: "home-benefits",
    title: "Home and benefits",
    titleHi: "घर और योजनाएँ",
    slug: "home-benefits",
    description: "PMAY affordable housing assistance and eligibility",
    descriptionHi: "प्रधानमंत्री आवास योजना (PMAY) पात्रता और आवेदन जानकारी",
    pastelBg: "#EAF4E1",
    pastelBorder: "#8BB074",
    accentInk: "#203B30",
  },
  {
    id: "my-vote",
    title: "My vote",
    titleHi: "मेरा वोट और अधिकार",
    slug: "my-vote",
    description: "New voter registration (Form 6) and Right to Information (RTI)",
    descriptionHi: "नया मतदाता पंजीकरण (फॉर्म 6) और सूचना का अधिकार (RTI)",
    pastelBg: "#EBEBFF",
    pastelBorder: "#9595DC",
    accentInk: "#2544B8",
  },
  {
    id: "report-fraud",
    title: "Report fraud",
    titleHi: "धोखाधड़ी की रिपोर्ट",
    slug: "report-fraud",
    description: "Report cybercrime, online scams, and financial fraud",
    descriptionHi: "साइबर अपराध, ऑनलाइन ठगी और धोखाधड़ी की शिकायत दर्ज करें",
    pastelBg: "#FDECE8",
    pastelBorder: "#D6897A",
    accentInk: "#8E2216",
  },
];

// 4. Audited 12 Services Seed
export const services: Service[] = [
  {
    id: "driving-licence-renew",
    categoryId: "drive-travel",
    deptId: "morth-sarathi",
    title: "Renew Driving Licence (DL)",
    titleHi: "ड्राइविंग लाइसेंस का नवीनीकरण (DL Renew)",
    shortTitle: "Renew Driving Licence",
    shortTitleHi: "ड्राइविंग लाइसेंस नवीनीकरण",
    description:
      "Renew an expired or soon-to-expire Indian Driving Licence online through your state's Sarathi Parivahan portal.",
    descriptionHi:
      "अपने राज्य के सारथी परिवहन पोर्टल के माध्यम से समाप्त हो चुके या जल्द समाप्त होने वाले ड्राइविंग लाइसेंस को ऑनलाइन रिन्यू करें।",
    applicability:
      "Indian driving licence holders applying within 1 year before expiry or after expiry (note: delays over 1 year typically require a driving re-test).",
    applicabilityHi:
      "भारतीय ड्राइविंग लाइसेंस धारक जो समाप्ति से 1 वर्ष पहले या समाप्ति के बाद नवीनीकरण के लिए आवेदन कर रहे हैं (1 वर्ष से अधिक देरी होने पर दोबारा ड्राइविंग टेस्ट देना पड़ सकता है)।",
    averageProcessingTime: "Typically 15–30 days (varies by state RTO)",
    averageProcessingTimeHi: "आमतौर पर 15–30 दिन (राज्य के RTO पर निर्भर)",
    timelineCertainty: "state_dependent",
    estimatedFees: "₹200 base CMVR renewal fee + state smart card/service charges (late penalty if expired > 1 year)",
    estimatedFeesHi: "₹200 मूल नवीनीकरण शुल्क + राज्य के अनुसार स्मार्ट कार्ड/सेवा शुल्क (1 वर्ष से अधिक देरी पर अतिरिक्त जुर्माना)",
    feeCertainty: "state_dependent",
    officialDeepLink: "https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do",
    officialPortalNextSteps:
      "Select your state, choose 'Apply for DL Renewal', enter your DL number and date of birth, upload Form 1A if applicable, and pay the RTO fee.",
    officialPortalNextStepsHi:
      "अपना राज्य चुनें, 'Apply for DL Renewal' चुनें, लाइसेंस नंबर व जन्मतिथि दर्ज करें, लागू होने पर फॉर्म 1A अपलोड करें और शुल्क जमा करें।",
    isStateSpecific: true,
    stateGuidanceEn:
      "Driving licence fees, contactless e-KYC availability, and RTO appointment rules vary by State/UT. Select your state on Sarathi Parivahan.",
    stateGuidanceHi:
      "ड्राइविंग लाइसेंस शुल्क, कॉन्टैक्टलेस ई-केवाईसी और RTO अपॉइंटमेंट के नियम राज्य के अनुसार अलग-अलग होते हैं। सारथी पोर्टल पर अपना राज्य चुनें।",
    verification: {
      status: "verified",
      lastVerified: "2026-12-07",
      sourceName: "Sarathi Parivahan (MoRTH)",
      sourceUrl: "https://sarathi.parivahan.gov.in",
      notesEn: "Form 1A medical certificate rules (age 40+ or transport vehicles) and base fee verified against MoRTH / Sarathi guidance. Smart card fee varies by state.",
      notesHi: "फॉर्म 1A मेडिकल प्रमाणपत्र नियम (40+ आयु या कमर्शियल वाहन) और मूल शुल्क परिवहन दिशानिर्देशों के आधार पर सत्यापित हैं। राज्य शुल्क भिन्न हो सकते हैं।",
    },
    tags: ["driving licence", "license", "dl", "renew", "rto", "parivahan", "sarathi", "form 1a"],
    aliases: [
      "renew driving licence",
      "renew driving license",
      "driving licence renew",
      "dl renewal",
      "license expire",
      "rto licence",
      "driving licence renew karwana hai",
      "licence renew kaise kare",
      "dl renew karna hai",
    ],
    devanagariTerms: [
      "ड्राइविंग लाइसेंस",
      "लाइसेंस",
      "रिन्यू",
      "नवीनीकरण",
      "आरटीओ",
      "डीएल",
      "गाड़ी चलाने का लाइसेंस",
    ],
    requirements: [
      {
        id: "dl-doc-1",
        type: "document",
        description: "Existing Driving Licence (DL) number and copy",
        descriptionHi: "वर्तमान ड्राइविंग लाइसेंस (DL) नंबर और प्रति",
        isMandatory: true,
      },
      {
        id: "dl-doc-2",
        type: "document",
        description: "Proof of Address (Aadhaar, Passport, Voter ID, or utility bill) if updating address or requested by RTO",
        descriptionHi: "पते का प्रमाण (आधार, पासपोर्ट, वोटर आईडी या बिजली/पानी बिल) यदि पता बदलना हो या RTO माँगे",
        isMandatory: true,
      },
      {
        id: "dl-doc-3",
        type: "document",
        description: "Recent passport-size photograph and signature image",
        descriptionHi: "हाल का पासपोर्ट साइज फोटो और हस्ताक्षर की स्कैन कॉपी",
        isMandatory: true,
      },
      {
        id: "dl-doc-4",
        type: "document",
        description: "Medical Certificate Form 1A signed by a registered medical practitioner",
        descriptionHi: "पंजीकृत डॉक्टर द्वारा हस्ताक्षरित मेडिकल सर्टिफिकेट (फॉर्म 1A)",
        isMandatory: false,
        conditionNote: "Mandatory if you are 40 years or older, or renewing a transport/commercial vehicle licence.",
        conditionNoteHi: "यदि आपकी आयु 40 वर्ष या अधिक है, या आप कमर्शियल वाहन लाइसेंस रिन्यू कर रहे हैं, तो यह अनिवार्य है।",
      },
      {
        id: "dl-elig-1",
        type: "eligibility_rule",
        description: "My licence is expiring within 1 year, or expired less than 1 year ago (otherwise a re-test may apply).",
        descriptionHi: "मेरा लाइसेंस 1 साल के अंदर समाप्त हो रहा है या 1 साल से कम समय पहले समाप्त हुआ है।",
        isMandatory: true,
      },
      {
        id: "dl-elig-2",
        type: "eligibility_rule",
        description: "My Driving Licence is not suspended or disqualified by an RTO or court.",
        descriptionHi: "मेरा ड्राइविंग लाइसेंस किसी RTO या न्यायालय द्वारा निलंबित या रद्द नहीं किया गया है।",
        isMandatory: true,
      },
    ],
    steps: [
      {
        number: 1,
        title: "Choose your state on Sarathi",
        titleHi: "सारथी पोर्टल पर अपना राज्य चुनें",
        instructions: "Open sarathi.parivahan.gov.in and select the state or Union Territory that issued your Driving Licence.",
        instructionsHi: "sarathi.parivahan.gov.in खोलें और वह राज्य चुनें जहाँ से आपका लाइसेंस जारी हुआ है।",
      },
      {
        number: 2,
        title: "Enter DL details and verify",
        titleHi: "लाइसेंस विवरण दर्ज करें",
        instructions: "Choose 'Apply for DL Renewal', enter your DL number and date of birth, and verify via mobile OTP or Aadhaar e-KYC (where supported).",
        instructionsHi: "'Apply for DL Renewal' चुनें, अपना DL नंबर और जन्मतिथि डालें तथा OTP या आधार e-KYC से सत्यापित करें।",
      },
      {
        number: 3,
        title: "Upload documents & Form 1A",
        titleHi: "दस्तावेज़ और फॉर्म 1A अपलोड करें",
        instructions: "Upload any required proofs and signed Form 1A medical certificate if you are 40+ or hold a transport licence.",
        instructionsHi: "जरूरी दस्तावेज़ और (40+ आयु या कमर्शियल लाइसेंस होने पर) डॉक्टर का फॉर्म 1A अपलोड करें।",
      },
      {
        number: 4,
        title: "Pay fee and track RTO dispatch",
        titleHi: "शुल्क जमा करें और स्थिति देखें",
        instructions: "Pay the online fee, save the acknowledgment receipt, and complete RTO visit only if your state requires in-person verification.",
        instructionsHi: "ऑनलाइन शुल्क का भुगतान करें, रसीद सहेजें और यदि आपके राज्य में आवश्यक हो तो RTO अपॉइंटमेंट पूरा करें।",
      },
    ],
    hasMockEligibility: true,
    hasMockForm: true,
    hasMockTracking: true,
    mockTrackingPrefix: "DLN",
  },
  {
    id: "vehicle-challan-pay",
    categoryId: "drive-travel",
    deptId: "morth-vahan",
    title: "Check & Pay Traffic Challan",
    titleHi: "ट्रैफिक चालान जांचें और भरें",
    shortTitle: "Traffic Challan",
    shortTitleHi: "ट्रैफिक चालान",
    description:
      "Look up pending traffic challans against your vehicle registration or driving licence and pay online through NextGen eChallan.",
    descriptionHi:
      "अपने वाहन नंबर या ड्राइविंग लाइसेंस से जुड़े लंबित ट्रैफिक चालान की जाँच करें और आधिकारिक ई-चालान पोर्टल पर ऑनलाइन भुगतान करें।",
    applicability:
      "Vehicle owners and drivers checking or paying e-challans issued in states integrated with the national Parivahan eChallan system.",
    applicabilityHi:
      "वाहन मालिक और चालक जो राष्ट्रीय परिवहन ई-चालान प्रणाली से जुड़े राज्यों में जारी चालान देखना या भरना चाहते हैं।",
    averageProcessingTime: "Instant status check & receipt",
    averageProcessingTimeHi: "तुरंत चालान जाँच और रसीद",
    timelineCertainty: "verified",
    estimatedFees: "Varies by traffic offence and state rules (no GovOne fee; check portal payment gateway charges if any)",
    estimatedFeesHi: "अपराध और राज्य के नियमों के अनुसार अलग-अलग (GovOne कोई शुल्क नहीं लेता)",
    feeCertainty: "state_dependent",
    officialDeepLink: "https://echallan.parivahan.gov.in/index/accused-challan",
    officialPortalNextSteps:
      "Search by Challan Number, Vehicle Number (with last 5 digits of Chassis/Engine number), or DL Number, solve the captcha, verify OTP, and pay.",
    officialPortalNextStepsHi:
      "चालान नंबर, वाहन नंबर (चेसिस/इंजन नंबर के अंतिम 5 अंकों के साथ), या DL नंबर से खोजें, कैप्चा भरें, OTP सत्यापित करें और भुगतान करें।",
    isStateSpecific: true,
    stateGuidanceEn:
      "Some states and city traffic police also maintain dedicated state portals or Lok Adalat settlement windows. If a challan is marked 'Court', it cannot be paid online on eChallan.",
    stateGuidanceHi:
      "कुछ राज्य और शहर की ट्रैफिक पुलिस अलग राज्य पोर्टल या लोक अदालत का उपयोग करती हैं। यदि चालान 'Court' को भेजा गया है, तो उसका भुगतान यहाँ ऑनलाइन नहीं हो सकता।",
    verification: {
      status: "verified",
      lastVerified: "2026-12-07",
      sourceName: "NextGen eChallan (Parivahan / MoRTH)",
      sourceUrl: "https://echallan.parivahan.gov.in",
      notesEn: "Search inputs (Challan No., Vehicle No. + last 5 characters of Chassis/Engine No., or DL No.) verified against official Parivahan eChallan workflow.",
      notesHi: "चालान खोज प्रक्रिया (वाहन नंबर + चेसिस/इंजन के अंतिम 5 अंक, चालान नंबर या DL नंबर) आधिकारिक ई-चालान पोर्टल के अनुसार सत्यापित है।",
    },
    tags: ["challan", "traffic", "fine", "echallan", "parivahan", "penalty", "police", "vehicle"],
    aliases: [
      "traffic challan",
      "pay challan",
      "check challan",
      "vehicle fine",
      "gaadi ka challan",
      "meri gaadi ka challan",
      "chalan check",
      "car fine",
      "bike challan",
      "scooty challan",
    ],
    devanagariTerms: [
      "चालान",
      "गाड़ी का चालान",
      "ट्रैफिक",
      "जुर्माना",
      "पुलिस चालान",
      "वाहन",
      "गाड़ी",
      "चेक",
    ],
    requirements: [
      {
        id: "chl-doc-1",
        type: "document",
        description: "Vehicle Registration Number (RC), Driving Licence Number, or Challan ID",
        descriptionHi: "वाहन पंजीकरण नंबर (RC), ड्राइविंग लाइसेंस नंबर, या चालान नंबर",
        isMandatory: true,
      },
      {
        id: "chl-doc-2",
        type: "document",
        description: "Last 5 characters of Engine Number or Chassis Number (found on your RC)",
        descriptionHi: "इंजन नंबर या चेसिस नंबर के अंतिम 5 अक्षर/अंक (RC पर उपलब्ध)",
        isMandatory: false,
        conditionNote: "Required when searching by Vehicle Number for security verification.",
        conditionNoteHi: "वाहन नंबर से खोजते समय सुरक्षा सत्यापन के लिए आवश्यक।",
      },
      {
        id: "chl-doc-3",
        type: "document",
        description: "Registered mobile number for OTP verification before payment",
        descriptionHi: "भुगतान से पहले OTP सत्यापन के लिए पंजीकृत मोबाइल नंबर",
        isMandatory: true,
      },
    ],
    steps: [
      {
        number: 1,
        title: "Open eChallan status page",
        titleHi: "ई-चालान स्टेटस पेज खोलें",
        instructions: "Choose whether to search using Challan Number, Vehicle Number, or Driving Licence Number.",
        instructionsHi: "चुनें कि आप चालान नंबर, वाहन नंबर या ड्राइविंग लाइसेंस नंबर से खोजना चाहते हैं।",
      },
      {
        number: 2,
        title: "Review violation details",
        titleHi: "उल्लंघन का विवरण जांचें",
        instructions: "Check the date, location, photo proof (if available), and whether the challan is payable online or routed to court.",
        instructionsHi: "तारीख, स्थान, फोटो प्रमाण (यदि उपलब्ध हो) देखें और जांचें कि चालान ऑनलाइन भरा जा सकता है या कोर्ट में लंबित है।",
      },
      {
        number: 3,
        title: "Verify OTP & pay securely",
        titleHi: "OTP सत्यापित कर सुरक्षित भुगतान करें",
        instructions: "Confirm via mobile OTP, complete payment via UPI/NetBanking/card, and download the official payment receipt.",
        instructionsHi: "मोबाइल OTP से पुष्टि करें, UPI/नेटबैंकिंग/कार्ड से भुगतान करें और आधिकारिक रसीद डाउनलोड करें।",
      },
    ],
    hasMockForm: true,
    hasMockPayment: true,
    hasMockTracking: true,
    mockTrackingPrefix: "CHL",
  },
  {
    id: "passport-apply",
    categoryId: "drive-travel",
    deptId: "mea-passport",
    title: "Apply for Fresh or Reissue Passport",
    titleHi: "नया पासपोर्ट या री-इश्यू आवेदन",
    shortTitle: "Passport Application",
    shortTitleHi: "पासपोर्ट आवेदन",
    description:
      "Apply for a new Indian Passport or reissue an existing one, pay fees, and book a Passport Seva Kendra (PSK) appointment.",
    descriptionHi:
      "नए भारतीय पासपोर्ट के लिए आवेदन करें या पुराने पासपोर्ट को री-इश्यू कराएँ, शुल्क भरें और पासपोर्ट सेवा केंद्र (PSK) अपॉइंटमेंट बुक करें।",
    applicability:
      "Indian citizens applying for a fresh passport or re-issue due to expiry, full pages, damage, loss, or detail changes.",
    applicabilityHi:
      "भारतीय नागरिक जो नया पासपोर्ट बनवाना चाहते हैं या समाप्ति, पन्ने भरने, क्षति या विवरण बदलने के कारण री-इश्यू कराना चाहते हैं।",
    averageProcessingTime: "Confirm current timelines on Passport Seva (Normal vs Tatkaal)",
    averageProcessingTimeHi: "सामान्य बनाम तत्काल सेवा का समय पासपोर्ट सेवा पोर्टल पर जांचें",
    timelineCertainty: "confirm_on_portal",
    estimatedFees: "Confirm on Passport Seva Fee Calculator (listed schedule: ₹2,500 standard 36-page adult; +₹2,500 for Tatkaal; ₹1,750 minor)",
    estimatedFeesHi: "पासपोर्ट सेवा शुल्क कैलकुलेटर पर पुष्टि करें (सूचीबद्ध शुल्क: वयस्क 36 पेज सामान्य ₹2,500; तत्काल +₹2,500; नाबालिग ₹1,750)",
    feeCertainty: "confirm_on_portal",
    officialDeepLink: "https://www.passportindia.gov.in",
    officialPortalNextSteps:
      "Register or sign in on Passport Seva, verify the exact fee in the official Fee Calculator, submit your application, and book a PSK/POPSK appointment.",
    officialPortalNextStepsHi:
      "पासपोर्ट सेवा पर रजिस्टर/लॉगिन करें, आधिकारिक Fee Calculator से सही शुल्क जांचें, आवेदन भरें और PSK/POPSK अपॉइंटमेंट बुक करें।",
    isStateSpecific: false,
    stateGuidanceEn:
      "Central service under the Ministry of External Affairs. You will choose your nearest Regional Passport Office (RPO) and PSK/POPSK during appointment booking.",
    stateGuidanceHi:
      "यह विदेश मंत्रालय की केंद्रीय सेवा है। अपॉइंटमेंट बुक करते समय आपको अपना नजदीकी क्षेत्रीय पासपोर्ट कार्यालय (RPO) और PSK/POPSK चुनना होगा।",
    verification: {
      status: "confirm_on_portal",
      lastVerified: "2026-12-07",
      sourceName: "Passport Seva (Ministry of External Affairs)",
      sourceUrl: "https://www.passportindia.gov.in",
      notesEn: "Official fee schedule and Tatkaal document list checked against passportindia.gov.in. Use the official Fee Calculator for your exact age/booklet/scheme combination.",
      notesHi: "शुल्क तालिका और तत्काल दस्तावेज़ सूची passportindia.gov.in से जांची गई है। अपनी श्रेणी के सटीक शुल्क के लिए आधिकारिक Fee Calculator देखें।",
    },
    tags: ["passport", "tatkaal", "reissue", "fresh passport", "psk", "mea", "travel", "abroad", "visa"],
    aliases: [
      "new passport",
      "apply passport",
      "reissue passport",
      "renew passport",
      "tatkaal passport",
      "passport seva",
      "i need a new passport",
      "passport banana hai",
    ],
    devanagariTerms: [
      "पासपोर्ट",
      "नया पासपोर्ट",
      "तत्काल पासपोर्ट",
      "विदेश यात्रा",
      "रीइश्यू",
    ],
    requirements: [
      {
        id: "ppt-doc-1",
        type: "document",
        description: "Proof of Current Address (Aadhaar, Electricity/Water bill, Bank passbook, Voter ID, or registered rent agreement)",
        descriptionHi: "वर्तमान पते का प्रमाण (आधार, बिजली/पानी बिल, बैंक पासबुक, वोटर आईडी या किरायानामा)",
        isMandatory: true,
      },
      {
        id: "ppt-doc-2",
        type: "document",
        description: "Proof of Date of Birth (Birth Certificate, Aadhaar, PAN Card, School Leaving Certificate, or Driving Licence)",
        descriptionHi: "जन्मतिथि का प्रमाण (जन्म प्रमाणपत्र, आधार, पैन कार्ड, स्कूल प्रमाणपत्र या ड्राइविंग लाइसेंस)",
        isMandatory: true,
      },
      {
        id: "ppt-doc-3",
        type: "document",
        description: "Old original Passport (with self-attested copies of first/last pages)",
        descriptionHi: "पुराना मूल पासपोर्ट (प्रथम और अंतिम पृष्ठ की स्व-सत्यापित प्रतियों सहित)",
        isMandatory: false,
        conditionNote: "Required only if applying for a passport reissue.",
        conditionNoteHi: "केवल पासपोर्ट री-इश्यू के आवेदन के लिए आवश्यक।",
      },
      {
        id: "ppt-doc-4",
        type: "document",
        description: "3 documents from UIDAI/Passport Seva's prescribed Tatkaal list + Tatkaal Undertaking",
        descriptionHi: "निर्धारित तत्काल सूची से 3 दस्तावेज़ + तत्काल अंडरटेकिंग फॉर्म",
        isMandatory: false,
        conditionNote: "Required only for Tatkaal applications (2 documents for minors below 18).",
        conditionNoteHi: "केवल तत्काल आवेदन के लिए आवश्यक (18 वर्ष से कम उम्र के लिए 2 दस्तावेज़)।",
      },
      {
        id: "ppt-doc-5",
        type: "document",
        description: "Class 10 / Matriculation certificate or eligible Non-ECR proof",
        descriptionHi: "10वीं कक्षा का प्रमाणपत्र या पात्र Non-ECR प्रमाण",
        isMandatory: false,
        conditionNote: "Recommended if eligible for Non-ECR (ECNR) status.",
        conditionNoteHi: "Non-ECR (ECNR) श्रेणी के लिए पात्र होने पर उपयोगी।",
      },
      {
        id: "ppt-elig-1",
        type: "eligibility_rule",
        description: "I am a citizen of India applying with original supporting documents for PSK verification.",
        descriptionHi: "मैं भारत का नागरिक हूँ और PSK सत्यापन के लिए मूल दस्तावेज़ साथ ले जाने में सक्षम हूँ।",
        isMandatory: true,
      },
    ],
    steps: [
      {
        number: 1,
        title: "Register on Passport Seva",
        titleHi: "पासपोर्ट सेवा पोर्टल पर पंजीकरण करें",
        instructions: "Create a login on passportindia.gov.in and select Fresh Passport or Re-issue of Passport.",
        instructionsHi: "passportindia.gov.in पर अकाउंट बनाएँ और Fresh या Re-issue पासपोर्ट चुनें।",
      },
      {
        number: 2,
        title: "Fill form & verify fee",
        titleHi: "फॉर्म भरें और शुल्क जांचें",
        instructions: "Complete personal, family, and address details accurately matching your original documents, and confirm the fee.",
        instructionsHi: "अपने मूल दस्तावेज़ों के अनुसार व्यक्तिगत व पते की जानकारी भरें और शुल्क की पुष्टि करें।",
      },
      {
        number: 3,
        title: "Pay online & schedule PSK slot",
        titleHi: "ऑनलाइन भुगतान कर PSK स्लॉट बुक करें",
        instructions: "Pay the fee online and book an appointment at a Passport Seva Kendra (PSK) or Post Office PSK.",
        instructionsHi: "ऑनलाइन शुल्क भरें और नजदीकी PSK या पोस्ट ऑफिस PSK में अपॉइंटमेंट बुक करें।",
      },
      {
        number: 4,
        title: "Attend PSK visit & police verification",
        titleHi: "PSK सत्यापन और पुलिस वेरिफिकेशन",
        instructions: "Carry all original documents to your appointment for biometrics/photos, followed by police verification if required.",
        instructionsHi: "बायोमेट्रिक्स और दस्तावेज़ जाँच के लिए मूल कागज़ात के साथ PSK जाएँ; इसके बाद आवश्यक होने पर पुलिस सत्यापन होगा।",
      },
    ],
    hasMockForm: true,
    hasMockTracking: true,
    mockTrackingPrefix: "PPT",
  },
  {
    id: "digilocker-docs",
    categoryId: "my-documents",
    deptId: "meity-digilocker",
    title: "Retrieve Documents via DigiLocker",
    titleHi: "डिजिलॉकर से डिजिटल दस्तावेज़ प्राप्त करें",
    shortTitle: "DigiLocker Documents",
    shortTitleHi: "डिजिलॉकर दस्तावेज़",
    description:
      "Access authentic digital versions of Aadhaar, PAN, Driving Licence, Vehicle RC, and school certificates directly from official issuers.",
    descriptionHi:
      "आधार, पैन, ड्राइविंग लाइसेंस, वाहन RC और स्कूल मार्कशीट जैसे आधिकारिक डिजिटल दस्तावेज़ सीधे जारीकर्ता विभाग से प्राप्त करें।",
    applicability:
      "Indian citizens with a mobile number or Aadhaar linked for OTP verification.",
    applicabilityHi:
      "भारतीय नागरिक जिनके पास OTP सत्यापन के लिए सक्रिय मोबाइल नंबर या आधार उपलब्ध है।",
    averageProcessingTime: "Instant digital fetch (once issuer record matches)",
    averageProcessingTimeHi: "तुरंत डिजिटल प्राप्ति (विवरण मेल खाने पर)",
    timelineCertainty: "verified",
    estimatedFees: "Free of cost",
    estimatedFeesHi: "निःशुल्क",
    feeCertainty: "verified",
    officialDeepLink: "https://www.digilocker.gov.in",
    officialPortalNextSteps:
      "Sign in with your mobile number or Aadhaar, search for the issuing department (e.g., UIDAI, MoRTH, CBSE), and fetch your document.",
    officialPortalNextStepsHi:
      "अपने मोबाइल नंबर या आधार से साइन इन करें, जारीकर्ता विभाग (जैसे UIDAI, MoRTH, CBSE) खोजें और दस्तावेज़ प्राप्त करें।",
    isStateSpecific: false,
    stateGuidanceEn:
      "Available nationwide. Note that availability of state board marksheets or state-issued certificates depends on whether your state board/department is onboarded.",
    stateGuidanceHi:
      "यह सेवा पूरे देश में उपलब्ध है। राज्य बोर्ड की मार्कशीट या राज्य प्रमाणपत्र इस बात पर निर्भर करते हैं कि आपका राज्य विभाग डिजिलॉकर से जुड़ा है या नहीं।",
    verification: {
      status: "verified",
      lastVerified: "2026-12-07",
      sourceName: "DigiLocker (MeitY)",
      sourceUrl: "https://www.digilocker.gov.in",
      notesEn: "Official digital locker platform under MeitY; free citizen access.",
      notesHi: "MeitY के अंतर्गत आधिकारिक डिजिटल दस्तावेज़ मंच; नागरिकों के लिए निःशुल्क।",
    },
    tags: ["digilocker", "digital documents", "marksheet", "certificate", "rc", "aadhaar pdf", "meity"],
    aliases: [
      "digilocker",
      "fetch documents",
      "download marksheet",
      "digital rc",
      "digital dl",
      "digital certificate download",
    ],
    devanagariTerms: [
      "डिजिलॉकर",
      "दस्तावेज़",
      "कागज़ात",
      "मार्कशीट",
      "सर्टिफिकेट",
      "डाउनलोड",
    ],
    requirements: [
      {
        id: "dlk-doc-1",
        type: "document",
        description: "Active mobile number (and Aadhaar number for Aadhaar-based sign-up)",
        descriptionHi: "सक्रिय मोबाइल नंबर (और आधार से पंजीकरण के लिए आधार नंबर)",
        isMandatory: true,
      },
      {
        id: "dlk-doc-2",
        type: "document",
        description: "Document identifier (such as Roll Number + Year for CBSE/Board marksheets, or Registration No. for RC)",
        descriptionHi: "दस्तावेज़ पहचान विवरण (जैसे मार्कशीट के लिए रोल नंबर व वर्ष, या RC के लिए वाहन नंबर)",
        isMandatory: false,
        conditionNote: "Required when fetching specific issuer documents.",
        conditionNoteHi: "विशिष्ट जारीकर्ता दस्तावेज़ प्राप्त करते समय आवश्यक।",
      },
      {
        id: "dlk-elig-1",
        type: "eligibility_rule",
        description: "My Aadhaar/mobile details match the name and date of birth on the issuing authority's record.",
        descriptionHi: "मेरे आधार/मोबाइल विवरण जारीकर्ता विभाग के रिकॉर्ड (नाम व जन्मतिथि) से मेल खाते हैं।",
        isMandatory: true,
      },
    ],
    steps: [
      {
        number: 1,
        title: "Sign in or create account",
        titleHi: "साइन इन या नया खाता बनाएँ",
        instructions: "Log in on digilocker.gov.in using your mobile number or Aadhaar and enter the OTP.",
        instructionsHi: "digilocker.gov.in पर मोबाइल नंबर या आधार और OTP से लॉगिन करें।",
      },
      {
        number: 2,
        title: "Search for document issuer",
        titleHi: "दस्तावेज़ जारीकर्ता खोजें",
        instructions: "Open 'Search Documents' and select the Ministry, State Board, Transport Department, or University.",
        instructionsHi: "'Search Documents' में जाकर संबंधित मंत्रालय, शिक्षा बोर्ड या परिवहन विभाग चुनें।",
      },
      {
        number: 3,
        title: "Fetch into Issued Documents",
        titleHi: "Issued Documents में सहेजें",
        instructions: "Enter the required ID/roll number and consent to fetch. Issued documents remain verifiable digitally.",
        instructionsHi: "आवश्यक आईडी/रोल नंबर दर्ज करें; प्राप्त दस्तावेज़ 'Issued Documents' में सुरक्षित रहेंगे।",
      },
    ],
    hasMockForm: true,
  },
  {
    id: "aadhaar-locator",
    categoryId: "my-documents",
    deptId: "uidai-portal",
    title: "Locate Aadhaar Enrolment / Update Centre",
    titleHi: "आधार नामांकन / अपडेट केंद्र खोजें",
    shortTitle: "Aadhaar Centre Locator",
    shortTitleHi: "आधार केंद्र खोजें",
    description:
      "Find authorised Aadhaar Seva Kendras, bank branches, or post offices near you for new Aadhaar enrolment or biometric/demographic updates.",
    descriptionHi:
      "नए आधार नामांकन या बायोमेट्रिक/पता/मोबाइल अपडेट के लिए अपने पास के अधिकृत आधार सेवा केंद्र, बैंक या डाकघर खोजें।",
    applicability:
      "Residents enrolling for Aadhaar or needing in-person updates (biometrics, mobile number link, photo, or name/DOB updates requiring physical verification).",
    applicabilityHi:
      "निवासी जो नया आधार बनवाना चाहते हैं या केंद्र पर जाकर बायोमेट्रिक, मोबाइल नंबर, फोटो या अन्य विवरण अपडेट कराना चाहते हैं।",
    averageProcessingTime: "Instant centre search; update processing varies after visit",
    averageProcessingTimeHi: "केंद्र खोज तुरंत; विज़िट के बाद अपडेट समय UIDAI प्रक्रिया पर निर्भर",
    timelineCertainty: "confirm_on_portal",
    estimatedFees:
      "Centre search & enrolment: Free | Mandatory child biometric updates (age 5/15): Free | Other updates: confirm UIDAI fee schedule (₹50–₹125 depending on update type)",
    estimatedFeesHi:
      "केंद्र खोज व नया नामांकन: निःशुल्क | बच्चों के अनिवार्य बायोमेट्रिक अपडेट (5/15 वर्ष): निःशुल्क | अन्य अपडेट: UIDAI शुल्क तालिका जांचें (₹50–₹125)",
    feeCertainty: "confirm_on_portal",
    officialDeepLink: "https://appointments.uidai.gov.in/easearch.aspx",
    officialPortalNextSteps:
      "Search by State, PIN code, or search text to view nearby active centres, or book a slot on bookappointment.uidai.gov.in.",
    officialPortalNextStepsHi:
      "राज्य, पिनकोड या शहर से सक्रिय केंद्र खोजें, या अपॉइंटमेंट पोर्टल पर समय स्लॉट बुक करें।",
    isStateSpecific: false,
    stateGuidanceEn:
      "Available across India. Online self-service address updates are also available via myaadhaar.uidai.gov.in if your mobile number is already linked.",
    stateGuidanceHi:
      "पूरे भारत में उपलब्ध। यदि आपका मोबाइल नंबर आधार से जुड़ा है, तो पता अपडेट myaadhaar.uidai.gov.in से ऑनलाइन भी हो सकता है।",
    verification: {
      status: "verified",
      lastVerified: "2026-12-07",
      sourceName: "UIDAI (Unique Identification Authority of India)",
      sourceUrl: "https://uidai.gov.in",
      notesEn: "Enrolment and mandatory child biometric update exemptions plus standard update fees checked against UIDAI guidance. Confirm current fee schedule at uidai.gov.in.",
      notesHi: "नामांकन व अनिवार्य बायोमेट्रिक छूट और सामान्य अपडेट शुल्क UIDAI दिशानिर्देशों से जांचे गए हैं।",
    },
    tags: ["aadhaar", "adhar", "uidai", "enrolment", "biometric", "seva kendra", "mobile link", "update"],
    aliases: [
      "aadhaar center",
      "aadhar centre",
      "aadhaar update",
      "aadhaar mobile link",
      "aadhaar biometric",
      "aadhaar seva kendra",
      "uidai appointment",
      "aadhar card update",
    ],
    devanagariTerms: [
      "आधार",
      "आधार कार्ड",
      "आधार केंद्र",
      "बायोमेट्रिक",
      "अपडेट",
      "मोबाइल लिंक",
      "नाम सुधार",
    ],
    requirements: [
      {
        id: "uid-doc-1",
        type: "document",
        description: "6-digit PIN code or State/District details to search nearby centres",
        descriptionHi: "नजदीकी केंद्र खोजने के लिए 6 अंकों का पिनकोड या राज्य/जिला विवरण",
        isMandatory: true,
      },
      {
        id: "uid-doc-2",
        type: "document",
        description: "Original Proof of Identity / Address / Date of Birth (as per UIDAI valid documents list) for demographic changes",
        descriptionHi: "पहचान/पता/जन्मतिथि का मूल प्रमाण (UIDAI मान्य दस्तावेज़ सूची के अनुसार) यदि विवरण बदलना हो",
        isMandatory: false,
        conditionNote: "Not required for biometric-only or mobile number updates when you visit with your Aadhaar.",
        conditionNoteHi: "केवल बायोमेट्रिक या मोबाइल नंबर अपडेट के लिए अतिरिक्त पहचान पत्र जरूरी नहीं (आधार साथ रखें)।",
      },
    ],
    steps: [
      {
        number: 1,
        title: "Search by PIN code or location",
        titleHi: "पिनकोड या स्थान से खोजें",
        instructions: "Open UIDAI's Enrolment Centre Locator and enter your PIN code, State, and District.",
        instructionsHi: "UIDAI केंद्र लोकेटर खोलें और अपना पिनकोड या राज्य/जिला दर्ज करें।",
      },
      {
        number: 2,
        title: "Check active centres & services",
        titleHi: "सक्रिय केंद्र और सेवाएँ जांचें",
        instructions: "Review whether the centre is an Aadhaar Seva Kendra, bank, or post office handling updates.",
        instructionsHi: "जांचें कि केंद्र आधार सेवा केंद्र, बैंक या डाकघर है और वहाँ आवश्यक अपडेट सेवा उपलब्ध है।",
      },
      {
        number: 3,
        title: "Book slot & bring originals",
        titleHi: "स्लॉट बुक करें और मूल दस्तावेज़ ले जाएँ",
        instructions: "Book an appointment online where available, and carry original supporting documents (not photocopies only).",
        instructionsHi: "उपलब्ध होने पर ऑनलाइन स्लॉट बुक करें और सत्यापन के लिए मूल दस्तावेज़ साथ ले जाएँ।",
      },
    ],
    hasMockForm: true,
  },
  {
    id: "pan-correction",
    categoryId: "my-documents",
    deptId: "mof-pan-protean",
    title: "Request PAN Card Correction or Reprint",
    titleHi: "पैन कार्ड सुधार या री-प्रिंट आवेदन",
    shortTitle: "PAN Card Correction",
    shortTitleHi: "पैन कार्ड सुधार",
    description:
      "Update your name, date of birth, father's name, photo, or signature on your PAN card, or request a reprint via an authorized portal.",
    descriptionHi:
      "अपने पैन कार्ड पर नाम, जन्मतिथि, पिता का नाम, फोटो या हस्ताक्षर अपडेट कराएँ या अधिकृत पोर्टल से री-प्रिंट का अनुरोध करें।",
    applicability:
      "Existing PAN holders needing data corrections or a replacement card (handled via Income Tax Dept's authorized providers: Protean eGov or UTIITSL).",
    applicabilityHi:
      "मौजूदा पैन कार्ड धारक जिन्हें विवरण सुधार या नया कार्ड चाहिए (आयकर विभाग के अधिकृत पोर्टल Protean eGov या UTIITSL के माध्यम से)।",
    averageProcessingTime: "Typically 7–15 working days (e-PAN arrives sooner)",
    averageProcessingTimeHi: "आमतौर पर 7–15 कार्यदिवस (e-PAN जल्दी प्राप्त होता है)",
    timelineCertainty: "confirm_on_portal",
    estimatedFees:
      "₹101–₹107 (physical card, India) | ₹66–₹72 (e-PAN only) | ₹50 reprint with no changes (confirm exact GST/e-Sign fee on portal)",
    estimatedFeesHi:
      "₹101–₹107 (फिजिकल कार्ड, भारत) | ₹66–₹72 (केवल e-PAN) | ₹50 बिना बदलाव री-प्रिंट (पोर्टल पर सटीक शुल्क पुष्टि करें)",
    feeCertainty: "verified",
    officialDeepLink: "https://onlineservices.proteantech.in/paam/endUserRegisterContact.html",
    officialPortalNextSteps:
      "Select 'Changes or Correction in existing PAN Data', enter your PAN and contact details, complete e-KYC or document upload, and pay the non-refundable processing fee.",
    officialPortalNextStepsHi:
      "'Changes or Correction in existing PAN Data' चुनें, पैन नंबर व विवरण भरें, e-KYC या दस्तावेज़ अपलोड करें और प्रोसेसिंग शुल्क जमा करें।",
    isStateSpecific: false,
    stateGuidanceEn:
      "Central Income Tax Department service delivered nationwide through authorized service providers Protean eGov (formerly NSDL e-Gov) and UTIITSL.",
    stateGuidanceHi:
      "यह केंद्रीय आयकर विभाग की सेवा है जो अधिकृत पोर्टल Protean eGov (पूर्व में NSDL e-Gov) और UTIITSL द्वारा पूरे देश में दी जाती है।",
    verification: {
      status: "verified",
      lastVerified: "2026-12-07",
      sourceName: "Income Tax Dept / Protean eGov",
      sourceUrl: "https://onlineservices.proteantech.in/paam/endUserRegisterContact.html",
      notesEn: "Updated legacy nsdl.com domain to official current domain onlineservices.proteantech.in; verified standard Indian dispatch vs e-PAN fees.",
      notesHi: "पुराने NSDL डोमेन को वर्तमान आधिकारिक डोमेन onlineservices.proteantech.in से अपडेट किया गया और शुल्क संरचना सत्यापित की गई।",
    },
    tags: ["pan", "pan card", "correction", "update pan", "protean", "nsdl", "reprint", "name change"],
    aliases: [
      "pan correction",
      "pan card update",
      "change name in pan",
      "pan card reprint",
      "nsdl pan",
      "protean pan",
      "pan card details change",
    ],
    devanagariTerms: [
      "पैन कार्ड",
      "पैन",
      "नाम सुधार",
      "जन्मतिथि सुधार",
      "पैन रीप्रिंट",
    ],
    requirements: [
      {
        id: "pan-doc-1",
        type: "document",
        description: "Existing 10-character PAN number",
        descriptionHi: "मौजूदा 10 अंकों का पैन (PAN) नंबर",
        isMandatory: true,
      },
      {
        id: "pan-doc-2",
        type: "document",
        description: "Proof of Identity and Address showing the corrected details (e.g., Aadhaar Card, Passport, Voter ID)",
        descriptionHi: "सही विवरण दर्शाने वाला पहचान व पते का प्रमाण (जैसे आधार कार्ड, पासपोर्ट, वोटर आईडी)",
        isMandatory: true,
      },
      {
        id: "pan-doc-3",
        type: "document",
        description: "Proof of Date of Birth (Birth Certificate, Class 10 certificate, Aadhaar, or Passport)",
        descriptionHi: "जन्मतिथि का प्रमाण (जन्म प्रमाणपत्र, 10वीं की मार्कशीट, आधार या पासपोर्ट)",
        isMandatory: true,
      },
      {
        id: "pan-doc-4",
        type: "document",
        description: "Marriage certificate or Official Gazette notification",
        descriptionHi: "विवाह प्रमाणपत्र या राजपत्र (Gazette) अधिसूचना",
        isMandatory: false,
        conditionNote: "Required only if requesting a legal name change after marriage or gazette notification.",
        conditionNoteHi: "केवल विवाह के बाद या राजपत्र के माध्यम से नाम बदलने की स्थिति में आवश्यक।",
      },
    ],
    steps: [
      {
        number: 1,
        title: "Select correction application",
        titleHi: "सुधार आवेदन प्रकार चुनें",
        instructions: "On Protean eGov, select 'Changes or Correction in existing PAN Data' and choose Individual.",
        instructionsHi: "Protean eGov पर 'Changes or Correction in existing PAN Data' और Individual श्रेणी चुनें।",
      },
      {
        number: 2,
        title: "Mark fields to update",
        titleHi: "बदले जाने वाले विवरण चुनें",
        instructions: "Check only the boxes for fields you want changed (Name, DOB, Photo, etc.) and choose paperless Aadhaar e-KYC or scanned upload.",
        instructionsHi: "केवल उन्हीं बॉक्स को चुनें जिन्हें सुधारना है और पेपरलेस आधार e-KYC या दस्तावेज़ अपलोड विकल्प चुनें।",
      },
      {
        number: 3,
        title: "Pay fee & save acknowledgement",
        titleHi: "शुल्क भरें और रसीद सहेजें",
        instructions: "Note that the fee is non-refundable if documents mismatch. Save the 15-digit acknowledgement number to track dispatch.",
        instructionsHi: "भुगतान के बाद 15 अंकों की पावती संख्या सहेजें (दस्तावेज़ मेल न खाने पर शुल्क वापस नहीं होता)।",
      },
    ],
    hasMockForm: true,
  },
  {
    id: "itr-filing",
    categoryId: "money-tax",
    deptId: "mof-incometax",
    title: "File Income Tax Return (ITR)",
    titleHi: "आयकर रिटर्न (ITR) फाइल करें",
    shortTitle: "Income Tax Return (ITR)",
    shortTitleHi: "आयकर रिटर्न (ITR)",
    description:
      "File your annual Income Tax Return online, review pre-filled salary/TDS details in AIS/Form 26AS, and e-verify your submission.",
    descriptionHi:
      "अपना वार्षिक आयकर रिटर्न ऑनलाइन फाइल करें, AIS/फॉर्म 26AS में पहले से भरी जानकारी जांचें और रिटर्न को ई-सत्यापित (e-Verify) करें।",
    applicability:
      "Individual taxpayers (salaried, freelancers, pensioners, or anyone claiming TDS refunds) with an active PAN linked to Aadhaar.",
    applicabilityHi:
      "व्यक्तिगत करदाता (वेतनभोगी, फ्रीलांसर, पेंशनभोगी या TDS रिफंड चाहने वाले) जिनका पैन आधार से लिंक है।",
    averageProcessingTime: "Typically 15–45 days after e-verification (varies by ITR form)",
    averageProcessingTimeHi: "ई-सत्यापन के बाद आमतौर पर 15–45 दिन (ITR फॉर्म पर निर्भर)",
    timelineCertainty: "confirm_on_portal",
    estimatedFees: "Free on the official Income Tax e-Filing portal (tax due depends on your income)",
    estimatedFeesHi: "आधिकारिक आयकर पोर्टल पर फाइलिंग निःशुल्क (यदि कर देय हो तो आय के अनुसार लागू)",
    feeCertainty: "verified",
    officialDeepLink: "https://www.incometax.gov.in/iec/foportal/",
    officialPortalNextSteps:
      "Log in with your PAN, check AIS and Form 26AS, choose the applicable Assessment Year and ITR form, validate your bank account, and e-verify within 30 days.",
    officialPortalNextStepsHi:
      "अपने पैन से लॉगिन करें, AIS व फॉर्म 26AS जांचें, सही निर्धारण वर्ष व ITR फॉर्म चुनें और 30 दिनों के भीतर e-Verify करें।",
    isStateSpecific: false,
    stateGuidanceEn:
      "Central Income Tax service applicable across India. Deadlines and tax regime rules depend on the Assessment Year.",
    stateGuidanceHi:
      "पूरे भारत में लागू केंद्रीय सेवा। अंतिम तिथियाँ और टैक्स नियम संबंधित निर्धारण वर्ष पर निर्भर करते हैं।",
    verification: {
      status: "verified",
      lastVerified: "2026-12-07",
      sourceName: "Income Tax Department e-Filing Portal",
      sourceUrl: "https://www.incometax.gov.in/iec/foportal/",
      notesEn: "Official portal URL updated to www.incometax.gov.in/iec/foportal/ and 30-day e-verification window confirmed.",
      notesHi: "आधिकारिक पोर्टल लिंक www.incometax.gov.in/iec/foportal/ पर अपडेट और ई-सत्यापन प्रक्रिया सत्यापित।",
    },
    tags: ["income tax", "itr", "tax return", "tax refund", "tds", "form 16", "ais", "26as", "e-filing"],
    aliases: [
      "file itr",
      "income tax return",
      "tax refund",
      "income tax filing",
      "itr file karna hai",
      "tax kaise bhare",
    ],
    devanagariTerms: [
      "इनकम टैक्स",
      "आयकर",
      "आयकर रिटर्न",
      "आईटीआर",
      "टैक्स रिफंड",
      "टैक्स",
    ],
    requirements: [
      {
        id: "itr-doc-1",
        type: "document",
        description: "PAN Card (linked with Aadhaar) and Income Tax portal login credentials",
        descriptionHi: "आधार से लिंक पैन कार्ड और आयकर पोर्टल लॉगिन विवरण",
        isMandatory: true,
      },
      {
        id: "itr-doc-2",
        type: "document",
        description: "Validated Bank Account details (with IFSC) for receiving refunds",
        descriptionHi: "रिफंड प्राप्त करने के लिए सत्यापित बैंक खाता विवरण (IFSC सहित)",
        isMandatory: true,
      },
      {
        id: "itr-doc-3",
        type: "document",
        description: "Form 16 from employer(s), bank interest statements, and AIS/Form 26AS review",
        descriptionHi: "नियोक्ता से फॉर्म 16, बैंक ब्याज विवरण और AIS/फॉर्म 26AS की जानकारी",
        isMandatory: false,
        conditionNote: "Form 16 applies if you earn salaried income; AIS and Form 26AS are available inside the portal.",
        conditionNoteHi: "वेतनभोगी करदाताओं के लिए फॉर्म 16 लागू होता है; AIS व फॉर्म 26AS पोर्टल पर उपलब्ध हैं।",
      },
      {
        id: "itr-doc-4",
        type: "document",
        description: "Investment, insurance, or rent proofs (80C, 80D, HRA)",
        descriptionHi: "निवेश, बीमा या किराये के प्रमाण (80C, 80D, HRA)",
        isMandatory: false,
        conditionNote: "Only needed if claiming deductions under the Old Tax Regime.",
        conditionNoteHi: "केवल पुरानी कर व्यवस्था (Old Tax Regime) में छूट का दावा करने पर आवश्यक।",
      },
      {
        id: "itr-elig-1",
        type: "eligibility_rule",
        description: "My PAN is linked with Aadhaar and my bank account is pre-validated for any tax refund.",
        descriptionHi: "मेरा पैन आधार से लिंक है और रिफंड के लिए मेरा बैंक खाता प्री-वैलिडेटेड है।",
        isMandatory: true,
      },
    ],
    steps: [
      {
        number: 1,
        title: "Check AIS & Form 26AS",
        titleHi: "AIS और फॉर्म 26AS जांचें",
        instructions: "Sign in on incometax.gov.in and verify that your salary, interest, and TDS figures match your records.",
        instructionsHi: "incometax.gov.in पर लॉगिन करें और सुनिश्चित करें कि वेतन, ब्याज और TDS विवरण सही हैं।",
      },
      {
        number: 2,
        title: "Select Assessment Year & ITR Form",
        titleHi: "निर्धारण वर्ष और ITR फॉर्म चुनें",
        instructions: "Go to e-File > Income Tax Returns, choose the Assessment Year, and pick the form matching your income sources (e.g., ITR-1).",
        instructionsHi: "e-File > Income Tax Returns में जाएँ, सही Assessment Year और अपनी आय के अनुसार फॉर्म चुनें।",
      },
      {
        number: 3,
        title: "Confirm tax computation",
        titleHi: "टैक्स गणना की पुष्टि करें",
        instructions: "Verify income, deductions (if applicable), and pay any self-assessment tax due or verify your refund calculation.",
        instructionsHi: "आय और छूट की जांच करें, देय कर होने पर भुगतान करें या रिफंड राशि की पुष्टि करें।",
      },
      {
        number: 4,
        title: "Submit & e-Verify within 30 days",
        titleHi: "सबमिट करें और 30 दिन में e-Verify करें",
        instructions: "Complete e-Verification using Aadhaar OTP, NetBanking, or EVC—unverified returns are treated as invalid.",
        instructionsHi: "आधार OTP या नेटबैंकिंग से e-Verify पूरा करें; बिना सत्यापन रिटर्न मान्य नहीं होता।",
      },
    ],
    hasMockEligibility: true,
    hasMockForm: true,
    hasMockTracking: true,
    mockTrackingPrefix: "ITR",
  },
  {
    id: "epf-balance-status",
    categoryId: "money-tax",
    deptId: "epfo-portal",
    title: "Check EPF Balance & Claim Status",
    titleHi: "EPF / पीएफ बैलेंस और क्लेम स्थिति जांचें",
    shortTitle: "EPF / PF Balance",
    shortTitleHi: "पीएफ बैलेंस जाँच",
    description:
      "Check your Employees' Provident Fund (EPF) passbook balance, monthly contributions, and withdrawal claim status using your UAN.",
    descriptionHi:
      "अपने UAN के माध्यम से कर्मचारी भविष्य निधि (EPF/PF) पासबुक बैलेंस, मासिक जमा राशि और निकासी क्लेम की स्थिति जांचें।",
    applicability:
      "Salaried employees and EPFO members with an activated 12-digit Universal Account Number (UAN).",
    applicabilityHi:
      "वेतनभोगी कर्मचारी और EPFO सदस्य जिनका 12 अंकों का UAN सक्रिय है।",
    averageProcessingTime: "Instant passbook view | Claims vary (typically 7–20 days)",
    averageProcessingTimeHi: "पासबुक तुरंत देखें | क्लेम निपटान में आमतौर पर 7–20 दिन",
    timelineCertainty: "confirm_on_portal",
    estimatedFees: "Free of cost",
    estimatedFeesHi: "निःशुल्क",
    feeCertainty: "verified",
    officialDeepLink: "https://passbook.epfindia.gov.in/MemberPassBook/Login",
    officialPortalNextSteps:
      "Sign in with your UAN, password, and captcha to view your Member ID passbooks or claim status (also available via UMANG or missed call 9966044425).",
    officialPortalNextStepsHi:
      "अपने UAN, पासवर्ड और कैप्चा से लॉगिन कर पासबुक या क्लेम स्थिति देखें (UMANG ऐप या 9966044425 पर मिस्ड कॉल से भी उपलब्ध)।",
    isStateSpecific: false,
    stateGuidanceEn:
      "Central EPFO service across India. Your Aadhaar, PAN, and bank KYC should be seeded and approved under your UAN for claims.",
    stateGuidanceHi:
      "पूरे भारत में केंद्रीय EPFO सेवा। क्लेम करने के लिए आपके UAN में आधार, पैन और बैंक KYC सत्यापित होना आवश्यक है।",
    verification: {
      status: "verified",
      lastVerified: "2026-12-07",
      sourceName: "EPFO Member Passbook Portal",
      sourceUrl: "https://passbook.epfindia.gov.in/MemberPassBook/Login",
      notesEn: "Official Passbook login, Unified Portal, UMANG, missed call (9966044425), and SMS (7738299899) channels verified.",
      notesHi: "आधिकारिक पासबुक लॉगिन, UMANG, मिस्ड कॉल (9966044425) और SMS (7738299899) विकल्प सत्यापित हैं।",
    },
    tags: ["epf", "pf", "provident fund", "uan", "passbook", "balance", "claim", "withdrawal", "epfo"],
    aliases: [
      "pf balance",
      "check pf balance",
      "how do i check my pf balance",
      "epf balance",
      "pf passbook",
      "uan balance",
      "pf nikalna hai",
      "pf claim status",
    ],
    devanagariTerms: [
      "पीएफ",
      "पीएफ बैलेंस",
      "ईपीएफ",
      "भविष्य निधि",
      "पासबुक",
      "यूएएन",
      "पीएफ क्लेम",
    ],
    requirements: [
      {
        id: "epf-doc-1",
        type: "document",
        description: "Activated 12-digit Universal Account Number (UAN) and EPFO password",
        descriptionHi: "सक्रिय 12 अंकों का UAN नंबर और EPFO पासवर्ड",
        isMandatory: true,
      },
      {
        id: "epf-doc-2",
        type: "document",
        description: "UAN-linked active mobile number (for OTP and UMANG/SMS checks)",
        descriptionHi: "UAN से जुड़ा सक्रिय मोबाइल नंबर (OTP और UMANG/SMS जाँच के लिए)",
        isMandatory: true,
      },
      {
        id: "epf-elig-1",
        type: "eligibility_rule",
        description: "My UAN is activated on unifiedportal-mem.epfindia.gov.in (and KYC is seeded if filing a claim).",
        descriptionHi: "मेरा UAN सदस्य पोर्टल पर सक्रिय है (और क्लेम के लिए KYC जुड़ा हुआ है)।",
        isMandatory: true,
      },
    ],
    steps: [
      {
        number: 1,
        title: "Open EPFO Passbook Portal",
        titleHi: "EPFO पासबुक पोर्टल खोलें",
        instructions: "Visit passbook.epfindia.gov.in and sign in with your UAN, password, and captcha.",
        instructionsHi: "passbook.epfindia.gov.in पर अपने UAN, पासवर्ड और कैप्चा के साथ लॉगिन करें।",
      },
      {
        number: 2,
        title: "Choose Member ID",
        titleHi: "सदस्य आईडी (Member ID) चुनें",
        instructions: "Select the employer Member ID if you have worked with multiple organisations.",
        instructionsHi: "यदि आपने एक से अधिक संस्थानों में काम किया है, तो संबंधित Member ID चुनें।",
      },
      {
        number: 3,
        title: "View balance, PDF passbook or claims",
        titleHi: "बैलेंस, पासबुक PDF या क्लेम देखें",
        instructions: "Inspect employee/employer contributions and interest, download the passbook PDF, or open the Claims tab.",
        instructionsHi: "मासिक जमा राशि व ब्याज देखें, पासबुक PDF डाउनलोड करें या Claims टैब में स्थिति जांचें।",
      },
    ],
    hasMockForm: true,
    hasMockTracking: true,
    mockTrackingPrefix: "EPF",
  },
  {
    id: "pmay-housing",
    categoryId: "home-benefits",
    deptId: "mohua-pmay",
    title: "Pradhan Mantri Awas Yojana (PMAY) Housing",
    titleHi: "प्रधानमंत्री आवास योजना (PMAY) आवास सहायता",
    shortTitle: "PMAY Housing Scheme",
    shortTitleHi: "पीएम आवास योजना",
    description:
      "Check housing assistance eligibility, view scheme verticals (including PMAY-U 2.0), and track urban housing applications.",
    descriptionHi:
      "शहरी और किफायती आवास सहायता (PMAY / PMAY-U 2.0) के लिए पात्रता समझें और आधिकारिक पोर्टल पर आवेदन या स्थिति की जाँच करें।",
    applicability:
      "Economically Weaker Section (EWS), Low Income Group (LIG), and Middle Income Group (MIG) families who do not own a pucca house anywhere in India.",
    applicabilityHi:
      "EWS, LIG और MIG परिवार जिनके नाम भारत में कहीं भी पक्का मकान नहीं है।",
    averageProcessingTime: "Depends on municipal/state verification & sanction cycles",
    averageProcessingTimeHi: "नगर निकाय/राज्य सत्यापन और स्वीकृति चक्र पर निर्भर",
    timelineCertainty: "state_dependent",
    estimatedFees: "Free on official PMAY portals (subsidy/assistance depends on scheme vertical)",
    estimatedFeesHi: "आधिकारिक पोर्टल पर आवेदन निःशुल्क (सहायता राशि योजना घटक पर निर्भर)",
    feeCertainty: "verified",
    officialDeepLink: "https://pmaymis.gov.in",
    officialPortalNextSteps:
      "Review current PMAY-U 2.0 guidelines, check eligibility, apply via Citizen Assessment or state/ULB window, and track using your Assessment ID.",
    officialPortalNextStepsHi:
      "वर्तमान PMAY-U 2.0 दिशानिर्देश पढ़ें, पात्रता जांचें और अपने शहर/राज्य विंडो के माध्यम से आवेदन या ट्रैकिंग करें।",
    isStateSpecific: true,
    stateGuidanceEn:
      "Implementation, beneficiary lists, and local verification are managed through State Nodal Agencies and Urban Local Bodies (Municipalities). Rural housing is handled separately under PMAY-Gramin.",
    stateGuidanceHi:
      "इसका क्रियान्वयन और सत्यापन राज्य नोडल एजेंसियों व नगर पालिका/नगर निगम द्वारा किया जाता है। ग्रामीण आवास PMAY-ग्रामीण के अंतर्गत आता है।",
    verification: {
      status: "confirm_on_portal",
      lastVerified: "2026-12-07",
      sourceName: "Ministry of Housing and Urban Affairs (PMAY-U)",
      sourceUrl: "https://pmaymis.gov.in",
      notesEn: "Official MIS portal (pmaymis.gov.in) and PMAY-U 2.0 site (pmay-urban.gov.in) verified. Confirm exact income/scheme rules for your city and vertical on the portal.",
      notesHi: "आधिकारिक MIS पोर्टल (pmaymis.gov.in) और PMAY-U 2.0 वेबसाइट सत्यापित हैं। अपने शहर के अनुसार सटीक पात्रता नियम पोर्टल पर जांचें।",
    },
    tags: ["pmay", "awas", "housing", "home loan", "subsidy", "ghar", "makan", "mohua"],
    aliases: [
      "pmay housing",
      "awas yojana",
      "home subsidy",
      "housing scheme",
      "pm awas",
      "ghar yojana",
      "makan subsidy",
    ],
    devanagariTerms: [
      "आवास योजना",
      "प्रधानमंत्री आवास",
      "पीएमएवाई",
      "घर",
      "मकान",
      "आवास सब्सिडी",
    ],
    requirements: [
      {
        id: "pmay-doc-1",
        type: "document",
        description: "Aadhaar details of the applicant and family members",
        descriptionHi: "आवेदक और परिवार के सदस्यों का आधार विवरण",
        isMandatory: true,
      },
      {
        id: "pmay-doc-2",
        type: "document",
        description: "Proof of annual household income (Income Certificate / self-declaration as required by ULB)",
        descriptionHi: "वार्षिक पारिवारिक आय का प्रमाण (आय प्रमाणपत्र / निर्धारित घोषणा)",
        isMandatory: true,
      },
      {
        id: "pmay-doc-3",
        type: "document",
        description: "Active bank account details (linked with Aadhaar for Direct Benefit Transfer)",
        descriptionHi: "आधार से जुड़ा सक्रिय बैंक खाता विवरण (DBT के लिए)",
        isMandatory: true,
      },
      {
        id: "pmay-doc-4",
        type: "document",
        description: "Land ownership or rent/residence documents (varies by PMAY-U vertical)",
        descriptionHi: "भूमि स्वामित्व या निवास/किराया दस्तावेज़ (योजना घटक के अनुसार)",
        isMandatory: false,
        conditionNote: "Required for Beneficiary-Led Construction (BLC) or specific urban verticals.",
        conditionNoteHi: "लाभार्थी आधारित निर्माण (BLC) या विशिष्ट शहरी घटक के लिए आवश्यक।",
      },
      {
        id: "pmay-elig-1",
        type: "eligibility_rule",
        description: "Neither I nor my immediate family owns a pucca house anywhere in India.",
        descriptionHi: "मेरे या मेरे परिवार के किसी सदस्य के नाम भारत में कहीं भी पक्का मकान नहीं है।",
        isMandatory: true,
      },
      {
        id: "pmay-elig-2",
        type: "eligibility_rule",
        description: "My household income falls within the EWS, LIG, or MIG bracket notified under current PMAY-U guidelines.",
        descriptionHi: "मेरी पारिवारिक आय वर्तमान PMAY-U दिशानिर्देशों के तहत निर्धारित EWS/LIG/MIG सीमा में आती है।",
        isMandatory: true,
      },
    ],
    steps: [
      {
        number: 1,
        title: "Verify scheme vertical & city status",
        titleHi: "योजना घटक और शहर की स्थिति जांचें",
        instructions: "Open pmaymis.gov.in or pmay-urban.gov.in to confirm which PMAY-U vertical is active for your city.",
        instructionsHi: "pmaymis.gov.in या pmay-urban.gov.in पर जांचें कि आपके शहर में कौन सा PMAY-U घटक सक्रिय है।",
      },
      {
        number: 2,
        title: "Complete assessment & details",
        titleHi: "पात्रता और पारिवारिक विवरण भरें",
        instructions: "Enter Aadhaar, family members, current housing status, income, and Aadhaar-linked bank details.",
        instructionsHi: "आधार, परिवार के सदस्य, आय और बैंक खाते की जानकारी भरें।",
      },
      {
        number: 3,
        title: "Urban Local Body verification",
        titleHi: "नगर निकाय द्वारा सत्यापन",
        instructions: "Municipal/state authorities verify housing ownership and documents before sanctioning assistance.",
        instructionsHi: "सहायता स्वीकृत होने से पहले नगर निकाय/राज्य अधिकारी दस्तावेज़ों और स्थिति की जांच करते हैं।",
      },
    ],
    hasMockEligibility: true,
    hasMockForm: true,
    hasMockTracking: true,
    mockTrackingPrefix: "PMA",
  },
  {
    id: "voter-registration",
    categoryId: "my-vote",
    deptId: "eci-voter",
    title: "New Voter Registration (Form 6)",
    titleHi: "नया मतदाता पंजीकरण (फॉर्म 6 / Voter ID)",
    shortTitle: "Voter Registration",
    shortTitleHi: "मतदाता पंजीकरण",
    description:
      "Register as a first-time voter in the electoral roll using Form 6 on the Election Commission of India's Voters' Service Portal.",
    descriptionHi:
      "भारत निर्वाचन आयोग के मतदाता सेवा पोर्टल पर फॉर्म 6 भरकर मतदाता सूची में अपना नाम जोड़ें और वोटर आईडी (EPIC) प्राप्त करें।",
    applicability:
      "Indian citizens aged 18 years or above (or turning 18 on qualifying dates) who are ordinarily resident in their constituency.",
    applicabilityHi:
      "18 वर्ष या उससे अधिक आयु के भारतीय नागरिक जो अपने निर्वाचन क्षेत्र के सामान्य निवासी हैं।",
    averageProcessingTime: "Typically 30–45 days (subject to BLO field verification & roll revision schedule)",
    averageProcessingTimeHi: "आमतौर पर 30–45 दिन (BLO सत्यापन और मतदाता सूची कार्यक्रम पर निर्भर)",
    timelineCertainty: "confirm_on_portal",
    estimatedFees: "Free of cost",
    estimatedFeesHi: "निःशुल्क",
    feeCertainty: "verified",
    officialDeepLink: "https://voters.eci.gov.in",
    officialPortalNextSteps:
      "Sign up on voters.eci.gov.in, select 'Fill Form 6', upload your photo, age proof, and address proof, and save your Reference ID.",
    officialPortalNextStepsHi:
      "voters.eci.gov.in पर साइन अप करें, 'Fill Form 6' चुनें, फोटो व आयु/पता प्रमाण अपलोड करें और रेफरेंस नंबर सहेजें।",
    isStateSpecific: false,
    stateGuidanceEn:
      "Managed centrally on voters.eci.gov.in; you will select your State, District, and Assembly Constituency inside Form 6.",
    stateGuidanceHi:
      "यह सेवा voters.eci.gov.in पर केंद्रीकृत है; फॉर्म 6 में आपको अपना राज्य, जिला और विधानसभा क्षेत्र चुनना होगा।",
    verification: {
      status: "verified",
      lastVerified: "2026-12-07",
      sourceName: "Election Commission of India (Voters' Service Portal)",
      sourceUrl: "https://voters.eci.gov.in",
      notesEn: "Form 6 online process and free-of-cost service verified against ECI portal.",
      notesHi: "फॉर्म 6 की ऑनलाइन प्रक्रिया और निःशुल्क सेवा ECI पोर्टल पर सत्यापित है।",
    },
    tags: ["voter", "voter id", "epic", "form 6", "election", "eci", "vote", "nvsp"],
    aliases: [
      "voter id",
      "new voter registration",
      "apply voter id",
      "form 6",
      "epic card",
      "voter list",
      "voter card banana hai",
    ],
    devanagariTerms: [
      "वोटर आईडी",
      "मतदाता",
      "वोट",
      "मतदाता सूची",
      "फॉर्म 6",
      "चुनाव",
    ],
    requirements: [
      {
        id: "eci-doc-1",
        type: "document",
        description: "Recent colour passport-size photograph",
        descriptionHi: "हाल का रंगीन पासपोर्ट साइज फोटो",
        isMandatory: true,
      },
      {
        id: "eci-doc-2",
        type: "document",
        description: "Proof of Date of Birth / Age (Birth Certificate, Aadhaar, PAN, Passport, or Class 10/8/5 certificate)",
        descriptionHi: "जन्मतिथि / आयु प्रमाण (जन्म प्रमाणपत्र, आधार, पैन, पासपोर्ट या स्कूल प्रमाणपत्र)",
        isMandatory: true,
      },
      {
        id: "eci-doc-3",
        type: "document",
        description: "Proof of Ordinary Residence (Aadhaar, utility bill, bank passbook, passport, or registered rent deed)",
        descriptionHi: "निवास का प्रमाण (आधार, बिजली/पानी बिल, बैंक पासबुक, पासपोर्ट या किरायानामा)",
        isMandatory: true,
      },
      {
        id: "eci-elig-1",
        type: "eligibility_rule",
        description: "I am a citizen of India and 18+ years old as of the relevant qualifying date.",
        descriptionHi: "मैं भारत का नागरिक हूँ और निर्धारित अर्हक तिथि तक मेरी आयु 18 वर्ष या अधिक है।",
        isMandatory: true,
      },
    ],
    steps: [
      {
        number: 1,
        title: "Register on Voters' Service Portal",
        titleHi: "मतदाता सेवा पोर्टल पर रजिस्टर करें",
        instructions: "Create an account on voters.eci.gov.in using your mobile number and email.",
        instructionsHi: "अपने मोबाइल नंबर से voters.eci.gov.in पर अकाउंट बनाएँ।",
      },
      {
        number: 2,
        title: "Complete Form 6",
        titleHi: "फॉर्म 6 भरें",
        instructions: "Enter your state, constituency, personal details, family/relative details, and upload photo + documents.",
        instructionsHi: "अपना राज्य, विधानसभा क्षेत्र, व्यक्तिगत विवरण भरें तथा फोटो व दस्तावेज़ अपलोड करें।",
      },
      {
        number: 3,
        title: "BLO field verification",
        titleHi: "BLO द्वारा सत्यापन",
        instructions: "Track your Reference ID while the Booth Level Officer (BLO) verifies your address and details.",
        instructionsHi: "बूथ लेवल ऑफिसर (BLO) द्वारा पते के सत्यापन तक अपने रेफरेंस नंबर से स्थिति ट्रैक करें।",
      },
      {
        number: 4,
        title: "Download e-EPIC or receive card",
        titleHi: "e-EPIC डाउनलोड करें या कार्ड प्राप्त करें",
        instructions: "Once enrolled, download your digital e-EPIC from the portal or wait for physical delivery via post.",
        instructionsHi: "नाम जुड़ने के बाद पोर्टल से e-EPIC डाउनलोड करें या डाक से कार्ड प्राप्त करें।",
      },
    ],
    hasMockForm: true,
    hasMockTracking: true,
    mockTrackingPrefix: "ECI",
  },
  {
    id: "rti-submit",
    categoryId: "my-vote",
    deptId: "dopt-rti",
    title: "File Right to Information (RTI) Request",
    titleHi: "सूचना का अधिकार (RTI) आवेदन दर्ज करें",
    shortTitle: "File RTI Request",
    shortTitleHi: "RTI आवेदन",
    description:
      "Request official public records or information from Central Government ministries and public authorities under the RTI Act, 2005.",
    descriptionHi:
      "सूचना का अधिकार अधिनियम, 2005 के तहत केंद्र सरकार के मंत्रालयों और सार्वजनिक प्राधिकरणों से आधिकारिक जानकारी या रिकॉर्ड मांगें।",
    applicability:
      "Citizens of India seeking public information from Central Government ministries/departments (State RTI portals are separate).",
    applicabilityHi:
      "भारत के नागरिक जो केंद्र सरकार के विभागों से सार्वजनिक सूचना प्राप्त करना चाहते हैं (राज्य विभागों के लिए संबंधित राज्य RTI पोर्टल लागू होता है)।",
    averageProcessingTime: "30 days statutory response period (48 hours if life or liberty is involved)",
    averageProcessingTimeHi: "30 दिन की वैधानिक समयसीमा (जीवन या स्वतंत्रता से जुड़े मामलों में 48 घंटे)",
    timelineCertainty: "verified",
    estimatedFees: "₹10 application fee for Central authorities (BPL cardholders exempt; extra copy charges may apply)",
    estimatedFeesHi: "केंद्रीय प्राधिकरणों के लिए ₹10 आवेदन शुल्क (BPL कार्डधारकों के लिए निःशुल्क; अतिरिक्त प्रतियों का शुल्क अलग)",
    feeCertainty: "verified",
    officialDeepLink: "https://rtionline.gov.in",
    officialPortalNextSteps:
      "Click 'Submit Request', accept guidelines, select the Ministry/Public Authority, write clear numbered questions, and pay ₹10 (or upload BPL proof).",
    officialPortalNextStepsHi:
      "'Submit Request' चुनें, मंत्रालय/प्राधिकरण चुनें, स्पष्ट प्रश्न लिखें और ₹10 शुल्क भरें (या BPL प्रमाण अपलोड करें)।",
    isStateSpecific: true,
    stateGuidanceEn:
      "rtionline.gov.in covers Central Government authorities only. For State Government departments, check your state's dedicated RTI portal or offline application rules.",
    stateGuidanceHi:
      "rtionline.gov.in केवल केंद्र सरकार के विभागों के लिए है। राज्य सरकार के विभागों के लिए अपने राज्य का RTI पोर्टल या ऑफलाइन प्रक्रिया उपयोग करें।",
    verification: {
      status: "verified",
      lastVerified: "2026-12-07",
      sourceName: "RTI Online (DoPT, Govt. of India)",
      sourceUrl: "https://rtionline.gov.in",
      notesEn: "₹10 Central RTI fee, BPL exemption, and 30-day statutory timeline verified.",
      notesHi: "₹10 केंद्रीय RTI शुल्क, BPL छूट और 30 दिन की वैधानिक समयसीमा सत्यापित है।",
    },
    tags: ["rti", "right to information", "public record", "suchna", "pio", "dopt", "transparency"],
    aliases: [
      "file rti",
      "rti online",
      "right to information",
      "rti application",
      "rti kaise lagaye",
      "ask government info",
    ],
    devanagariTerms: [
      "आरटीआई",
      "सूचना का अधिकार",
      "सरकारी जानकारी",
      "आवेदन",
    ],
    requirements: [
      {
        id: "rti-doc-1",
        type: "document",
        description: "Exact name of the Ministry / Department / Public Authority holding the information",
        descriptionHi: "संबंधित मंत्रालय, विभाग या सार्वजनिक प्राधिकरण का सही नाम",
        isMandatory: true,
      },
      {
        id: "rti-doc-2",
        type: "document",
        description: "Clear, concise text of specific questions (up to 3,000 characters on the online form)",
        descriptionHi: "स्पष्ट और संक्षिप्त प्रश्नों का विवरण (ऑनलाइन फॉर्म में अधिकतम 3,000 अक्षर)",
        isMandatory: true,
      },
      {
        id: "rti-doc-3",
        type: "document",
        description: "Valid Below Poverty Line (BPL) card / certificate",
        descriptionHi: "वैध BPL (गरीबी रेखा से नीचे) कार्ड या प्रमाणपत्र",
        isMandatory: false,
        conditionNote: "Required only if claiming exemption from the ₹10 application fee.",
        conditionNoteHi: "केवल ₹10 शुल्क में छूट का दावा करने पर आवश्यक।",
      },
      {
        id: "rti-elig-1",
        type: "eligibility_rule",
        description: "I am a citizen of India and my query seeks specific records rather than general legal advice.",
        descriptionHi: "मैं भारत का नागरिक हूँ और मेरा प्रश्न किसी कानूनी सलाह के बजाय विशिष्ट रिकॉर्ड/सूचना से संबंधित है।",
        isMandatory: true,
      },
    ],
    steps: [
      {
        number: 1,
        title: "Confirm Central vs State authority",
        titleHi: "केंद्रीय बनाम राज्य प्राधिकरण जांचें",
        instructions: "Ensure the office you are asking falls under the Central Government (use state portals for state bodies).",
        instructionsHi: "सुनिश्चित करें कि संबंधित विभाग केंद्र सरकार के अंतर्गत आता है (राज्य विभागों के लिए राज्य पोर्टल देखें)।",
      },
      {
        number: 2,
        title: "Write clear numbered questions",
        titleHi: "स्पष्ट क्रमांकित प्रश्न लिखें",
        instructions: "Keep questions specific, factual, and polite; avoid vague essays or multiple unrelated departments in one RTI.",
        instructionsHi: "अपने प्रश्न संक्षिप्त, तथ्यात्मक और बिंदुवार लिखें।",
      },
      {
        number: 3,
        title: "Pay ₹10 fee & note Registration No.",
        titleHi: "₹10 शुल्क भरें और पंजीकरण संख्या सहेजें",
        instructions: "Pay ₹10 online (or upload BPL proof) and save your Registration Number to track the PIO's reply.",
        instructionsHi: "ऑनलाइन ₹10 शुल्क भरें (या BPL प्रमाण लगाएँ) और जवाब ट्रैक करने के लिए पंजीकरण संख्या सहेजें।",
      },
    ],
    hasMockForm: true,
    hasMockPayment: true,
    hasMockTracking: true,
    mockTrackingPrefix: "RTI",
  },
  {
    id: "cybercrime-report",
    categoryId: "report-fraud",
    deptId: "mha-cyber",
    title: "Report Cyber Crime & Online Fraud",
    titleHi: "साइबर अपराध और ऑनलाइन धोखाधड़ी की रिपोर्ट करें",
    shortTitle: "Report Cyber Crime",
    shortTitleHi: "साइबर अपराध शिकायत",
    description:
      "Report financial fraud, UPI/bank scams, phishing links, identity theft, or online harassment on the National Cyber Crime Reporting Portal.",
    descriptionHi:
      "राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल पर वित्तीय धोखाधड़ी, UPI/बैंक ठगी, फ़िशिंग लिंक, पहचान चोरी या ऑनलाइन उत्पीड़न की शिकायत दर्ज करें।",
    applicability:
      "Any citizen or victim reporting cybercrime or online financial fraud in India. For active financial fraud, call National Helpline 1930 immediately.",
    applicabilityHi:
      "भारत में किसी भी साइबर अपराध या ऑनलाइन वित्तीय ठगी की रिपोर्ट करने वाले नागरिक। तुरंत वित्तीय ठगी की स्थिति में राष्ट्रीय हेल्पलाइन 1930 पर कॉल करें।",
    averageProcessingTime: "Immediate complaint acknowledgement; police action depends on case & state cyber cell",
    averageProcessingTimeHi: "तुरंत शिकायत पावती; पुलिस कार्रवाई राज्य साइबर सेल पर निर्भर",
    timelineCertainty: "state_dependent",
    estimatedFees: "Free of cost (official portal and 1930 helpline never charge fees)",
    estimatedFeesHi: "पूर्णतः निःशुल्क (आधिकारिक पोर्टल और 1930 हेल्पलाइन कोई शुल्क नहीं लेती)",
    feeCertainty: "verified",
    officialDeepLink: "https://cybercrime.gov.in",
    officialPortalNextSteps:
      "For financial fraud that just happened, call 1930 first. On cybercrime.gov.in, choose 'Report Cyber Crime' and submit transaction IDs and screenshots.",
    officialPortalNextStepsHi:
      "वित्तीय ठगी होने पर सबसे पहले 1930 पर कॉल करें। पोर्टल पर 'Report Cyber Crime' चुनें और ट्रांजैक्शन आईडी व स्क्रीनशॉट दर्ज करें।",
    isStateSpecific: true,
    stateGuidanceEn:
      "Complaints submitted on cybercrime.gov.in are routed to the concerned State/UT Police cyber cell based on your selected state and district.",
    stateGuidanceHi:
      "cybercrime.gov.in पर दर्ज शिकायत आपके चुने हुए राज्य और जिले की संबंधित पुलिस साइबर सेल को भेजी जाती है।",
    verification: {
      status: "verified",
      lastVerified: "2026-12-07",
      sourceName: "National Cyber Crime Reporting Portal (MHA)",
      sourceUrl: "https://cybercrime.gov.in",
      notesEn: "Official portal URL, zero-fee policy, and National Helpline 1930 verified.",
      notesHi: "आधिकारिक पोर्टल URL, निःशुल्क सेवा और राष्ट्रीय हेल्पलाइन 1930 सत्यापित हैं।",
    },
    tags: ["cyber crime", "fraud", "scam", "upi fraud", "phishing", "1930", "hacked", "online complaint", "police"],
    aliases: [
      "cyber crime",
      "report fraud",
      "online scam",
      "upi fraud",
      "money stolen online",
      "cyber complaint",
      "online thagi",
      "dhokha",
      "1930 helpline",
    ],
    devanagariTerms: [
      "साइबर क्राइम",
      "धोखाधड़ी",
      "ठगी",
      "ऑनलाइन फ्रॉड",
      "शिकायत",
      "हैकिंग",
      "पैसे कट गए",
    ],
    requirements: [
      {
        id: "cyb-doc-1",
        type: "document",
        description: "Incident date, time, and description of what happened",
        descriptionHi: "घटना की तारीख, समय और संक्षिप्त विवरण",
        isMandatory: true,
      },
      {
        id: "cyb-doc-2",
        type: "document",
        description: "Screenshots of fraudulent messages, websites, phone numbers, or social profiles",
        descriptionHi: "संदिग्ध संदेश, वेबसाइट लिंक, फोन नंबर या प्रोफ़ाइल के स्क्रीनशॉट",
        isMandatory: true,
      },
      {
        id: "cyb-doc-3",
        type: "document",
        description: "Bank statement, UTR/transaction ID, and account/UPI details involved",
        descriptionHi: "बैंक स्टेटमेंट, UTR/ट्रांजैक्शन आईडी और संबंधित UPI/खाता विवरण",
        isMandatory: false,
        conditionNote: "Essential if the incident involves money loss or unauthorized bank/UPI transactions.",
        conditionNoteHi: "यदि पैसों की ठगी या अनधिकृत बैंक/UPI लेनदेन हुआ है तो यह अत्यंत आवश्यक है।",
      },
      {
        id: "cyb-doc-4",
        type: "document",
        description: "Government Identity Proof (required for non-anonymous complaints)",
        descriptionHi: "सरकारी पहचान प्रमाण (सामान्य शिकायत दर्ज करने के लिए)",
        isMandatory: false,
        conditionNote: "Women/child-related complaints can be filed anonymously without identity upload.",
        conditionNoteHi: "महिलाओं/बच्चों से जुड़े कुछ अपराधों की शिकायत गुमनाम रूप से भी की जा सकती है।",
      },
    ],
    steps: [
      {
        number: 1,
        title: "Call 1930 immediately for money loss",
        titleHi: "पैसे कटने पर तुरंत 1930 पर कॉल करें",
        instructions: "If money was deducted recently, call 1930 right away so banks can attempt to freeze the fraudulent transfer.",
        instructionsHi: "यदि हाल ही में पैसे कटे हैं, तो तुरंत 1930 पर कॉल करें ताकि बैंक लेनदेन रोकने का प्रयास कर सकें।",
      },
      {
        number: 2,
        title: "Log complaint on cybercrime.gov.in",
        titleHi: "cybercrime.gov.in पर शिकायत दर्ज करें",
        instructions: "Select your State/UT, sign in with OTP (or anonymous option where applicable), and upload transaction/screenshot evidence.",
        instructionsHi: "अपना राज्य चुनें, OTP से लॉगिन करें और ट्रांजैक्शन व स्क्रीनशॉट प्रमाण अपलोड करें।",
      },
      {
        number: 3,
        title: "Save Acknowledgement Number",
        titleHi: "शिकायत पावती संख्या सुरक्षित रखें",
        instructions: "Download the complaint PDF and keep the acknowledgement number for follow-up with your local cyber police station.",
        instructionsHi: "शिकायत की PDF कॉपी डाउनलोड करें और स्थानीय साइबर पुलिस से संपर्क के लिए पावती संख्या संभाल कर रखें।",
      },
    ],
    hasMockForm: true,
    hasMockTracking: true,
    mockTrackingPrefix: "CYB",
  },
];
