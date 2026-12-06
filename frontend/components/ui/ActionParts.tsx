import type { ReactNode } from "react";

/** Pill for transaction buttons (audit detail panel, admin forms). Disabled buttons turn into a quiet cream pill. */
export const actionPill =
  "inline-flex items-center justify-center rounded-full px-5 py-2.5 font-sans text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified disabled:bg-plane-cream disabled:text-foreground/55";

type ReasonLineProps = {
  id: string;
  children: ReactNode;
  /** When set, a small Connect button follows the reason. */
  connectLabel?: string;
  onConnect?: () => void;
};

/** Says why the action above it is unavailable. Linked to the button with aria-describedby. */
export function ReasonLine({ id, children, connectLabel, onConnect }: ReasonLineProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <p id={id} className="text-xs leading-relaxed text-foreground/70 sm:text-sm">
        {children}
      </p>
      {connectLabel && (
        <button
          type="button"
          onClick={onConnect}
          className="rounded-full bg-plane-ink px-3.5 py-1.5 text-xs font-medium text-background transition-colors hover:bg-plane-ink/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified"
        >
          {connectLabel}
        </button>
      )}
    </div>
  );
}
