"use client";

import type { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { useReadContract } from "wagmi";
import { beneficiaryRegistryAbi } from "@/lib/abi";
import { STATUS_PILL, type AuditRow } from "@/lib/audit";
import { bscscanAddress, REGISTRY } from "@/lib/contracts";
import { formatTimestamp, shortenHex } from "@/lib/format";
import { LOCALE, text, type Language } from "@/lib/i18n/text";
import { maskName, proofLabel } from "@/lib/mask";
import { PROOF_URL_OVERRIDES } from "@/lib/proof-overrides";
import { CopyButton } from "@/components/ui/CopyButton";
import { ExplorerLink } from "@/components/ui/ExplorerLink";
import { DisburseAction } from "./DisburseAction";
import { DisputeForm } from "./DisputeForm";
import { TimelineItem, type TimelineTone } from "./TimelineItem";

type DetailPanelProps = {
  row: AuditRow;
  onClose: () => void;
  lang: Language;
};

type TimelineEntry = {
  key: string;
  at: number;
  label: string;
  txHash: string | null;
  tone?: TimelineTone;
  linkLabel?: string;
  body?: ReactNode;
};

/** Every recorded step for one application, oldest first. */
function timelineFor(row: AuditRow, lang: Language): TimelineEntry[] {
  const t = text[lang];
  const entries: TimelineEntry[] = [{ key: "submitted", at: row.registeredAt, label: t.detail.submitted, txHash: row.registeredTxHash }];
  if (row.approvedAt) entries.push({ key: "approved", at: row.approvedAt, label: t.detail.approved, txHash: row.approvedTxHash });
  row.suspensions.forEach((s, i) => {
    entries.push({ key: `suspended-${i}`, at: s.suspendedAt, label: t.detail.suspended, txHash: s.suspendedTxHash, tone: "warning" });
    if (s.restoredAt) entries.push({ key: `restored-${i}`, at: s.restoredAt, label: t.detail.restored, txHash: s.restoredTxHash });
  });
  row.disputes.forEach((d, i) =>
    entries.push({
      key: `objection-${i}`,
      at: d.timestamp,
      label: `${t.detail.objection} ${i + 1}`,
      txHash: d.txHash,
      tone: "reject",
      linkLabel: t.common.verifyOnBscScan,
      body: (
        <>
          <p>{d.alasanURI}</p>
          <p className="text-xs text-foreground/65">{t.detail.by} {shortenHex(d.pelapor)}</p>
        </>
      ),
    }),
  );
  if (row.disbursedAt) entries.push({ key: "disbursed", at: row.disbursedAt, label: t.detail.disbursed, txHash: row.disbursedTxHash });
  return entries.sort((a, b) => a.at - b.at);
}

export function DetailPanel({ row, onClose, lang }: DetailPanelProps) {
  const t = text[lang];
  const { data: onchain } = useReadContract({
    address: REGISTRY,
    abi: beneficiaryRegistryAbi,
    functionName: "beneficiaries",
    args: [row.idHash],
  });

  const onchainMetadataURI = onchain?.[4] as string | undefined;
  const metadataURI = PROOF_URL_OVERRIDES[row.idHash] ?? onchainMetadataURI;

  const { data: proof } = useQuery({
    queryKey: ["proof", metadataURI],
    queryFn: async () => {
      const res = await fetch(`/api/proof?url=${encodeURIComponent(metadataURI!)}`);
      const json = await res.json();
      return json.content as string;
    },
    enabled: Boolean(metadataURI),
  });

  const labelCls = "block text-xs text-foreground/65 sm:inline sm:text-sm sm:text-foreground/70";

  return (
    <section aria-labelledby="detail-title" className="space-y-6 rounded-panel bg-plane-paper p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_PILL[row.status]}`}>
            {t.status[row.status]}
          </span>
          <h2 id="detail-title" tabIndex={-1} className="text-title outline-none">
            {t.detail.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 rounded-full bg-plane-cream px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-page dark:inset-ring dark:inset-ring-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified"
        >
          {t.common.close}
        </button>
      </div>

      <div className="space-y-1.5 break-all text-xs text-foreground/70 sm:text-sm">
        <div>
          <span className={labelCls}>ID Hash:</span> {row.idHash}
          <CopyButton value={row.idHash} what="ID Hash" lang={lang} />
        </div>
        {onchain?.[1] && (
          <div>
            <span className={labelCls}>Wallet:</span> {onchain[1]}
            <CopyButton value={String(onchain[1])} what="Wallet" lang={lang} />
            <ExplorerLink href={bscscanAddress(onchain[1])} lang={lang} />
          </div>
        )}
      </div>

      {proof && (
        <div className="min-w-0 space-y-3 rounded-card bg-plane-cream p-4 sm:space-y-1.5 sm:p-5">
          <div className="mb-2 font-mono text-label uppercase text-foreground/65">{t.detail.applicationData}</div>
          {proof
            .split("\n")
            .filter(Boolean)
            .map((line: string, i: number) => {
              const colonIdx = line.indexOf(":");
              if (colonIdx > 0 && colonIdx < 25) {
                const key = line.slice(0, colonIdx).trim();
                const value = line.slice(colonIdx + 1).trim();
                return (
                  <div key={i} className="flex flex-col items-start gap-0 text-sm leading-relaxed sm:flex-row sm:gap-2">
                    <span className="text-xs text-foreground/65 sm:w-[140px] sm:shrink-0 sm:text-sm sm:text-foreground/80">{proofLabel(key, t)}:</span>
                    <span className="min-w-0 break-words text-foreground">{key === "Nama" ? maskName(value) : value}</span>
                  </div>
                );
              }
              return <div key={i} className="text-sm leading-relaxed text-foreground">{line}</div>;
            })}
        </div>
      )}

      <ol className="ml-1.5 space-y-4 border-l border-border text-sm">
        {timelineFor(row, lang).map((entry) => (
          <TimelineItem
            key={entry.key}
            label={entry.label}
            date={formatTimestamp(entry.at, LOCALE[lang])}
            txHash={entry.txHash}
            tone={entry.tone}
            linkLabel={entry.linkLabel}
            lang={lang}
          >
            {entry.body}
          </TimelineItem>
        ))}
      </ol>

      <div className="space-y-5 border-t border-border pt-5">
        <h3 className="font-mono text-label uppercase text-foreground/65">{t.detail.actions}</h3>
        <DisburseAction row={row} lang={lang} />
        <DisputeForm row={row} lang={lang} />
      </div>
    </section>
  );
}
