"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertTriangle, MessageSquare, Phone } from "lucide-react";
import { COMPANY_INFO, INDUSTRIES, buildWhatsAppLink } from "@/data/company";
import { PRIMARY_SERVICES, VALIDATION_DIVISIONS } from "@/data/services";

interface EnquiryFormProps {
  defaultService?: string;
  mode?: "quote" | "contact";
}

const SERVICE_OPTIONS = Array.from(
  new Set([
    ...VALIDATION_DIVISIONS.map((d) => d.title),
    ...PRIMARY_SERVICES.map((s) => s.title),
    "General Technical Enquiry",
  ])
);

function resolveInitialService(defaultService: string): string {
  if (!defaultService) return SERVICE_OPTIONS[0];
  const matched = SERVICE_OPTIONS.find(
    (opt) => opt.toLowerCase() === defaultService.toLowerCase()
  );
  return matched ?? defaultService;
}

export function EnquiryForm({
  defaultService = "",
  mode = "quote",
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [industry, setIndustry] = useState(INDUSTRIES[0].name);
  const [requiredService, setRequiredService] = useState(() =>
    resolveInitialService(defaultService)
  );
  const [projectLocation, setProjectLocation] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{
    status: "sent" | "pending_email_config" | "error";
    title: string;
    detail: string;
  } | null>(null);

  function validateClient(): Record<string, string> {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = "Please enter your full name.";
    if (companyName.trim().length < 2) errs.companyName = "Please enter your company or organization name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid business email address.";
    }
    if (phone.trim().replace(/[^\d+]/g, "").length < 7) {
      errs.phone = "Please enter a valid contact phone number.";
    }
    if (projectLocation.trim().length < 2) {
      errs.projectLocation = "Please enter the project city, state, or site location.";
    }
    if (message.trim().length < 15) {
      errs.message = "Please provide at least 15 characters describing your scope or requirement.";
    }
    if (!consent) {
      errs.consent = "Please confirm consent so Techval Services can respond to your enquiry.";
    }
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResult(null);
    const errs = validateClient();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          companyName: companyName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          industry,
          requiredService,
          projectLocation: projectLocation.trim(),
          message: message.trim(),
          consent,
          websiteUrl: honeypot,
          sourceForm: mode,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data?.errors && typeof data.errors === "object") {
          setFieldErrors(data.errors);
        }
        setResult({
          status: "error",
          title: "Submission Could Not Be Processed",
          detail: data?.message || "Please review the highlighted fields and try again.",
        });
        return;
      }

      if (data?.emailDelivered) {
        setResult({
          status: "sent",
          title: "Enquiry Sent Successfully",
          detail:
            "Thank you. Your enquiry has been validated and transmitted to our engineering desk at infotechval3@gmail.com.",
        });
      } else {
        setResult({
          status: "pending_email_config",
          title: "Enquiry Validated — Email Delivery Pending Server Configuration",
          detail:
            "Your request passed validation, however automated SMTP email delivery is not yet configured on this hosting environment. Please send your prefilled enquiry directly via WhatsApp or email below so our team receives it immediately.",
        });
      }
    } catch {
      setResult({
        status: "error",
        title: "Network Connection Error",
        detail:
          "Unable to reach the enquiry endpoint. Please retry or contact us directly via phone, WhatsApp, or email.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const whatsAppText = `Hello Techval Services, I am ${fullName || "[Name]"} from ${
    companyName || "[Company]"
  } (${industry}). Service required: ${requiredService}. Location: ${
    projectLocation || "[Location]"
  }. Requirement: ${message || "Project consultation enquiry."}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#DBE4E2] rounded-xl p-6 sm:p-8 shadow-xs space-y-5"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="websiteUrl">Leave this field empty</label>
        <input
          id="websiteUrl"
          name="websiteUrl"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-[#20282D] mb-1.5">
            Full Name <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Rajesh Sharma"
            aria-invalid={Boolean(fieldErrors.fullName)}
            className="w-full rounded-md border border-[#C2D1CE] px-3.5 py-2.5 text-sm text-[#20282D] focus:border-[#075985]"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-[#DC2626]">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="companyName" className="block text-sm font-semibold text-[#20282D] mb-1.5">
            Company / Organization <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g. Formulation Plant / Biotech Lab"
            aria-invalid={Boolean(fieldErrors.companyName)}
            className="w-full rounded-md border border-[#C2D1CE] px-3.5 py-2.5 text-sm text-[#20282D] focus:border-[#075985]"
          />
          {fieldErrors.companyName && (
            <p className="mt-1 text-xs text-[#DC2626]">{fieldErrors.companyName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-[#20282D] mb-1.5">
            Business Email <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            aria-invalid={Boolean(fieldErrors.email)}
            className="w-full rounded-md border border-[#C2D1CE] px-3.5 py-2.5 text-sm text-[#20282D] focus:border-[#075985]"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-[#DC2626]">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-[#20282D] mb-1.5">
            Phone / WhatsApp Number <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            aria-invalid={Boolean(fieldErrors.phone)}
            className="w-full rounded-md border border-[#C2D1CE] px-3.5 py-2.5 text-sm text-[#20282D] focus:border-[#075985]"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-[#DC2626]">{fieldErrors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="industry" className="block text-sm font-semibold text-[#20282D] mb-1.5">
            Industry Sector <span className="text-[#DC2626]">*</span>
          </label>
          <select
            id="industry"
            name="industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full rounded-md border border-[#C2D1CE] bg-white px-3.5 py-2.5 text-sm text-[#20282D] focus:border-[#075985]"
          >
            {INDUSTRIES.map((ind) => (
              <option key={ind.slug} value={ind.name}>
                {ind.name}
              </option>
            ))}
            <option value="Other Regulated / Commercial Organization">
              Other Regulated / Commercial Organization
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="requiredService"
            className="block text-sm font-semibold text-[#20282D] mb-1.5"
          >
            Required Service <span className="text-[#DC2626]">*</span>
          </label>
          <select
            id="requiredService"
            name="requiredService"
            value={requiredService}
            onChange={(e) => setRequiredService(e.target.value)}
            className="w-full rounded-md border border-[#C2D1CE] bg-white px-3.5 py-2.5 text-sm text-[#20282D] focus:border-[#075985]"
          >
            {!SERVICE_OPTIONS.includes(requiredService) && requiredService && (
              <option value={requiredService}>{requiredService}</option>
            )}
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="projectLocation"
          className="block text-sm font-semibold text-[#20282D] mb-1.5"
        >
          Project / Plant Location <span className="text-[#DC2626]">*</span>
        </label>
        <input
          id="projectLocation"
          name="projectLocation"
          type="text"
          required
          value={projectLocation}
          onChange={(e) => setProjectLocation(e.target.value)}
          placeholder="e.g. Rudrapur, Baddi, Hyderabad, Ahmedabad"
          aria-invalid={Boolean(fieldErrors.projectLocation)}
          className="w-full rounded-md border border-[#C2D1CE] px-3.5 py-2.5 text-sm text-[#20282D] focus:border-[#075985]"
        />
        {fieldErrors.projectLocation && (
          <p className="mt-1 text-xs text-[#DC2626]">{fieldErrors.projectLocation}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-[#20282D] mb-1.5">
          Project Requirement / Scope Summary <span className="text-[#DC2626]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Briefly describe systems, cleanroom area, equipment list, validation scope, or target timeline..."
          aria-invalid={Boolean(fieldErrors.message)}
          className="w-full rounded-md border border-[#C2D1CE] px-3.5 py-2.5 text-sm text-[#20282D] focus:border-[#075985]"
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs text-[#DC2626]">{fieldErrors.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs sm:text-sm text-[#46545D] cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-[#C2D1CE] text-[#0A9B65]"
          />
          <span>
            I consent to {COMPANY_INFO.brandName} using the submitted contact details to respond to this technical enquiry in accordance with the{" "}
            <a href="/privacy-terms" className="text-[#075985] underline">
              Privacy Policy & Terms
            </a>
            .
          </span>
        </label>
        {fieldErrors.consent && (
          <p className="mt-1 text-xs text-[#DC2626]">{fieldErrors.consent}</p>
        )}
      </div>

      {result && (
        <div
          role="status"
          className={`rounded-lg border p-4 text-sm ${
            result.status === "sent"
              ? "bg-[#ECF7F2] border-[#0A9B65] text-[#064E3B]"
              : result.status === "pending_email_config"
              ? "bg-[#FFFBEB] border-[#D97706] text-[#78350F]"
              : "bg-[#FEF2F2] border-[#DC2626] text-[#7F1D1D]"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {result.status === "sent" ? (
              <CheckCircle2 className="h-5 w-5 text-[#0A9B65] shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
            )}
            <div className="space-y-2">
              <p className="font-semibold">{result.title}</p>
              <p className="text-xs leading-relaxed">{result.detail}</p>
              {result.status !== "sent" && (
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={buildWhatsAppLink(whatsAppText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#0A9B65] hover:bg-[#077D51] px-3.5 py-2 text-xs font-semibold text-white"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                      `Enquiry: ${requiredService} — ${companyName}`
                    )}&body=${encodeURIComponent(whatsAppText)}`}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#075985] bg-white px-3.5 py-2 text-xs font-semibold text-[#075985]"
                  >
                    <span>Open Email Client</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0A9B65] hover:bg-[#077D51] disabled:opacity-60 px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{submitting ? "Validating & Sending..." : "Submit Technical Enquiry"}</span>
        </button>

        <div className="flex items-center gap-4 text-xs text-[#46545D]">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#075985] hover:underline"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{COMPANY_INFO.phone}</span>
          </a>
          <a
            href={buildWhatsAppLink(whatsAppText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#077D51] hover:underline"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>WhatsApp Directly</span>
          </a>
        </div>
      </div>
    </form>
  );
}
