"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ComponentType, type FormEvent, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import BackLink from "@/components/ui/BackLink";
import Photo from "@/components/ui/Photo";
import { sizes2x } from "@/lib/images";
import Select from "@/components/ui/Select";
import Checkbox from "@/components/ui/Checkbox";
import InfoBox from "@/components/ui/InfoBox";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { ArrowRight, Bed, CalendarCheck, Check, Clock, CocktailGlass, DoorEntry, HandsHeart, HomeHeart, More, MoveOut, People, Renew, Sofa, TeamHeart } from "@/components/icons";
import { Details } from "@/components/application/fields";
import PaymentSchedule from "@/components/application/PaymentSchedule";
import { formatMoney, paymentSchedule } from "@/lib/application";
import { useTick } from "@/hooks/useTick";
import {
  documentStatus,
  renewalDates,
  renewalOptions,
  requestRenewal,
  requiredDocuments,
  useAccount,
  type Account,
  type DocumentStatus,
  type Membership,
  type RenewalRequest,
} from "@/lib/account";
import { text } from "@/lib/styles";
import AccountCard from "./AccountCard";
import Countdown from "./Countdown";
import SuccessCard from "./SuccessCard";
import ReasonTiles, { type Reason } from "./ReasonTiles";
import MoveOutForm from "./MoveOutForm";

const long = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const short = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});
export const RENEWALS_EMAIL = "renewals@thecollective.co.uk";

// TODO: the real renewal terms (the design's text was copied from the booking form)
export const renewalTerms = [
  {
    question: "Renewal terms",
    numbered: true,
    answer: [
      "Your new membership carries on from the day your current one ends, in the same room, at the monthly fee shown.",
      "Your security bond carries over to your new membership.",
      "Once we’ve checked your documents, you sign your new membership agreement here in your account. Your renewal is confirmed once it’s signed.",
    ],
  },
];

const reasons: Reason[] = [
  { label: "I’m really at home here", icon: HomeHeart },
  { label: "I’ve made great connections with other members", icon: People },
  { label: "It’s a great place to grow and develop", icon: HandsHeart },
  { label: "I like the convenient lifestyle", icon: CocktailGlass },
  { label: "I appreciate The Collective team", icon: TeamHeart },
  { label: "I love the shared spaces", icon: Sofa },
  { label: "Other", icon: More },
];

function Fact({ icon: FactIcon, label, value }: { icon: ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <li className="flex items-center gap-4 py-4">
      <FactIcon className="text-ink" />
      <div>
        <p className={text.label}>{label}</p>
        <p className="font-medium text-ink">{value}</p>
      </div>
    </li>
  );
}

/** A membership plan's details beside the room's photo (details only on mobile, where the photo just pushed them down). */
type PlanCardProps = {
  heading: string;
  m: Membership;
  plan: { months: number; start: Date; end: Date; monthlyPrice: number };
  /** Adds its payments (for a new membership). */
  schedule?: boolean;
  /** Where it's up to, e.g. "Requested", shown as the first row. */
  status?: string;
};

/** A membership's room, dates and price. */
function PlanCard({ heading, m, plan, schedule = false, status }: PlanCardProps) {
  return (
    <AccountCard heading={heading}>
      <div className="grid gap-6 md:grid-cols-[1fr_14rem]">
        <Details
          split
          lines
          rows={[
            ...(status ? [["Status", status] as [string, string]] : []),
            ["Room type", m.roomType],
            ["Membership", `${plan.months} months`],
            ["Starts", short.format(plan.start)],
            ["Ends", short.format(plan.end)],
            ["Monthly licence fee", formatMoney(plan.monthlyPrice)],
          ]}
        />
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ink/10 max-md:hidden">
          <Photo src={m.photo.src} alt={m.photo.alt} sizes={sizes2x([null, "14rem"])} className="object-cover" />
        </div>
      </div>
      {schedule && (
        <div className="mt-6">
          <PaymentSchedule instalments={paymentSchedule(plan)} />
        </div>
      )}
    </AccountCard>
  );
}

/**
 * Renewal tab: the deadline, a link to each path (renewing or moving out, each its own page), and
 * the membership's details. Once they've chosen, it shows where their renewal or move-out is up to.
 */
export default function RenewalPanel() {
  const account = useAccount()?.account;
  if (!account) return null;
  const m = account.membership;

  if (!m) {
    return (
      <AccountCard heading="Renewal" intro="We can’t find an active membership to renew.">
        <Button href="/co-living" variant="dark" arrow className="w-full justify-center lg:w-auto">
          Find your next home
        </Button>
      </AccountCard>
    );
  }

  if (m.renewal.requested) return <RenewalConfirmed account={account} m={m} request={m.renewal.requested} />;
  if (m.renewal.movingOut) return <MovingOut m={m} />;

  const { checkOut, renewBy } = renewalDates(m);
  const paths: { href: string; label: string; hint: string; icon: ComponentType<{ className?: string }> }[] = [
    { href: "/account/renewal/renew", label: "Renew my membership", hint: "Stay on in your room", icon: Renew },
    { href: "/account/renewal/move-out", label: "I’m moving out", hint: `Leave on ${short.format(checkOut)}`, icon: MoveOut },
  ];

  return (
    <div className="flex flex-col gap-6">
      <AccountCard
        heading="How time flies when you’re having fun"
        intro="Your membership is coming to an end, but it doesn’t have to. Renew early to guarantee your room."
      >
        <Countdown
          start={new Date(m.checkIn)}
          label="Time left to renew"
          target={renewBy}
          note={`Renew by ${long.format(renewBy)}`}
          passed="Renewal deadline passed"
        />
      </AccountCard>

      <AccountCard heading="What would you like to do?">
        <ul className="grid gap-3 sm:grid-cols-2">
          {paths.map((path) => (
            <li key={path.href}>
              <Link href={path.href} className="flex h-full items-center gap-4 rounded-2xl border border-ink/15 bg-white p-5 text-ink transition hover:border-ink/40">
                <path.icon className="shrink-0" />
                <span className="flex flex-col">
                  <span className="text-lg font-bold">{path.label}</span>
                  <span className="mt-1 text-sm text-stone">{path.hint}</span>
                </span>
                <ArrowRight className="ml-auto shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </AccountCard>

      <AccountCard heading="Your membership details">
        {/* The rows' own padding spaces the list, so it's pulled in to keep the card's edges even */}
        <ul className="-mt-2 -mb-4 divide-y divide-ink/10">
          <Fact icon={Bed} label="Current contract" value={`${m.roomType} at ${m.building}`} />
          <Fact icon={CalendarCheck} label="Your membership ends" value={long.format(checkOut)} />
          <Fact icon={HandsHeart} label="Renewal bonus" value={m.renewal.bonus} />
          <Fact icon={DoorEntry} label="Secure your room, renew by" value={long.format(renewBy)} />
        </ul>
        <Button href="/account" variant="outline" arrow className="mt-6 w-full justify-center lg:w-auto">
          See your membership
        </Button>
      </AccountCard>
    </div>
  );
}

/**
 * Sends anyone who can't (or already did) choose a path back to the Renewal tab, which shows where
 * they're up to: including straight after confirming one. Returns the membership while it's open.
 */
function useOpenRenewal() {
  const router = useRouter();
  const state = useAccount();
  const m = state?.account?.membership;
  const open = m && !m.renewal.requested && !m.renewal.movingOut ? m : undefined;
  useEffect(() => {
    // Before the browser's storage is read, state is still undefined
    if (state && !open) router.replace("/account/renewal");
  }, [state, open, router]);
  return open;
}

/** Renewing: the current and new memberships, how long for, why they're staying, then confirming. */
export function RenewForm() {
  const m = useOpenRenewal();
  const [months, setMonths] = useState(12);
  if (!m) return null;

  const { checkOut } = renewalDates(m);
  const options = renewalOptions(m);
  const chosen = options.find((o) => o.months === months) ?? options[0];

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    requestRenewal({
      months: chosen.months,
      monthlyPrice: chosen.monthlyPrice,
      start: chosen.start.toISOString(),
      end: chosen.end.toISOString(),
      reasons: data.getAll("reasons").map(String),
      comments: String(data.get("comments") ?? "").trim() || undefined,
    });
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <BackLink href="/account/renewal">Back to your renewal</BackLink>

      <PlanCard heading="Your current membership" m={m} plan={{ months: m.months, start: new Date(m.checkIn), end: checkOut, monthlyPrice: m.monthlyPrice }} />

      <AccountCard heading="How long would you like to stay?">
        <label htmlFor="renewal-term" className="sr-only">
          Length of your new membership
        </label>
        <Select
          id="renewal-term"
          value={String(months)}
          onChange={(e) => setMonths(Number(e.target.value))}
          options={options.map((o) => ({
            value: String(o.months),
            label: `${o.months} months: ${formatMoney(o.monthlyPrice)} a month`,
          }))}
        />
        <InfoBox className="mt-4">
          For less than three months, email{" "}
          <a href={`mailto:${RENEWALS_EMAIL}`} className="font-medium text-ink underline underline-offset-4">
            {RENEWALS_EMAIL}
          </a>
          .
        </InfoBox>
      </AccountCard>

      <PlanCard heading="Your new membership" m={m} plan={chosen} schedule />

      <AccountCard heading="Why are you staying?" intro="Select as many as you like. It helps us keep doing what you love.">
        <ReasonTiles reasons={reasons} name="reasons" legend="Why you want to renew" />

        <label htmlFor="renewal-comments" className={`mt-8 block ${text.label}`}>
          Anything else? (optional)
        </label>
        <textarea
          id="renewal-comments"
          name="comments"
          rows={4}
          placeholder="We love getting your feedback."
          className="mt-2 w-full rounded-xl border border-ink/15 bg-white p-4 text-base text-ink placeholder:text-stone focus:border-ink focus:outline-none"
        />
      </AccountCard>

      <AccountCard heading="Confirm your renewal">
        <FaqAccordion idPrefix="renewal-terms" initiallyOpen={[]} items={renewalTerms} />
        <InfoBox className="mt-6">
          By confirming, you’re asking to stay on for {chosen.months} months from {long.format(chosen.start)}, at {formatMoney(chosen.monthlyPrice)} a month.
        </InfoBox>
        <Checkbox required className="mt-6">
          I’ve read and agree to the renewal terms and the{" "}
          <Link href="/terms" className="font-medium underline underline-offset-4">
            terms &amp; conditions
          </Link>
        </Checkbox>
        <Button type="submit" variant="dark" className="mt-6 w-full justify-center lg:w-auto">
          Confirm renewal
        </Button>
      </AccountCard>
    </form>
  );
}

/** Moving out: why they're leaving, then confirming. */
export function MoveOutPanel() {
  const m = useOpenRenewal();
  if (!m) return null;
  return (
    <div className="flex flex-col gap-6">
      <BackLink href="/account/renewal">Back to your renewal</BackLink>
      <MoveOutForm checkOut={renewalDates(m).checkOut} />
    </div>
  );
}

/** One of the steps after renewing: a number (a tick once done), what to do, and a button when it's their move. */
function Step({
  number,
  title,
  done = false,
  waiting,
  action,
  children,
}: {
  number: number;
  title: string;
  done?: boolean;
  /** What it's waiting on (e.g. our check), shown as a tag under the title. */
  waiting?: string;
  action?: { href: string; label: string; outline?: boolean };
  children: ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className={`flex size-8 shrink-0 items-center justify-center rounded-full font-bold ${done ? "bg-sage text-white" : "bg-cream text-ink"}`}>
        {done ? <Check className="size-4" strokeWidth={3} /> : number}
        {done && <span className="sr-only">Done:</span>}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-bold text-ink">{title}</h3>
        {waiting && (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-cream-dark py-1 pr-3 pl-2 text-sm font-medium text-ink">
            <Clock className="size-4" />
            {waiting}
          </p>
        )}
        <p className={`mt-1 ${text.body}`}>{children}</p>
        {action && (
          <Button href={action.href} variant={action.outline ? "outline" : "dark"} className="mt-4 w-full justify-center lg:w-auto">
            {action.label}
          </Button>
        )}
      </div>
    </li>
  );
}

/** Where the renewal's documents are up to, taken together. */
function documentsProgress(account: Account): DocumentStatus {
  const statuses = requiredDocuments(account).map((k) => documentStatus(account.documents?.[k]));
  return statuses.includes("needed") ? "needed" : statuses.includes("review") ? "review" : "approved";
}

/** The steps after renewing (documents, agreement, voucher), each ticked off as it's done. `here` drops the link to the page it's shown on. */
export function RenewalNextUp({ account, m, here }: { account: Account; m: Membership; here?: "documents" | "agreement" }) {
  const documents = documentsProgress(account);
  return (
    <AccountCard heading="Next up">
      <ol className="flex flex-col gap-6">
        <Step
          number={1}
          done={documents === "approved"}
          title="Upload your documents"
          waiting={documents === "review" ? "Being checked" : undefined}
          action={here === "documents" ? undefined : documents === "needed" ? { href: "/account/renewal/documents", label: "Upload documents" } : documents === "review" ? { href: "/account/renewal/documents", label: "View documents", outline: true } : undefined}
        >
          {documents === "needed"
            ? "We need up-to-date copies of your ID and visa to renew your membership."
            : documents === "review"
              ? "Thanks, we’re checking them now. This usually takes a working day, and we’ll let you know if we need anything else."
              : "All checked, thank you."}
        </Step>
        <Step
          number={2}
          done={Boolean(m.renewal.agreementSignedAt)}
          title="Sign your membership agreement"
          waiting={documents === "review" && !m.renewal.agreementSignedAt ? "Being checked" : undefined}
          action={here === "agreement" ? undefined : documents === "approved" && !m.renewal.agreementSignedAt ? { href: "/account/renewal/agreement", label: "Sign agreement" } : m.renewal.agreementSignedAt ? { href: "/account/renewal/agreement", label: "View agreement", outline: true } : undefined}
        >
          {m.renewal.agreementSignedAt ? "Signed, so your renewal is confirmed." : documents === "approved" ? "It’s ready for you to sign." : "You can sign as soon as we’ve checked your documents."}
        </Step>
        <Step number={3} title={`Get your ${m.renewal.bonus}`}>
          Our thank-you for staying, once your agreement is signed.
        </Step>
      </ol>
    </AccountCard>
  );
}

function RenewalConfirmed({ account, m, request }: { account: Account; m: Membership; request: RenewalRequest }) {
  const documents = documentsProgress(account);
  // Re-checks while documents are being checked, so the steps move on by themselves
  useTick(documents === "review");
  const status = m.renewal.agreementSignedAt
    ? "Confirmed"
    : documents === "approved"
      ? "Ready to sign"
      : documents === "review"
        ? "Being checked"
        : `Requested ${short.format(new Date(request.at))}`;
  return (
    <>
      <SuccessCard heading="Thanks for renewing">
        We’ve emailed you a confirmation and we’re reviewing your renewal. Any questions, email{" "}
        <a href={`mailto:${RENEWALS_EMAIL}`} className="font-medium text-ink underline underline-offset-4">
          {RENEWALS_EMAIL}
        </a>
        .
      </SuccessCard>

      <RenewalNextUp account={account} m={m} />

      <PlanCard
        heading="Your new membership"
        m={m}
        schedule
        status={status}
        plan={{
          months: request.months,
          start: new Date(request.start),
          end: new Date(request.end),
          monthlyPrice: request.monthlyPrice,
        }}
      />
    </>
  );
}

/** Shown once they've told us they're leaving. */
function MovingOut({ m }: { m: Membership }) {
  const { checkOut } = renewalDates(m);
  return (
    <>
      <SuccessCard heading="Move-out confirmed">We’re sad to see you go, but don’t forget, we’d love to have you back any time.</SuccessCard>
      <AccountCard heading="Your check-out" intro={`Your membership ends on ${long.format(checkOut)}. Check-out is by 10:00.`}>
        <Countdown start={new Date(m.checkIn)} label="Until check-out" target={checkOut} passed="Checked out" />
        <p className={`mt-6 ${text.body}`}>
          Changed your mind? Email{" "}
          <a href={`mailto:${RENEWALS_EMAIL}`} className="font-medium text-ink underline underline-offset-4">
            {RENEWALS_EMAIL}
          </a>{" "}
          and we’ll see if your room is still available.
        </p>
      </AccountCard>
    </>
  );
}
