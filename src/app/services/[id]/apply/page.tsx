"use client";

import React, { use, useState, useEffect, useRef } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAccessibility } from "@/context/AccessibilityContext";
import { services, departments } from "@/data/servicesRegistry";
import {
  SAMPLE_CITIZENS,
  SampleCitizenProfile,
  saveDemoRun,
  purgeLegacyPersonalStorage,
} from "@/utils/prototypeDemo";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  RefreshCw,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";

export default function PrototypeApplyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { language } = useAccessibility();
  const isHi = language === "hi";

  const service = services.find((s) => s.id === id);

  const [selectedCitizen, setSelectedCitizen] = useState<SampleCitizenProfile | null>(null);
  const [step, setStep] = useState<"intro" | "preview" | "done">("intro");
  const [selectedSampleScenario, setSelectedSampleScenario] = useState("standard");
  const [isSimulatingPayment, setIsSimulatingPayment] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [demoRef, setDemoRef] = useState("");
  const [paymentSimulated, setPaymentSimulated] = useState(false);

  const paymentDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    purgeLegacyPersonalStorage();
  }, []);

  useEffect(() => {
    const dialog = paymentDialogRef.current;
    if (!dialog) return;
    if (showPaymentDialog && !dialog.open) {
      dialog.showModal();
    } else if (!showPaymentDialog && dialog.open) {
      dialog.close();
    }
  }, [showPaymentDialog]);

  if (!service) {
    return (
      <>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-4 py-16 text-center flex-1">
          <h1 className="text-2xl font-bold text-ink mb-3">
            {isHi ? "सेवा नहीं मिली" : "Service not found"}
          </h1>
          <Link
            href="/prototype"
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-royal text-white text-sm font-bold inline-flex items-center gap-2"
          >
            <span>{isHi ? "प्रोटोटाइप सैंडबॉक्स पर जाएँ" : "Back to Prototype Sandbox"}</span>
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const department = departments.find((d) => d.id === service.deptId);

  const applySampleCitizen = (citizen: SampleCitizenProfile) => {
    setSelectedCitizen(citizen);
    setStep("preview");
  };

  const completeSimulation = (didSimulatePayment: boolean) => {
    const prefix = service.mockTrackingPrefix || "SRV";
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const ref = `DEMO-${prefix}-${randomNum}`;
    const citizen = selectedCitizen || SAMPLE_CITIZENS[0];

    saveDemoRun({
      ref,
      serviceId: service.id,
      serviceTitle: service.title,
      sampleProfileId: citizen.id,
      sampleProfileLabel: citizen.displayName,
      simulatedStage: "Demo Submitted",
      createdAt: new Date().toLocaleDateString("en-IN"),
      paymentSimulated: didSimulatePayment,
      note: "Fictional walkthrough output created in Prototype Sandbox.",
    });

    setDemoRef(ref);
    setPaymentSimulated(didSimulatePayment);
    setStep("done");
  };

  const handleContinueAction = () => {
    if (service.hasMockPayment) {
      setShowPaymentDialog(true);
    } else {
      completeSimulation(false);
    }
  };

  const handleSimulatePayment = () => {
    setIsSimulatingPayment(true);
    setTimeout(() => {
      setIsSimulatingPayment(false);
      setShowPaymentDialog(false);
      completeSimulation(true);
    }, 600);
  };

  return (
    <>
      <Navbar />

      <main id="main-content" tabIndex={-1} className="max-w-3xl mx-auto px-4 py-8 flex-1 w-full text-left focus:outline-none space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/services/${service.id}`}
            className="inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-xl text-sm font-semibold text-royal hover:bg-sky/50"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{isHi ? "असली तैयारी गाइड पर जाएँ" : "Back to real preparation guide"}</span>
          </Link>
          <Link
            href="/prototype"
            className="text-xs font-bold text-ink-muted hover:text-ink hover:underline"
          >
            {isHi ? "प्रोटोटाइप सैंडबॉक्स" : "Prototype Sandbox"}
          </Link>
        </div>

        {/* Mandatory Simulation Notice */}
        <div className="rounded-2xl bg-marigold-soft border-2 border-marigold p-5 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold bg-ink text-white px-3 py-1 rounded-full">
            <FlaskConical className="w-3.5 h-3.5 text-marigold" aria-hidden="true" />
            <span>{isHi ? "शैक्षिक सिमुलेशन" : "Simulated Walkthrough"}</span>
          </div>
          <p className="text-sm sm:text-base font-bold text-ink">
            {isHi
              ? "यह एक सिमुलेशन है। किसी भी सरकारी विभाग को कोई आवेदन नहीं भेजा जाएगा।"
              : "This is a simulation. No application will be submitted to any government department."}
          </p>
          <p className="text-xs text-ink-muted leading-relaxed">
            {isHi
              ? "आपकी गोपनीयता की सुरक्षा के लिए यहाँ कोई वास्तविक आधार, पैन, पासवर्ड या वाहन नंबर नहीं लिया जाता। केवल काल्पनिक सैंपल डेटा का उपयोग किया जाता है।"
              : "To protect your privacy, real Aadhaar, PAN, password, and vehicle inputs are disabled. Choose a fictional sample citizen below to explore the flow."}
          </p>
        </div>

        <div className="rounded-2xl bg-surface border border-hairline overflow-hidden">
          <div className="bg-forest text-white p-6">
            <p className="text-xs font-semibold text-marigold uppercase tracking-wider">
              {isHi ? "प्रोटोटाइप वॉकथ्रू" : "Guided Prototype Walkthrough"}
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-white mt-1">
              {isHi ? service.titleHi : service.title}
            </h1>
            <p className="text-xs text-white/80 mt-1">
              {isHi ? department?.nameHi : department?.name}
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Step 1: Choose Sample Citizen (replaces login / personal data forms) */}
            {step === "intro" && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-ink">
                    {isHi ? "चरण 1: एक काल्पनिक सैंपल नागरिक चुनें" : "Step 1: Choose a fictional sample citizen"}
                  </h2>
                  <p className="text-sm text-ink-muted">
                    {isHi
                      ? "देखें कि स्वचालित प्रोफ़ाइल पूर्वावलोकन बिना मैन्युअल टाइपिंग के फॉर्म को कैसे सरल बना सकता है।"
                      : "See how a connected digital locker concept could prefill details without typing everything from scratch."}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SAMPLE_CITIZENS.map((citizen) => (
                    <div
                      key={citizen.id}
                      className="rounded-xl bg-cloud border border-hairline p-4 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <p className="font-bold text-sm text-ink">
                          {isHi ? citizen.displayNameHi : citizen.displayName}
                        </p>
                        <p className="text-xs text-ink-muted">{citizen.sampleAddress}</p>
                        <p className="text-xs font-semibold text-royal">
                          {citizen.sampleRefCode}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => applySampleCitizen(citizen)}
                        className="min-h-[44px] w-full px-4 py-2 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <UserCheck className="w-4 h-4" aria-hidden="true" />
                        <span>{isHi ? "सैंपल नागरिक उपयोग करें" : "Use sample citizen"}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Review Sample Data & Simulated Service State */}
            {step === "preview" && selectedCitizen && (
              <div className="space-y-6">
                <div className="rounded-xl bg-forest-soft border border-forest/25 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-forest">
                      {isHi ? "चयनित काल्पनिक प्रोफ़ाइल" : "Active fictional sample citizen"}
                    </p>
                    <p className="text-sm font-bold text-ink mt-0.5">
                      {isHi ? selectedCitizen.displayNameHi : selectedCitizen.displayName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep("intro")}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg bg-surface border border-hairline text-xs font-semibold text-ink hover:bg-cloud cursor-pointer"
                  >
                    {isHi ? "सैंपल बदलें" : "Switch sample"}
                  </button>
                </div>

                {/* Fictional non-sensitive scenario details */}
                <div className="rounded-xl bg-cloud border border-hairline p-5 space-y-3">
                  <h2 className="text-base font-bold text-ink">
                    {isHi ? "चरण 2: सैंपल फॉर्म पूर्वावलोकन (केवल प्रदर्शन)" : "Step 2: Sample form preview (fictional fields)"}
                  </h2>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-xs text-ink-muted">{isHi ? "सैंपल नाम" : "Sample Name"}</dt>
                      <dd className="font-semibold text-ink">{selectedCitizen.displayName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">{isHi ? "सैंपल आईडी प्लेसहोल्डर" : "Sample ID Placeholder"}</dt>
                      <dd className="font-semibold text-ink">{selectedCitizen.sampleRefCode}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">{isHi ? "सैंपल पता" : "Sample Address"}</dt>
                      <dd className="font-semibold text-ink">{selectedCitizen.sampleAddress}</dd>
                    </div>
                    {service.id === "vehicle-challan-pay" && (
                      <div>
                        <dt className="text-xs text-ink-muted">{isHi ? "सैंपल वाहन प्लेसहोल्डर" : "Sample Vehicle Placeholder"}</dt>
                        <dd className="font-semibold text-ink">{selectedCitizen.sampleVehicleRef}</dd>
                      </div>
                    )}
                    {service.id === "epf-balance-status" && (
                      <div>
                        <dt className="text-xs text-ink-muted">{isHi ? "सैंपल UAN प्लेसहोल्डर" : "Sample UAN Placeholder"}</dt>
                        <dd className="font-semibold text-ink">{selectedCitizen.sampleUanRef}</dd>
                      </div>
                    )}
                  </dl>

                  {service.id === "vehicle-challan-pay" && (
                    <div className="mt-3 rounded-xl bg-surface border border-hairline p-4 space-y-2">
                      <p className="text-xs font-bold text-ink">
                        {isHi ? "सैंपल चालान उदाहरण (काल्पनिक):" : "Sample challan illustration (fictional):"}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                        <span className="text-ink-muted">
                          DEMO-FINE-101 • {isHi ? "उदाहरण ट्रैफिक नियम" : "Illustrative traffic violation"}
                        </span>
                        <span className="font-bold text-ink">₹1,000 (Demo)</span>
                      </div>
                    </div>
                  )}

                  {service.id === "epf-balance-status" && (
                    <div className="mt-3 rounded-xl bg-surface border border-hairline p-4 space-y-1">
                      <p className="text-xs font-bold text-ink">
                        {isHi ? "सैंपल पासबुक उदाहरण (काल्पनिक):" : "Sample passbook illustration (fictional):"}
                      </p>
                      <p className="text-2xl font-bold text-royal">₹42,890.50 (Demo)</p>
                      <p className="text-xs text-ink-muted">
                        {isHi ? "वास्तविक EPFO खाते से जुड़ा नहीं है।" : "Not connected to any real EPFO account."}
                      </p>
                    </div>
                  )}

                  <fieldset className="pt-2 space-y-2">
                    <legend className="text-xs font-bold text-ink">
                      {isHi ? "डेमो विकल्प चुनें:" : "Select sample scenario option:"}
                    </legend>
                    <div className="flex flex-wrap gap-3">
                      <label className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer">
                        <input
                          type="radio"
                          name="demo-scenario"
                          checked={selectedSampleScenario === "standard"}
                          onChange={() => setSelectedSampleScenario("standard")}
                          className="w-4 h-4 accent-royal"
                        />
                        <span>{isHi ? "मानक डेमो प्रवाह" : "Standard demo walkthrough"}</span>
                      </label>
                      <label className="inline-flex items-center gap-2 text-sm text-ink cursor-pointer">
                        <input
                          type="radio"
                          name="demo-scenario"
                          checked={selectedSampleScenario === "priority"}
                          onChange={() => setSelectedSampleScenario("priority")}
                          className="w-4 h-4 accent-royal"
                        />
                        <span>{isHi ? "वैकल्पिक डेमो स्थिति" : "Alternative demo path"}</span>
                      </label>
                    </div>
                  </fieldset>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleContinueAction}
                    className="flex-1 min-h-[48px] px-6 py-3 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>
                      {service.hasMockPayment
                        ? isHi
                          ? "सिम्युलेटेड भुगतान चरण देखें"
                          : "Preview simulated payment step"
                        : isHi
                        ? "डेमो वॉकथ्रू पूरा करें"
                        : "Complete demo walkthrough"}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Meaningful, Transparent Demo Success State */}
            {step === "done" && (
              <div className="space-y-6 text-center py-2">
                <div className="w-14 h-14 rounded-2xl bg-forest-soft text-forest mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-bold text-ink">
                    {isHi
                      ? "डेमो पूरा हुआ। कोई आधिकारिक आवेदन नहीं भेजा गया।"
                      : "Demo completed. No official application was submitted."}
                  </h2>
                  <p className="text-sm text-ink-muted max-w-lg mx-auto leading-relaxed">
                    {isHi
                      ? "यह एक शैक्षिक उदाहरण है। नीचे दिया गया कोड केवल डेमो ट्रैकिंग देखने के लिए है।"
                      : "This is an educational preview only. You can inspect the simulated status stages below using this fictional DEMO code."}
                  </p>
                </div>

                <div className="rounded-xl bg-cloud border border-hairline p-5 text-left max-w-md mx-auto space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-hairline">
                    <span className="text-xs font-semibold text-ink-muted">
                      {isHi ? "काल्पनिक डेमो संदर्भ कोड" : "Fictional Demo Code"}
                    </span>
                    <strong className="font-bold text-royal bg-sky px-2.5 py-0.5 rounded-lg">
                      {demoRef}
                    </strong>
                  </div>
                  <div className="flex justify-between gap-2 text-xs">
                    <span className="text-ink-muted">{isHi ? "सैंपल प्रोफ़ाइल:" : "Sample profile:"}</span>
                    <span className="font-semibold text-ink">{selectedCitizen?.displayName}</span>
                  </div>
                  {paymentSimulated && (
                    <div className="flex justify-between gap-2 text-xs">
                      <span className="text-ink-muted">{isHi ? "भुगतान स्थिति:" : "Payment:"}</span>
                      <span className="font-semibold text-forest">
                        {isHi ? "सिम्युलेटेड (कोई पैसा नहीं कटा)" : "Simulated (no money transferred)"}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                  <Link
                    href={`/track?ref=${demoRef}`}
                    className="min-h-[46px] px-6 py-2.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center justify-center gap-2"
                  >
                    <span>{isHi ? "सिम्युलेटेड स्थिति देखें" : "Inspect simulated stages"}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/services/${service.id}`}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl border border-control-border bg-surface hover:bg-cloud text-ink font-semibold text-sm inline-flex items-center justify-center gap-2"
                  >
                    <span>{isHi ? "असली आधिकारिक गाइड खोलें" : "Go to real service guide"}</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Safe Simulated Payment Dialog (NO QR code, NO payment-capable links) */}
      <dialog
        ref={paymentDialogRef}
        onClose={() => setShowPaymentDialog(false)}
        aria-labelledby="sim-pay-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-hairline bg-surface p-0 text-ink shadow-xl"
      >
        <div className="p-6 space-y-5 text-left">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block text-[11px] font-bold bg-marigold-soft text-ink border border-marigold px-2.5 py-0.5 rounded-full mb-2">
                {isHi ? "भुगतान सिमुलेशन" : "Payment Simulation"}
              </span>
              <h1 id="sim-pay-title" className="text-lg font-bold text-ink">
                {isHi ? "सिम्युलेटेड शुल्क चरण" : "Simulated fee step"}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setShowPaymentDialog(false)}
              aria-label={isHi ? "बंद करें" : "Close"}
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-ink-muted hover:bg-cloud cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="rounded-xl bg-cloud border border-hairline p-4 space-y-2 text-sm">
            <p className="font-bold text-ink">
              {isHi
                ? "कोई QR कोड या रियल UPI लिंक नहीं"
                : "No scannable QR code or live payment link"}
            </p>
            <p className="text-xs text-ink-muted leading-relaxed">
              {isHi
                ? "यह केवल यह दिखाने के लिए है कि नागरिक सेवा प्रवाह में शुल्क रसीद चरण कैसा दिखता है। कोई वास्तविक पैसा नहीं लिया जाता।"
                : "This step illustrates where a statutory fee is settled on an official portal. No real transaction occurs and no money is transferred."}
            </p>
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowPaymentDialog(false)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-control-border bg-surface hover:bg-cloud text-ink font-semibold text-sm cursor-pointer"
            >
              {isHi ? "रद्द करें" : "Cancel"}
            </button>
            <button
              type="button"
              onClick={handleSimulatePayment}
              disabled={isSimulatingPayment}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-royal hover:bg-royal-hover text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isSimulatingPayment ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{isHi ? "सिमुलेशन जारी..." : "Simulating..."}</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isHi
                      ? "भुगतान सिम्युलेट करें — कोई पैसा नहीं भेजा जाएगा"
                      : "Simulate payment — no money is transferred."}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </dialog>

      <Footer />
    </>
  );
}
