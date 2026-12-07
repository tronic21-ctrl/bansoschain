import type { Metadata } from "next";
import { headers } from "next/headers";
import ContextProvider from "@/context";
import { text } from "@/lib/i18n/text";
import { SITE_URL } from "@/lib/links";
import { themeInitScript } from "@/lib/theme";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

// The language toggle lives in localStorage, so the server can only render one
// language. Metadata is Indonesian (matching <html lang="id">); the client swaps
// the tab title when someone picks English.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: text.id.meta.homeTitle,
  description: text.id.meta.homeDescription,
  openGraph: {
    title: text.id.meta.homeTitle,
    description: text.id.meta.homeDescription,
    url: SITE_URL,
    siteName: "BanSOSChain",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const cookies = headersList.get("cookie");

  return (
    // data-theme is set by the inline script before React hydrates, so the server HTML cannot
    // match it; suppressHydrationWarning covers only the attributes of <html> itself.
    <html lang="id" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <ContextProvider cookies={cookies}>{children}</ContextProvider>
      </body>
    </html>
  );
}
