"use client";

import { useQuery } from "@tanstack/react-query";
import { buildAuditRows } from "@/lib/audit";
import { fetchAuditTrail } from "@/lib/graphql";

/** Audit rows plus where they came from (live indexer or the bundled fallback). Refreshes every 15 s. */
export function useAuditTrail() {
  return useQuery({
    queryKey: ["audit-trail"],
    queryFn: fetchAuditTrail,
    select: (result) => ({ rows: buildAuditRows(result.data, result.statusEvents), source: result.source }),
    refetchInterval: 15_000,
  });
}
