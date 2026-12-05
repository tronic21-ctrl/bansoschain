import type { Metadata } from "next";
import { AuditDashboard } from "@/components/audit/AuditDashboard";
import { text } from "@/lib/i18n/text";

export const metadata: Metadata = {
  title: { absolute: text.id.meta.auditTitle },
};

export default function AuditPage() {
  return <AuditDashboard />;
}
