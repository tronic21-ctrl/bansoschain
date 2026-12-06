"use client";

import { useReadContract } from "wagmi";
import { beneficiaryRegistryAbi } from "@/lib/abi";
import { REGISTRY } from "@/lib/contracts";

const ID_HASH_PATTERN = /^0x[0-9a-fA-F]{64}$/;
const ZERO_HASH = `0x${"0".repeat(64)}` as const;

/**
 * Looks an ID hash up on BeneficiaryRegistry, so the forms can say up front what the contract
 * would refuse (PenerimaSudahTerdaftar, PenerimaTidakDitemukan).
 */
export function useBeneficiaryLookup(input: string) {
  const idHash = input.trim();
  const valid = ID_HASH_PATTERN.test(idHash);
  const { data, isLoading, refetch } = useReadContract({
    address: REGISTRY,
    abi: beneficiaryRegistryAbi,
    functionName: "beneficiaries",
    args: [valid ? (idHash as `0x${string}`) : ZERO_HASH],
    query: { enabled: valid },
  });

  return {
    idHash: idHash as `0x${string}`,
    empty: idHash === "",
    valid,
    checking: valid && isLoading,
    /** undefined until the contract has answered. */
    exists: data ? data[5] > 0n : undefined,
    /** BeneficiaryStatus enum: 0 Pending, 1 Verified, 2 Rejected, 3 Suspended. */
    status: data ? data[3] : undefined,
    refetch,
  };
}
