import type { AuditTrailData } from "./graphql";

export type DisplayStatus =
  | "menunggu_verifikasi"
  | "ditolak"
  | "disuspend"
  | "disetujui_masa_sanggah"
  | "siap_cair"
  | "dicairkan";

export type DisputeRecord = {
  pelapor: string;
  alasanURI: string;
  timestamp: number;
  txHash: string;
};

/** A StatusDiperbarui event, as kept in the snapshot (see lib/onchain-snapshot.ts). */
export type StatusEvent = {
  idHash: string;
  status: string;
  timestamp: string;
  txHash: string;
};

/** One suspension by a verifier, and when (if ever) it was lifted. */
export type Suspension = {
  suspendedAt: number;
  suspendedTxHash: string;
  restoredAt: number | null;
  restoredTxHash: string | null;
};

export type AuditRow = {
  idHash: `0x${string}`;
  programId: `0x${string}` | null;
  registeredBy: string;
  status: DisplayStatus;
  amountPerBeneficiary: string | null;
  registeredAt: number;
  registeredTxHash: string;
  approvedAt: number | null;
  approvedTxHash: string | null;
  disbursedAt: number | null;
  disbursedTxHash: string | null;
  disputes: DisputeRecord[];
  suspensions: Suspension[];
};

const GRACE_PERIOD_SECONDS = 24 * 60 * 60;

function suspensionsFrom(events: StatusEvent[]): Map<string, Suspension[]> {
  const byIdHash = new Map<string, Suspension[]>();
  const sorted = [...events].sort((a, b) => Number(a.timestamp) - Number(b.timestamp));
  for (const event of sorted) {
    const list = byIdHash.get(event.idHash) ?? [];
    const last = list.at(-1);
    if (event.status === "Suspended") {
      list.push({ suspendedAt: Number(event.timestamp), suspendedTxHash: event.txHash, restoredAt: null, restoredTxHash: null });
    } else if (last && last.restoredAt === null) {
      last.restoredAt = Number(event.timestamp);
      last.restoredTxHash = event.txHash;
    }
    byIdHash.set(event.idHash, list);
  }
  return byIdHash;
}

export function buildAuditRows(data: AuditTrailData, statusEvents: StatusEvent[] = []): AuditRow[] {
  const suspensionsByIdHash = suspensionsFrom(statusEvents);
  const programById = new Map(data.programss.items.map((p) => [p.programId, p]));
  const approvalByIdHash = new Map(data.approvalss.items.map((a) => [a.idHash, a]));
  const disbursementByIdHash = new Map(data.disbursementss.items.map((d) => [d.idHash, d]));

  const disputesByIdHash = new Map<string, DisputeRecord[]>();
  for (const d of data.disputess.items) {
    const list = disputesByIdHash.get(d.idHash) ?? [];
    list.push({ pelapor: d.pelapor, alasanURI: d.alasanURI, timestamp: Number(d.timestamp), txHash: d.txHash });
    disputesByIdHash.set(d.idHash, list);
  }

  const now = Math.floor(Date.now() / 1000);

  return data.beneficiariess.items.map((b) => {
    const approval = approvalByIdHash.get(b.idHash);
    const disbursement = disbursementByIdHash.get(b.idHash);
    const program = approval ? programById.get(approval.programId) : undefined;

    let status: DisplayStatus = "menunggu_verifikasi";
    if (b.status === "Rejected") {
      status = "ditolak";
    } else if (b.status === "Suspended") {
      status = "disuspend";
    } else if (disbursement) {
      status = "dicairkan";
    } else if (approval) {
      status = now - Number(approval.approvedAt) >= GRACE_PERIOD_SECONDS ? "siap_cair" : "disetujui_masa_sanggah";
    }

    return {
      idHash: b.idHash as `0x${string}`,
      programId: (approval?.programId ?? null) as `0x${string}` | null,
      registeredBy: b.registeredBy,
      status,
      amountPerBeneficiary: program?.amountPerBeneficiary ?? null,
      registeredAt: Number(b.registeredAt),
      registeredTxHash: b.txHash,
      approvedAt: approval ? Number(approval.approvedAt) : null,
      approvedTxHash: approval?.txHash ?? null,
      disbursedAt: disbursement ? Number(disbursement.timestamp) : null,
      disbursedTxHash: disbursement?.txHash ?? null,
      disputes: disputesByIdHash.get(b.idHash) ?? [],
      suspensions: suspensionsByIdHash.get(b.idHash) ?? [],
    };
  });
}

/** Pill colours per status. Final outcomes are solid; states still in progress are tinted. */
export const STATUS_PILL: Record<DisplayStatus, string> = {
  menunggu_verifikasi: "bg-plane-cream text-foreground/75",
  disetujui_masa_sanggah: "bg-accent-warning/10 text-accent-warning",
  siap_cair: "bg-accent-verified/10 text-accent-verified",
  dicairkan: "bg-accent-verified text-background",
  ditolak: "bg-accent-rejected text-background",
  disuspend: "bg-accent-warning text-background",
};
