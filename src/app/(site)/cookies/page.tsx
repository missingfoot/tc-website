import LegalDocument from "@/components/sections/LegalDocument";
import { CookieStatement, cookieStatementUpdated } from "@/content/legal/cookies";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Cookie statement",
  description: "Which cookies The Collective’s website uses, what they’re for and how to control them.",
});

export default function Cookies() {
  return (
    <LegalDocument title="Cookie statement" updated={cookieStatementUpdated}>
      <CookieStatement />
    </LegalDocument>
  );
}
