"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import { dismissRenewalReminder, renewalDates, useAccount } from "@/lib/account";
import { accountTabs } from "./tabs";

/**
 * The signed-in account area: a sidebar of tabs on desktop (on mobile they're in the header's
 * menu: see AccountHeader), a renewal reminder when one's due, and the tab's content. Signed-out visitors are sent
 * to sign in, then brought back here.
 */
export default function AccountShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const state = useAccount();
  const account = state?.account;

  useEffect(() => {
    if (state && !state.account) router.replace(`/account/sign-in?next=${encodeURIComponent(pathname)}`);
  }, [state, pathname, router]);

  // Before the browser's storage is read, or while redirecting
  if (!account) return <div className="min-h-[60vh]" />;

  const renewal = account.membership && renewalDates(account.membership);
  const tabs = accountTabs(account, pathname);
  const showReminder = renewal?.due && !account.renewalReminderDismissed && !pathname.startsWith("/account/renewal");

  return (
    // grid-cols-1 (minmax(0, 1fr)) and min-w-0: wide content (e.g. tables) mustn't widen the page on mobile
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12">
      {/* Pages' headings are their cards' (h2s), so this names the page for screen readers */}
      <h1 className="sr-only">{tabs.find((tab) => tab.current)?.label ?? "Your account"}</h1>

      {/* Desktop only (on mobile the tabs are in the header's menu). It stays in view, below the
          header, while the tab's content scrolls. */}
      <nav aria-label="Account" className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
        {/* Pulled out by the links' padding, so their text lines up with the page's edge and the highlight extends past it */}
        <ul className="-mx-4 flex flex-col gap-1">
          {tabs.map((tab) => (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={tab.current ? "page" : undefined}
                className={`flex items-center gap-2 rounded-xl px-4 py-3 text-base font-medium whitespace-nowrap transition-colors ${
                  tab.current ? "bg-ink text-white" : "text-ink hover:bg-cream-dark"
                }`}
              >
                {tab.label}
                {tab.unread && (
                  <span className="size-2 rounded-full bg-alert">
                    <span className="sr-only">(new reply)</span>
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex min-w-0 flex-col gap-6">
        {showReminder && renewal && (
          <div className="flex flex-col gap-4 rounded-2xl bg-ink p-6 text-white lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xl font-bold">Your membership renewal is due</p>
              <p className="mt-1 text-white/80">
                Renew by {renewal.renewBy.toLocaleDateString("en-GB", { day: "numeric", month: "long" })} to keep your room.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/account/renewal" variant="light" arrow className="justify-center">
                Next steps
              </Button>
              <Button variant="glass" onClick={dismissRenewalReminder} className="justify-center">
                Not now
              </Button>
            </div>
          </div>
        )}

        {children}

      </div>
    </div>
  );
}
