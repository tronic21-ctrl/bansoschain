/** Shared field styles for the admin forms: cream pill inputs, like the search box on /audit. */
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified";

export const inputCls = `w-full rounded-full bg-plane-cream dark:inset-ring dark:inset-ring-border px-4 py-2.5 font-mono text-sm text-foreground placeholder:text-foreground/65 aria-invalid:ring-1 aria-invalid:ring-accent-rejected ${focusRing}`;
export const textareaCls = `w-full resize-y break-all rounded-card bg-plane-cream dark:inset-ring dark:inset-ring-border px-4 py-3 font-mono text-sm text-foreground placeholder:text-foreground/65 ${focusRing}`;
export const labelCls = "mb-1.5 block text-sm font-medium text-foreground";
export const hintCls = "mt-1.5 text-xs leading-relaxed text-foreground/65";
export const cardCls = "space-y-5 rounded-panel bg-plane-paper p-5 sm:p-7";
