"use client";

import Image from "next/image";
import { useTheme } from "@/lib/useTheme";

type ThemeLogoProps = {
  /** The plane behind the logo: paper stays light in the light theme, ink stays dark. */
  on: "paper" | "ink";
  className: string;
  priority?: boolean;
};

/**
 * Both wordmarks are in the HTML and CSS shows the one that fits the theme, so the server
 * render is right before hydration. Only the visible copy carries the alt text; the other is
 * hidden from assistive technology as well.
 */
export function ThemeLogo({ on, className, priority }: ThemeLogoProps) {
  const theme = useTheme();
  // On paper, the light theme needs the dark-ink wordmark (logo-wordmark-light.svg); the ink
  // plane turns cream in the dark theme, so there the choice flips.
  const lightThemeSrc = on === "paper" ? "/logo-wordmark-light.svg" : "/logo-wordmark-dark.svg";
  const darkThemeSrc = on === "paper" ? "/logo-wordmark-dark.svg" : "/logo-wordmark-light.svg";
  const copies = [
    { src: lightThemeSrc, shownIn: "light", display: "dark:hidden" },
    { src: darkThemeSrc, shownIn: "dark", display: "hidden dark:block" },
  ] as const;
  return copies.map(({ src, shownIn, display }) => {
    const visible = theme === shownIn;
    return (
      <Image
        key={shownIn}
        src={src}
        alt={visible ? "BanSOSChain" : ""}
        aria-hidden={visible ? undefined : true}
        width={340}
        height={84}
        priority={priority}
        className={`${className} ${display}`}
      />
    );
  });
}
