import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Book a viewing",
  description: "Book a viewing of our serviced apartments in Acton or Notting Hill.",
});

/** Serviced living enquiry: book a viewing. */
export default function BookAViewing() {
  return <EnquiryForm kind="serviced" />;
}
