"use client";

import { Check, Clock } from "@/components/icons";
import { Details } from "@/components/application/fields";
import { guarantorStatus, type Guarantor } from "@/lib/account";
import { useTick } from "@/hooks/useTick";
import { text } from "@/lib/styles";
import AccountCard from "./AccountCard";

const long = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

/**
 * Your guarantor, for members whose referencing asked for one: who it is and whether they're verified.
 * Read-only: guarantors are added while applying, not from the account.
 */
export default function GuarantorCard({ guarantor: g }: { guarantor: Guarantor }) {
  const status = guarantorStatus(g);
  // Re-checks while referencing is under way, so it flips to verified by itself
  useTick(status === "pending");

  return (
    <AccountCard heading="Guarantor" intro="Someone in the UK who agrees to cover your rent if you can’t.">
      <Details
        rows={[
          ["Name", g.name],
          ["Email", g.email],
          ["Relationship", g.relationship],
          [
            "Status",
            <span key="status" className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium text-ink ${status === "verified" ? "bg-sage/20" : "bg-cream-dark"}`}>
              {status === "verified" ? <Check className="size-4" /> : <Clock className="size-4" />}
              {status === "verified" ? "Verified" : "Being checked"}
            </span>,
          ],
        ]}
      />
      {status === "pending" && (
        <p className={`mt-6 ${text.body}`}>
          We emailed {g.name.split(" ")[0]} on {long.format(new Date(g.invitedAt))} to complete their referencing. It usually takes a couple of working days once they’ve filled it
          in.
        </p>
      )}
    </AccountCard>
  );
}
