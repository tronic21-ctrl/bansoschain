import Link from "next/link";
import { ArrowIcon } from "./ArrowIcon";

type ArrowCircleLinkProps = {
  href: string;
  children: React.ReactNode;
  size?: "md" | "lg";
  /** "dark" sits on light backgrounds; "light" on the dark footer and ribbon. */
  tone?: "dark" | "light";
  onClick?: () => void;
};

const SIZE = {
  md: { link: "gap-2.5 py-1 pl-4 pr-1 text-sm", circle: "h-8 w-8", icon: "h-4 w-4" },
  lg: { link: "gap-4 py-1.5 pl-6 pr-1.5 text-base", circle: "h-11 w-11", icon: "h-5 w-5" },
};

const TONE = {
  dark: { link: "bg-foreground text-background hover:bg-foreground/90", circle: "bg-background text-foreground" },
  light: { link: "bg-background text-foreground hover:bg-surface", circle: "bg-foreground text-background" },
};

/** Pill call-to-action with an arrow inside a circle. */
export function ArrowCircleLink({ href, children, size = "md", tone = "dark", onClick }: ArrowCircleLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex shrink-0 items-center rounded-full font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified ${SIZE[size].link} ${TONE[tone].link}`}
    >
      <span>{children}</span>
      <span className={`flex items-center justify-center rounded-full ${SIZE[size].circle} ${TONE[tone].circle}`}>
        <ArrowIcon className={`${SIZE[size].icon} transition-transform motion-safe:group-hover:translate-x-0.5`} />
      </span>
    </Link>
  );
}
