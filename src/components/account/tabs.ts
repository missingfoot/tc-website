import { hasMovedIn, type Account } from "@/lib/account";

/** The account's sections: the desktop sidebar and the mobile account menu. */
const tabs = [
  { href: "/account/move-in", label: "Moving in" },
  { href: "/account", label: "Membership" },
  { href: "/account/renewal", label: "Renewal" },
  { href: "/account/documents", label: "Documents" },
  { href: "/account/info", label: "Good to know" },
  { href: "/account/referrals", label: "Referrals" },
  { href: "/account/support", label: "Support" },
  { href: "/account/details", label: "Your details" },
  { href: "/account/communication", label: "Communication" },
];

export type AccountTab = { href: string; label: string; current: boolean; unread: boolean };

/** The tabs this member sees, which one is current, and whether Support has a new reply. */
export function accountTabs(account: Account, pathname: string): AccountTab[] {
  // Before check-in: Moving in, and no Renewal yet; afterwards the other way round
  const movedIn = !account.membership || hasMovedIn(account.membership);
  const unreadTickets = account.tickets.some((t) => t.unread);
  return tabs
    .filter((tab) => (tab.href === "/account/move-in" ? !movedIn : tab.href === "/account/renewal" ? movedIn : true))
    .map((tab) => ({
      ...tab,
      // A tab stays selected on its sub-pages (e.g. Renewal → Moving out)
      // The Direct Debit, condition report and room change pages belong to Membership
      current:
        pathname === tab.href ||
        (tab.href !== "/account" && pathname.startsWith(`${tab.href}/`)) ||
        (tab.href === "/account" && ["/account/direct-debit", "/account/condition-report", "/account/room-change"].includes(pathname)),
      unread: tab.href === "/account/support" && unreadTickets,
    }));
}
