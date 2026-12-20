import LegalDocument from "@/components/sections/LegalDocument";
import { PrivacyNotice, privacyNoticeUpdated } from "@/content/legal/privacy";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy notice",
  description: "How The Collective collects, uses and looks after your personal information, and the rights you have over it.",
});

export default function Privacy() {
  return (
    <LegalDocument title="Privacy notice" updated={privacyNoticeUpdated}>
      <PrivacyNotice />
    </LegalDocument>
  );
}
