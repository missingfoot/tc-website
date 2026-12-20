"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { RoomPrice } from "@/lib/types";
import Dropdown from "@/components/ui/Dropdown";

type Unit = "week" | "month";

const PricingContext = createContext<{
  months: number;
  setMonths: (months: number) => void;
  unit: Unit;
  setUnit: (unit: Unit) => void;
} | null>(null);

/** Shares the chosen membership length and unit between the control and the room cards' prices. */
export function RoomPricingProvider({ lengths, children }: { lengths: number[]; children: ReactNode }) {
  const [months, setMonths] = useState(Math.max(...lengths));
  const [unit, setUnit] = useState<Unit>("week");
  return <PricingContext.Provider value={{ months, setMonths, unit, setUnit }}>{children}</PricingContext.Provider>;
}

/** Membership length picker and a weekly/monthly switch, above the room cards. */
export function RoomPricingControl({ lengths }: { lengths: number[] }) {
  const pricing = useContext(PricingContext);
  if (!pricing) return null;
  const { months, setMonths, unit, setUnit } = pricing;

  return (
    // The switch on the left, the length on the right. Desktop: two separate pills across the cards' width.
    // Mobile: one slim white pill holding both, with a shadow so it stands out while it floats over the cards
    <div className="flex w-full items-center justify-between max-md:rounded-full max-md:bg-white max-md:p-2 max-md:shadow-lg max-md:shadow-black/15 max-md:ring-1 max-md:ring-ink/5">
      {/* Weekly or monthly prices */}
      <div role="radiogroup" aria-label="Show prices" className="flex h-10 rounded-full bg-white md:h-12 md:p-1">
        {(["week", "month"] as const).map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={unit === option}
            onClick={() => setUnit(option)}
            className={`flex-1 rounded-full px-2.5 min-[360px]:px-4 md:min-w-28 md:px-5 text-base font-medium transition-colors ${unit === option ? "bg-ink text-white" : "text-ink hover:bg-cream"}`}
          >
            {option === "week" ? "Weekly" : "Monthly"}
          </button>
        ))}
      </div>

      {/* The label beside the dropdown on desktop; the dropdown has the same name for screen readers */}
      <div className="flex items-center md:gap-8">
        <span aria-hidden="true" className="text-base font-medium whitespace-nowrap text-ink max-md:hidden">
          Membership length
        </span>
        <Dropdown
          label="Membership length"
          value={months}
          options={lengths.map((m) => ({ value: m, label: `${m} months` }))}
          onChange={setMonths}
          className="h-10 bg-white pr-1 pl-2 min-[360px]:pr-2 min-[360px]:pl-3 md:h-12 md:gap-4 md:pr-4 md:pl-5"
        />
      </div>
    </div>
  );
}

const pounds = (amount: number) => `£${amount.toLocaleString("en-GB")}`;

/** A room's price for the chosen length and unit; `fallback` outside a provider (or for a length it doesn't have). */
export function RoomPriceLabel({ prices, fallback }: { prices: RoomPrice[]; fallback: string }) {
  const pricing = useContext(PricingContext);
  const price = pricing && prices.find((p) => p.months === pricing.months);
  if (!pricing || !price) return <>{fallback}</>;
  return <>{pricing.unit === "week" ? `${pounds(price.weekly)} per week` : `${pounds(price.monthly)} per month`}</>;
}
