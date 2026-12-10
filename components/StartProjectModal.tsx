"use client";

import { useState, useEffect, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, X } from "lucide-react";

const PROJECT_WEB3FORMS_KEY = "67695940-06b2-479c-92c3-d08e37e43b21";
const TOTAL_STEPS = 6;

const SERVICE_OPTIONS = [
  "Website & Web Platform",
  "Custom ERP & CRM",
  "SaaS Product Engineering",
  "AI Automations & Agents",
  "E-Commerce Store",
  "Mobile App (iOS/Android)",
  "UI/UX & Brand Design",
  "Technical SEO & Growth",
];

interface StartProjectModalProps {
  open: boolean;
  onClose: () => void;
}

export function StartProjectModal({ open, onClose }: StartProjectModalProps) {
  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [email, setEmail] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [businessDetails, setBusinessDetails] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const resetForm = () => {
    setStep(1);
    setFullName("");
    setBrandName("");
    setContactNumber("");
    setEmail("");
    setSelectedServices([]);
    setBusinessDetails("");
    setError(null);
    setSubmitted(false);
  };

  const handleClose = () => {
    if (submitted) resetForm();
    onClose();
  };

  const toggleService = (service: string) => {
    setError(null);
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const validateCurrentStep = (): boolean => {
    setError(null);
    if (step === 1 && fullName.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return false;
    }
    if (step === 2 && brandName.trim().length < 2) {
      setError("Please enter your company, startup, or project name.");
      return false;
    }
    if (step === 3 && contactNumber.trim().length < 6) {
      setError("Please enter a valid phone or WhatsApp number with country code.");
      return false;
    }
    if (
      step === 4 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      setError("Please enter a valid work or personal email address.");
      return false;
    }
    if (step === 5 && selectedServices.length === 0) {
      setError("Please select at least one capability you need.");
      return false;
    }
    if (step === 6 && businessDetails.trim().length < 10) {
      setError("Please share a few details about your goals and timeline (at least 10 characters).");
      return false;
    }
    return true;
  };

  const handleNext = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    if (step < TOTAL_STEPS) {
      setStep((prev) => prev + 1);
      return;
    }

    setIsSending(true);
    try {
      const formData = new FormData();
      formData.append("access_key", PROJECT_WEB3FORMS_KEY);
      formData.append(
        "subject",
        `New Project Brief: ${brandName.trim()} (${fullName.trim()})`
      );
      formData.append("from_name", "Vandan Darji — Start a Project");
      formData.append("name", fullName.trim());
      formData.append("brand_name", brandName.trim());
      formData.append("contact_number", contactNumber.trim());
      formData.append("email", email.trim());
      formData.append("services", selectedServices.join(", "));
      formData.append("about_business", businessDetails.trim());

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success !== false) {
        setSubmitted(true);
      } else {
        setError(data.message || "Unable to submit your project brief. Please try again or email directly.");
      }
    } catch {
      setError("Network error while sending your brief. Please check your connection and try again.");
    } finally {
      setIsSending(false);
    }
  };

  const stepMeta = [
    {
      heading: "WHAT'S YOUR NAME?",
      subtitle: "Let's start with who I'll be working with.",
    },
    {
      heading: "COMPANY OR PROJECT NAME?",
      subtitle: "Your startup, business, or product name.",
    },
    {
      heading: "PHONE OR WHATSAPP NUMBER?",
      subtitle: "Include country code (e.g. +1, +44, +971, +91) if you prefer a quick message.",
    },
    {
      heading: "YOUR EMAIL ADDRESS?",
      subtitle: "I'll send your scope estimate and proposed timeline here within 1 business day.",
    },
    {
      heading: "WHAT DO YOU NEED BUILT?",
      subtitle: "Select the services or stack capabilities your project requires.",
    },
    {
      heading: "TELL ME ABOUT YOUR PROJECT",
      subtitle: "Share your core problem, key features, target launch date, and rough budget.",
    },
  ][step - 1];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-wizard-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-[#171717] bg-[#FFFFFF] p-6 sm:p-8 shadow-[6px_6px_0px_#171717]"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4">
              {!submitted ? (
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
                  STEP {step} OF {TOTAL_STEPS}
                </span>
              ) : (
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#2563EB]">
                  PROJECT BRIEF SENT
                </span>
              )}

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close project form"
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#171717] bg-[#FFFFFF] text-[#171717] shadow-[2px_2px_0px_#171717] transition hover:bg-[#F4F4F2]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {!submitted ? (
              <form onSubmit={handleNext} noValidate className="mt-5 space-y-6">
                {/* Progress Track */}
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F4F4F2]">
                  <div
                    className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
                    style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
                  />
                </div>

                <div>
                  <h3
                    id="project-wizard-title"
                    className="font-heading text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#171717] leading-[1.08]"
                  >
                    {stepMeta.heading}
                  </h3>
                  <p className="mt-2 text-sm text-[#666666]">
                    {stepMeta.subtitle}
                  </p>
                </div>

                {/* Step Inputs */}
                {step === 1 && (
                  <div>
                    <label htmlFor="wizard-name" className="sr-only">
                      Your Name
                    </label>
                    <input
                      id="wizard-name"
                      type="text"
                      autoFocus
                      value={fullName}
                      onChange={(e) => {
                        setError(null);
                        setFullName(e.target.value);
                      }}
                      placeholder="e.g. Alex Morgan"
                      className="w-full rounded-2xl border-2 border-[#171717] bg-[#F4F4F2] px-4 py-3.5 text-base font-medium text-[#171717] placeholder:text-[#666666]/70 focus:bg-[#FFFFFF]"
                    />
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <label htmlFor="wizard-brand" className="sr-only">
                      Brand or Company Name
                    </label>
                    <input
                      id="wizard-brand"
                      type="text"
                      autoFocus
                      value={brandName}
                      onChange={(e) => {
                        setError(null);
                        setBrandName(e.target.value);
                      }}
                      placeholder="e.g. Northstar Labs"
                      className="w-full rounded-2xl border-2 border-[#171717] bg-[#F4F4F2] px-4 py-3.5 text-base font-medium text-[#171717] placeholder:text-[#666666]/70 focus:bg-[#FFFFFF]"
                    />
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <label htmlFor="wizard-phone" className="sr-only">
                      Phone or WhatsApp Number
                    </label>
                    <input
                      id="wizard-phone"
                      type="tel"
                      autoFocus
                      value={contactNumber}
                      onChange={(e) => {
                        setError(null);
                        setContactNumber(e.target.value);
                      }}
                      placeholder="+1 (555) 234-5678"
                      className="w-full rounded-2xl border-2 border-[#171717] bg-[#F4F4F2] px-4 py-3.5 text-base font-medium text-[#171717] placeholder:text-[#666666]/70 focus:bg-[#FFFFFF]"
                    />
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <label htmlFor="wizard-email" className="sr-only">
                      Email Address
                    </label>
                    <input
                      id="wizard-email"
                      type="email"
                      autoFocus
                      value={email}
                      onChange={(e) => {
                        setError(null);
                        setEmail(e.target.value);
                      }}
                      placeholder="alex@company.com"
                      className="w-full rounded-2xl border-2 border-[#171717] bg-[#F4F4F2] px-4 py-3.5 text-base font-medium text-[#171717] placeholder:text-[#666666]/70 focus:bg-[#FFFFFF]"
                    />
                  </div>
                )}

                {step === 5 && (
                  <div className="flex flex-wrap gap-2.5">
                    {SERVICE_OPTIONS.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          aria-pressed={active}
                          className={`rounded-full border-[1.5px] border-[#171717] px-4 py-2.5 text-sm font-semibold transition-all ${
                            active
                              ? "bg-[#2563EB] text-[#FFFFFF] shadow-[2px_2px_0px_#171717]"
                              : "bg-[#FFFFFF] text-[#171717] hover:bg-[#DBEAFE]/60"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                )}

                {step === 6 && (
                  <div>
                    <label htmlFor="wizard-business" className="sr-only">
                      Tell me about your project
                    </label>
                    <textarea
                      id="wizard-business"
                      rows={4}
                      autoFocus
                      value={businessDetails}
                      onChange={(e) => {
                        setError(null);
                        setBusinessDetails(e.target.value);
                      }}
                      placeholder="Briefly describe what you're building, target launch date, and any key integrations..."
                      className="w-full resize-y rounded-2xl border-2 border-[#171717] bg-[#F4F4F2] px-4 py-3.5 text-sm font-medium text-[#171717] placeholder:text-[#666666]/70 focus:bg-[#FFFFFF]"
                    />
                  </div>
                )}

                {error && (
                  <p className="rounded-xl border border-red-600 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                    {error}
                  </p>
                )}

                {/* Navigation Actions */}
                <div className="space-y-3 pt-1">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#171717] bg-[#2563EB] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-[#FFFFFF] shadow-[3px_3px_0px_#171717] transition hover:bg-[#1D4ED8] active:translate-y-0.5 disabled:opacity-60"
                  >
                    {isSending ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending...</span>
                      </>
                    ) : step < TOTAL_STEPS ? (
                      <>
                        <span>CONTINUE</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>SUBMIT PROJECT</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        setStep((prev) => prev - 1);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#666666] hover:text-[#171717] transition-colors"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Back to previous step</span>
                    </button>
                  )}
                </div>
              </form>
            ) : (
              <div className="mt-8 space-y-5 py-4 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#171717] bg-[#DBEAFE] text-[#2563EB]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-2xl font-extrabold text-[#171717]">
                    Project brief received.
                  </h3>
                  <p className="text-sm text-[#666666]">
                    Thank you, {fullName}. I&apos;ve received your brief for{" "}
                    <span className="font-semibold text-[#171717]">
                      {brandName}
                    </span>{" "}
                    and will reply within one business day.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center justify-center rounded-full border-2 border-[#171717] bg-[#2563EB] px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#FFFFFF] shadow-[3px_3px_0px_#171717] transition hover:bg-[#1D4ED8]"
                >
                  Done
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
