"use client";

import { useQuery } from "@tanstack/react-query";
import { useReadContract } from "wagmi";
import { beneficiaryRegistryAbi } from "@/lib/abi";
import type { AuditRow } from "@/lib/audit";
import { bscscanAddress, REGISTRY } from "@/lib/contracts";
import { formatTimestamp, shortenHex } from "@/lib/format";
import type { IndexerSource } from "@/lib/graphql";
import { text, type Language } from "@/lib/i18n/text";
import { maskName, proofLabel } from "@/lib/mask";
import { PROOF_URL_OVERRIDES } from "@/lib/proof-overrides";
import { CopyButton } from "@/components/ui/CopyButton";
import { ExplorerLink } from "@/components/ui/ExplorerLink";
import { DisburseAction } from "./DisburseAction";
import { DisputeForm } from "./DisputeForm";
import { TimelineItem } from "./TimelineItem";

type DetailPanelProps = {
  row: AuditRow;
  onClose: () => void;
  lang: Language;
  source: IndexerSource;
};

export function DetailPanel({ row, onClose, lang, source }: DetailPanelProps) {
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

  const canDisburse = row.status === "siap_cair" && row.programId;

  return (
    <div className="border border-border bg-surface p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-sans text-xl">{t.detail.title}</h2>
        <button onClick={onClose} className="text-sm text-foreground/50 hover:text-foreground">
          {t.common.close}
        </button>
      </div>

      <div className="space-y-1 text-xs text-foreground/70 break-all sm:text-sm">
        <div><span className="block text-xs text-foreground/60 sm:inline sm:text-sm sm:text-foreground/70">ID Hash:</span> {row.idHash}<CopyButton value={row.idHash} what="ID Hash" lang={lang} /></div>
        {onchain?.[1] && <div><span className="block text-xs text-foreground/60 sm:inline sm:text-sm sm:text-foreground/70">Wallet:</span> {onchain[1]}<CopyButton value={String(onchain[1])} what="Wallet" lang={lang} /><ExplorerLink href={bscscanAddress(onchain[1])} lang={lang} /></div>}
      </div>

      {proof && (
        <div className="min-w-0 border border-border bg-background p-4 space-y-3 sm:space-y-1.5">
          <div className="text-[11px] font-mono text-foreground/40 uppercase tracking-wider mb-2">
            {t.detail.applicationData}
          </div>
          {proof.split('\n').filter(Boolean).map((line: string, i: number) => {
            const colonIdx = line.indexOf(':');
            if (colonIdx > 0 && colonIdx < 25) {
              const key = line.slice(0, colonIdx).trim();
              const value = line.slice(colonIdx + 1).trim();
              return (
                <div key={i} className="flex flex-col items-start gap-0 text-sm leading-relaxed sm:flex-row sm:gap-2">
                  <span className="text-xs text-foreground/60 sm:w-[140px] sm:shrink-0 sm:text-sm sm:text-foreground/80">{proofLabel(key, t)}:</span>
                  <span className="min-w-0 break-words text-foreground">{key === "Nama" ? maskName(value) : value}</span>
                </div>
              );
            }
            return <div key={i} className="text-sm text-foreground leading-relaxed">{line}</div>;
          })}
        </div>
      )}

      <ol className="ml-1 space-y-4 border-l border-border text-sm">
        <TimelineItem
          label={t.detail.submitted}
          date={source === "live" && onchain?.[5] ? formatTimestamp(Number(onchain[5])) : undefined}
          txHash={row.registeredTxHash}
          lang={lang}
        />
        {row.approvedAt && (
          <TimelineItem
            label={t.detail.approved}
            date={formatTimestamp(row.approvedAt)}
            txHash={row.approvedTxHash}
            lang={lang}
          />
        )}
        {row.disbursedAt && (
          <TimelineItem
            label={t.detail.disbursed}
            date={formatTimestamp(row.disbursedAt)}
            txHash={row.disbursedTxHash}
            lang={lang}
          />
        )}
        {row.disputes.map((d, i) => (
          <TimelineItem
            key={i}
            tone="reject"
            label={`${t.detail.objection} ${i + 1}`}
            date={formatTimestamp(d.timestamp)}
            txHash={d.txHash}
            linkLabel={t.common.verifyOnBscScan}
            lang={lang}
          >
            <p>{d.alasanURI}</p>
            <p className="text-xs text-foreground/60">{t.detail.by} {shortenHex(d.pelapor)}</p>
          </TimelineItem>
        ))}
      </ol>

      {canDisburse && <DisburseAction row={row} lang={lang} />}

      {row.approvedAt && <DisputeForm row={row} lang={lang} />}
    </div>
  );
}
