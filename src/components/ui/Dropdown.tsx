"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown } from "@/components/icons";

type DropdownProps<T extends string | number> = {
  /** Accessible name, e.g. "Membership length". */
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  /** Classes for the button, e.g. its height and padding. */
  className?: string;
};

/**
 * A pill that opens a list of choices in a floating card, in place of the browser's own menu. Works
 * like a native select: arrow keys, Home, End, Enter and Escape, with focus staying on the button.
 * For form fields use `Select`, which submits with the form. Give its container a z-index, so the
 * card opens over what follows.
 */
export default function Dropdown<T extends string | number>({ label, value, options, onChange, className = "" }: DropdownProps<T>) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const selected = Math.max(0, options.findIndex((o) => o.value === value));
  // The option the arrow keys are on
  const [active, setActive] = useState(selected);

  const show = () => {
    setActive(selected);
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = options.length - 1;
    if (!open) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return; // Enter and Space click the button
      e.preventDefault();
      show();
      return;
    }
    const moves: Record<string, number> = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), Home: 0, End: last };
    if (e.key in moves) setActive(moves[e.key]);
    else if (e.key === "Enter" || e.key === " ") pick(active);
    else if (e.key === "Escape") setOpen(false);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={ref} className="relative" onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node) && setOpen(false)}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`flex items-center justify-between gap-2 rounded-full text-base font-medium whitespace-nowrap text-ink transition-colors ${className}`}
      >
        {options[selected].label}
        <ChevronDown className={`transition-transform duration-300 ease-smooth motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
      </button>

      <ul
        id={`${id}-list`}
        role="listbox"
        aria-label={label}
        // Keeps focus on the button while choosing
        onPointerDown={(e) => e.preventDefault()}
        onMouseDown={(e) => e.preventDefault()}
        className={`absolute top-full right-0 mt-4 w-max min-w-full origin-top-right rounded-2xl bg-white p-2 shadow-2xl ring-1 shadow-ink/25 ring-ink/5 duration-200 ease-smooth motion-reduce:transition-none ${
          open ? "visible scale-100 opacity-100 transition-[opacity,scale]" : "invisible scale-95 opacity-0 transition-[opacity,scale,visibility]"
        }`}
      >
        {options.map((option, i) => (
          <li
            key={option.value}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === selected}
            onClick={() => pick(i)}
            onPointerMove={() => setActive(i)}
            className={`flex h-12 cursor-pointer items-center justify-between gap-8 rounded-xl px-4 text-base font-medium text-ink ${i === active ? "bg-cream" : ""}`}
          >
            {option.label}
            <Check className={`size-5 ${i === selected ? "" : "invisible"}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
