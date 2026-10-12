"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import { ArrowLeft } from "@/components/icons";
import { LogoMark } from "@/components/layout/Logo";
import MobileMenu, { menuLink } from "@/components/layout/MobileMenu";
import { HeaderTitle, useMobileMenu } from "@/components/layout/StickyHeader";
import { signOut, useAccount } from "@/lib/account";
import { accountTabs, type AccountTab } from "./tabs";

/**
 * The account area's header content (inside Nav): the logo and "Back to site" as one link home, its
 * name, and sign out. Signed in on mobile, it's the logo, the current tab's name and a menu of the
 * tabs instead.
 */
export default function AccountHeader() {
  const account = useAccount()?.account;
  const pathname = usePathname();
  const tabs = account ? accountTabs(account, pathname) : [];

  return (
    <>
      {/* One link, so the logo goes back to the site too. Named by its text, which is hidden signed in on mobile */}
      <Link href="/" aria-label="Back to site" className="flex shrink-0 items-center hover:opacity-70">
        <LogoMark variant="icon" />
        <span className={`ml-6 flex items-center gap-2 text-base font-medium ${account ? "max-lg:hidden" : ""}`}>
          <ArrowLeft />
          <span>
            Back<span className="max-sm:hidden"> to site</span>
          </span>
        </span>
      </Link>

      {account && (
        <>
          <HeaderTitle title={tabs.find((tab) => tab.current)?.label} />
          <div className="ml-auto lg:hidden">
            <MobileMenu alert={tabs.some((tab) => tab.unread) ? "new support reply" : undefined} footer={<SignOut className="w-full justify-center" />}>
              <AccountLinks name={account.firstName} email={account.email} tabs={tabs} />
            </MobileMenu>
          </div>
        </>
      )}

      {/* Sign out is on the right */}
      <div className={`ml-6 flex-1 items-center gap-6 text-base font-medium ${account ? "hidden lg:flex" : "flex"}`}>
        <p className="border-l border-white/20 pl-6 font-bold max-sm:hidden">Your account</p>
        {/* -mr-3: the dock pill runs 24px past the content, so this keeps an even 12px gap to its edge */}
        {account && <SignOut compact className="-mr-3 ml-auto" />}
      </div>
    </>
  );
}

function SignOut({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  const { setOpen } = useMobileMenu();
  return (
    <Button
      variant="light"
      compact={compact}
      onClick={() => {
        setOpen(false);
        signOut();
      }}
      className={className}
    >
      Sign out
    </Button>
  );
}

/** The mobile menu's content: who's signed in, the account's tabs, then back to the site. */
function AccountLinks({ name, email, tabs }: { name: string; email: string; tabs: AccountTab[] }) {
  const { setOpen } = useMobileMenu();
  const close = () => setOpen(false);
  return (
    <nav aria-label="Account" className="p-4">
      <div className="px-6 pt-4 pb-4">
        <p className="text-3xl font-bold leading-heading">Hi {name}</p>
        <p className="mt-1 truncate text-base text-ash">{email}</p>
      </div>
      <ul>
        {tabs.map((tab) => (
          <li key={tab.href}>
            <Link href={tab.href} onClick={close} aria-current={tab.current ? "page" : undefined} className={menuLink(tab.current)}>
              {tab.label}
              {tab.unread && (
                <span className="ml-2 size-2 rounded-full bg-alert">
                  <span className="sr-only">(new reply)</span>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4 border-t border-white/10 pt-4">
        <Link href="/" onClick={close} className={`${menuLink(false)} text-ash`}>
          <ArrowLeft className="mr-3" />
          Back to site
        </Link>
      </div>
    </nav>
  );
}
