"use client";

import { useQuery } from "@tanstack/react-query";
import { buildAuditRows } from "@/lib/audit";
import { fetchAuditTrail } from "@/lib/graphql";

/** Audit rows and program ids, plus where they came from (live indexer or the bundled fallback). Refreshes every 15 s. */
export function useAuditTrail() {
  return useQuery({
    queryKey: ["audit-trail"],
    queryFn: fetchAuditTrail,
    select: (result) => ({
      rows: buildAuditRows(result.data, result.statusEvents),
      programIds: result.data.programss.items.map((p) => p.programId as `0x${string}`),
      source: result.source,
    }),
    refetchInterval: 15_000,
  });
}
