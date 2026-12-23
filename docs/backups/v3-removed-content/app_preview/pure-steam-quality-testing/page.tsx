import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { SpecializedValidationPage } from "@/components/SpecializedValidationPage";
import type { SpecializedValidationConfig } from "@/data/validation-details";

export const metadata: Metadata = {
  title: "DRAFT — Pure Steam Quality Testing (PSQT) [Pending Client Approval]",
  description:
    "Non-indexed internal staging draft for Pure Steam Quality Testing (NCG, Dryness Fraction, Superheat) pending written client scope confirmation.",
  robots: {
    index: false,
    follow: false,
  },
};

const PSQT_DRAFT_CONFIG: SpecializedValidationConfig = {
  slug: "pure-steam-quality-testing",
  href: "/preview/pure-steam-quality-testing",
  badgeCode: "DRAFT • PENDING APPROVAL",
  title: "Pure Steam Quality Testing (PSQT) — Staging Draft",
  tagline: "Non-Condensable Gas, Dryness Fraction & Superheat Assessment (Pending Confirmation)",
  metaTitle: "Draft PSQT Staging",
  metaDescription: "Staging draft pending client scope approval.",
  heroImage: "/assets/images/v3/pure-steam-draft.svg",
  heroAlt: "Conceptual engineering schematic for Pure Steam Quality Testing (draft staging)",
  supportingImage: "/assets/images/v3/utility-qualification.svg",
  supportingAlt: "Conceptual schematic of clean steam utility distribution loop",
  isIllustrativePeople: false,
  diagramType: "utility-loop",
  whatAndWhy: [
    "This page is a non-indexed internal staging draft prepared for client review. Pure Steam Quality Testing (PSQT) evaluates physical steam quality—Non-Condensable Gases (NCG), Dryness Fraction, and Degree of Superheat—to verify that pure steam feeding autoclaves, SIP loops, and sterile vessels delivers reliable heat transfer without entrained air or excessive superheating.",
    "Because Techval™ Services' current corporate brochure lists Clean Steam under Utility Qualification rather than standalone EN 285 / HTM 01-01 physical steam-quality testing, this route will only be promoted to public navigation and sitemap.xml after written client confirmation.",
  ],
  scopeAndParameters: [
    "Non-Condensable Gas (NCG) volume assessment (pending test kit confirmation)",
    "Dryness Fraction evaluation for moisture entrainment checks (pending confirmation)",
    "Degree of Superheat assessment at point-of-use steam headers (pending confirmation)",
    "Clean steam condensate sampling alignment with utility qualification protocols",
  ],
  supportedSystemsAndAreas: [
    "Pure Steam Generators & Clean Steam Distribution Headers",
    "Steam-in-Place (SIP) Formulation & Holding Vessels",
    "Double-Door Cleanroom Autoclaves & Sterilizers",
    "Lyophilizer SIP Circuits & Filling Line Sterilization Points",
  ],
  workflowSteps: [
    { step: "01", title: "Scope Confirmation", detail: "Confirm physical PSQT apparatus availability and EN 285 / HTM criteria with client." },
    { step: "02", title: "Header Preparation", detail: "Install sanitary sampling adapter at defined point-of-use pure steam valves." },
    { step: "03", title: "Physical Steam Checks", detail: "Measure NCG, Dryness Fraction, and Superheat parameters under operating pressure." },
    { step: "04", title: "Calculation & Report", detail: "Compile raw observation sheets, calculations, and deviation review." },
  ],
  inputsRequired: [
    "Clean steam distribution P&ID and sampling port specifications",
    "Written client confirmation of EN 285 / HTM 01-01 test scope",
  ],
  deliverablesOutputs: [
    "Draft PSQT Protocol & Raw Calculation Template",
    "Client Approval Checklist Sign-Off prior to public launch",
  ],
  applicableStandards: [
    { code: "EN 285 / HTM 01-01", note: "Reference physical steam quality criteria (NCG, dryness, superheat) where applicable." },
    { code: "EU GMP Annex 1", note: "Contamination control and steam sterilization quality expectations." },
  ],
  faqs: [
    {
      question: "Why is this page currently under /preview/ with noindex?",
      answer:
        "Per V3 governance rules, capabilities highlighted in reference benchmarks that exceed existing brochure evidence are staged privately until Techval leadership confirms direct execution capability in writing.",
    },
  ],
  relatedHrefs: ["/services/utility-qualification", "/services/sterilization-validation", "/services/compressed-air-gas-validation"],
};

export default function PureSteamDraftPreviewPage() {
  return (
    <SpecializedValidationPage
      config={PSQT_DRAFT_CONFIG}
      extraBanner={
        <div className="bg-[#FEF3C7] border-b border-[#F59E0B] text-[#78350F] px-4 py-3 text-xs sm:text-sm font-medium">
          <div className="mx-auto max-w-7xl flex items-center gap-2.5">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
            <span>
              <strong>INTERNAL STAGING DRAFT (NOINDEX):</strong> Excluded from public navigation and sitemap.xml. Promote to <code>/services/pure-steam-quality-testing</code> only after written client confirmation.
            </span>
          </div>
        </div>
      }
    />
  );
}
