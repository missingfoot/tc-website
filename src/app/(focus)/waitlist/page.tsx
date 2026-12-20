import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Join the waitlist",
  description: "Be the first to hear when rooms open at The Collective Canary Wharf.",
});

/** Waitlist for buildings that aren't open yet. Links pass ?location=slug to pre-select one. */
export default async function Waitlist({ searchParams }: PageProps<"/waitlist">) {
  const { location } = await searchParams;
  return <EnquiryForm kind="waitlist" location={typeof location === "string" ? location : undefined} />;
}
