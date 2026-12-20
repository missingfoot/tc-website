import Footer from "@/components/layout/Footer";
import Nav from "@/components/layout/Nav";
import SkipLink from "@/components/layout/SkipLink";
import ScrollReveal from "@/components/layout/ScrollReveal";

/** The main site: full nav and footer. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SkipLink />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none flex-1">{children}</main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
