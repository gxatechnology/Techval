import type { Metadata } from "next";
import { SPECIALIZED_VALIDATION_PAGES } from "@/data/validation-details";
import { SpecializedValidationPage } from "@/components/SpecializedValidationPage";

const config = SPECIALIZED_VALIDATION_PAGES["cleaning-validation"];

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: config.href },
};

export default function CleaningValidationPage() {
  return <SpecializedValidationPage config={config} />;
}
