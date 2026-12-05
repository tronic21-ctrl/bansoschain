import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin/AdminPanel";
import { text } from "@/lib/i18n/text";

export const metadata: Metadata = {
  title: { absolute: text.id.meta.adminTitle },
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminPanel />;
}
