import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Make an enquiry",
  description: "Planning an event? Tell us the date, the size and the venue you like, and our events team will be in touch.",
});

/** Event space enquiry. A venue's page links here with ?venue=slug to pre-select it. */
export default async function EventEnquiry({ searchParams }: PageProps<"/event-enquiry">) {
  const { venue } = await searchParams;
  return <EnquiryForm kind="events" venue={typeof venue === "string" ? venue : undefined} />;
}
