import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Book a free trial day",
  description: "Try a day at one of our London co-working spaces for free.",
});

/** Working enquiry: book a free trial day. */
export default function FreeTrial() {
  return <EnquiryForm kind="working" />;
}
