import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";
import { text } from "@/lib/i18n/text";

export const metadata: Metadata = {
  title: { absolute: text.id.meta.homeTitle },
};

export default function Home() {
  return <LandingPage />;
}
