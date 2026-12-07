"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export type SelectOption<V extends string> = {
  value: V;
  label: string;
  /** One short line under the label, explaining what picking it does. */
  hint?: string;
};

type SelectProps<V extends string> = {
  /** id of the visible label element, so the button and list are named by it. */
  labelId: string;
  value: V;
  options: readonly SelectOption<V>[];
  onChange: (value: V) => void;
  disabled?: boolean;
};

/**
 * A listbox in the site's pill style, replacing the native <select> (whose popup the
 * browser draws and cannot be styled), following the select-only combobox pattern. Keyboard: arrows/Home/End move, Enter or Space
 * picks, Escape or Tab closes. Focus stays on the button; the active option is announced
 * through aria-activedescendant.
 */
export function Select<V extends string>({ labelId, value, options, onChange, disabled = false }: SelectProps<V>) {
  const baseId = useId();
  const buttonId = `${baseId}-button`;
  const listId = `${baseId}-list`;
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  const openList = () => {
    setActiveIndex(selectedIndex);
    setOpen(true);
  };

  const pick = (index: number) => {
    const option = options[index];
    if (option) onChange(option.value);
    setOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        openList();
      }
      return;
    }
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((i) => Math.min(last, i + 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((i) => Math.max(0, i - 1));
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(last);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        pick(activeIndex);
        break;
      case "Escape":
        event.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        id={buttonId}
        type="button"
        disabled={disabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-labelledby={`${labelId} ${buttonId}`}
        aria-activedescendant={open ? `${listId}-${activeIndex}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={handleKeyDown}
        className="flex w-full items-center justify-between gap-3 rounded-full bg-plane-cream dark:inset-ring dark:inset-ring-border px-4 py-2.5 text-left font-sans text-sm text-foreground transition-colors enabled:hover:bg-page focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="truncate">{selected?.label}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`h-4 w-4 shrink-0 text-foreground/65 motion-safe:transition-transform motion-safe:duration-200 ${open ? "motion-safe:rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-labelledby={labelId}
          className="animate-menu-pop absolute inset-x-0 top-full z-20 mt-2 space-y-1 rounded-card bg-plane-paper p-1.5 ring-1 ring-border"
          style={{ transformOrigin: "top center" }}
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            return (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={isSelected}
                onPointerMove={() => setActiveIndex(index)}
                // Keep focus on the button while clicking an option.
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(index)}
                className={`flex cursor-pointer items-start justify-between gap-3 rounded-[0.875rem] px-3.5 py-2.5 text-sm ${index === activeIndex ? "bg-plane-cream" : ""}`}
              >
                <span className="min-w-0">
                  <span className={`block ${isSelected ? "font-medium" : ""}`}>{option.label}</span>
                  {option.hint && <span className="mt-0.5 block text-xs leading-relaxed text-foreground/65">{option.hint}</span>}
                </span>
                {isSelected && (
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" className="mt-0.5 h-4 w-4 shrink-0 text-accent-verified">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
