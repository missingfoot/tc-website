import LegalDocument from "@/components/sections/LegalDocument";
import { TermsOfUse, termsOfUseUpdated } from "@/content/legal/terms";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms of use",
  description: "The terms that apply when you use The Collective’s website.",
});

export default function Terms() {
  return (
    <LegalDocument title="Terms of use" updated={termsOfUseUpdated}>
      <TermsOfUse />
    </LegalDocument>
  );
}
