import type { Metadata } from "next";
import { SPECIALIZED_VALIDATION_PAGES } from "@/data/validation-details";
import { SpecializedValidationPage } from "@/components/SpecializedValidationPage";

const config = SPECIALIZED_VALIDATION_PAGES["commissioning-qualification-validation"];

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.href },
};

export default function CommissioningQualificationValidationPage() {
  return <SpecializedValidationPage config={config} />;
}
