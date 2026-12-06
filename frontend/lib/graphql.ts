import { GraphQLClient, gql } from "graphql-request";
import type { StatusEvent } from "./audit";
import { ONCHAIN_SNAPSHOT, SNAPSHOT_STATUS_EVENTS } from "./onchain-snapshot";

const PONDER_URL = (process.env.NEXT_PUBLIC_PONDER_GRAPHQL_URL ?? "http://localhost:42069") + "/";
export const ponderClient = new GraphQLClient(PONDER_URL);

export const AUDIT_TRAIL_QUERY = gql`
  query {
    beneficiariess {
      items { idHash registeredBy btype status registeredAt updatedAt txHash }
    }
    programss {
      items { programId dtype amountPerBeneficiary createdAt }
    }
    approvalss {
      items { id programId idHash approvedAt txHash }
    }
    disbursementss {
      items { id programId idHash amount timestamp txHash }
    }
    disputess {
      items { id programId idHash pelapor alasanURI timestamp txHash }
    }
  }
`;

export const PENDING_QUERY = gql`
  query {
    beneficiariess(where: { status: "Pending" }) {
      items { idHash }
    }
  }
`;

type Beneficiary = { idHash: string; registeredBy: string; btype: string; status: string; registeredAt: string; updatedAt: string; txHash: string };
type Program = { programId: string; dtype: string; amountPerBeneficiary: string; createdAt: string };
type Approval = { id: string; programId: string; idHash: string; approvedAt: string; txHash: string };
type Disbursement = { id: string; programId: string; idHash: string; amount: string; timestamp: string; txHash: string };
type Dispute = { id: string; programId: string; idHash: string; pelapor: string; alasanURI: string; timestamp: string; txHash: string };

export type AuditTrailData = {
  beneficiariess: { items: Beneficiary[] };
  programss: { items: Program[] };
  approvalss: { items: Approval[] };
  disbursementss: { items: Disbursement[] };
  disputess: { items: Dispute[] };
};

export type IndexerSource = "live" | "fallback";

export type FetchResult = {
  data: AuditTrailData;
  source: IndexerSource;
  /** Suspend/reinstate history. Only the snapshot has it; the live indexer stores the latest status only. */
  statusEvents: StatusEvent[];
};

export async function fetchAuditTrail(): Promise<FetchResult> {
  try {
    const data = await ponderClient.request<AuditTrailData>(AUDIT_TRAIL_QUERY);
    return { data, source: "live", statusEvents: [] };
  } catch (err) {
    console.warn("Ponder indexer offline/unreachable, fallback ke snapshot data on-chain:", err);
    return { data: ONCHAIN_SNAPSHOT, source: "fallback", statusEvents: SNAPSHOT_STATUS_EVENTS };
  }
}

export async function fetchPendingBeneficiaries(): Promise<string[]> {
  const data = await ponderClient.request<{ beneficiariess: { items: { idHash: string }[] } }>(PENDING_QUERY);
  return data.beneficiariess.items.map((b) => b.idHash);
}
