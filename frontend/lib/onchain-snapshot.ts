import type { StatusEvent } from "./audit";
import type { AuditTrailData } from "./graphql";

/**
 * Read-only snapshot of the Ponder indexer output for BeneficiaryRegistry and
 * DisbursementPool on BSC Testnet, used when the indexer is offline. Rows are
 * exactly what the indexer stored (same shape as the GraphQL response), taken
 * from its local database after it had synced blocks 129354493 to 135112907.
 * Statuses, approval and claim times, and the program's total disbursed were
 * checked against live contract state on 5 December 2026.
 */
export const SNAPSHOT_META = {
  chainId: 97,
  fromBlock: 129354493,
  toBlock: 135112907,
  /** Timestamp of toBlock, in unix seconds. */
  toBlockTimestamp: 1791247769,
} as const;

export const ONCHAIN_SNAPSHOT: AuditTrailData = {
  beneficiariess: {
    items: [
      {
        idHash: "0x11dadb1cc33f8fa1d162361197ad56faa0528dcd49f5bbcfbc877166df5d0744",
        registeredBy: "0xfc1a156cd9eeadd74f0cbab57da08b46779efae7",
        btype: "Individual",
        status: "Verified",
        registeredAt: "1788745684",
        updatedAt: "1788933133",
        txHash: "0x6ee4062227d122920868766473da4c156d2b5071a7d27b07f85fc32368ec0c47"
      },
      {
        idHash: "0x43ae79592721a744efb4c7cbb5e0488835b53dc475b6829e0615e643e529ac1f",
        registeredBy: "0xfc1a156cd9eeadd74f0cbab57da08b46779efae7",
        btype: "Individual",
        status: "Verified",
        registeredAt: "1788955628",
        updatedAt: "1788956639",
        txHash: "0xe491fecf28f9423e9d7166e0ba28af11f05fdc5dc5c902b026334632ed26d630"
      },
      {
        idHash: "0x9ddff4fda21b48fda19a5d406df8ead0169054544d7326ec81596869c5c47e41",
        registeredBy: "0xfc1a156cd9eeadd74f0cbab57da08b46779efae7",
        btype: "Individual",
        status: "Verified",
        registeredAt: "1789023963",
        updatedAt: "1789025174",
        txHash: "0x8404db342831be632e0ecf8d7ad7439783c622f569c5925a1543d7ded69b234d"
      },
      {
        idHash: "0xaf311dca9eea9946d4a06438eab238b8c23d3247d54660f5ff5a02ee4ff5a20d",
        registeredBy: "0xfc1a156cd9eeadd74f0cbab57da08b46779efae7",
        btype: "Individual",
        status: "Suspended",
        registeredAt: "1789778817",
        updatedAt: "1789779722",
        txHash: "0x583ffdaed65e7cf4ec586290dc87c48e553f20a7b0aa4c5876684b8c94cfdd36"
      },
      {
        idHash: "0xcf566bef005aeb24167fd63d61275661164b47a0952d2ae3e0ba08ff6327a1ca",
        registeredBy: "0xfc1a156cd9eeadd74f0cbab57da08b46779efae7",
        btype: "Individual",
        status: "Verified",
        registeredAt: "1789023730",
        updatedAt: "1789025189",
        txHash: "0x751a90058a18ec1d8043845784df5f71e73dee43073a84535a1eabbcf183f827"
      },
      {
        idHash: "0xdb6361c6b9e9ce57966f96f805a6b92e0f75a6b0decc342e4b92da5e748fe81d",
        registeredBy: "0xfc1a156cd9eeadd74f0cbab57da08b46779efae7",
        btype: "Individual",
        status: "Verified",
        registeredAt: "1789023725",
        updatedAt: "1790310272",
        txHash: "0x90bcac9575057a11d5358313d704868a7cc32dc53bbb23691a4746b3c094e1c8"
      },
      {
        idHash: "0xfc445fa1c8ffde2b5fc4afcc643049ca18da13689effe260408d82366c0a3b61",
        registeredBy: "0xfc1a156cd9eeadd74f0cbab57da08b46779efae7",
        btype: "Individual",
        status: "Rejected",
        registeredAt: "1789023735",
        updatedAt: "1789025214",
        txHash: "0x67bf3c08b4e7f08c3cbfc5ea2467f169616856d7ac01b306d3fa8e6fc1d7c537"
      }
    ]
  },
  programss: {
    items: [
      {
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        dtype: "LumpSum",
        amountPerBeneficiary: "100000000000000000000",
        createdAt: "1788932071"
      }
    ]
  },
  approvalss: {
    items: [
      {
        id: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab-0x11dadb1cc33f8fa1d162361197ad56faa0528dcd49f5bbcfbc877166df5d0744",
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        idHash: "0x11dadb1cc33f8fa1d162361197ad56faa0528dcd49f5bbcfbc877166df5d0744",
        approvedAt: "1788932952",
        txHash: "0x01120ec3a4bd05dc8f0b51a23dc06ea13d2860be122eda694dfa24c8c0618b55"
      },
      {
        id: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab-0x43ae79592721a744efb4c7cbb5e0488835b53dc475b6829e0615e643e529ac1f",
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        idHash: "0x43ae79592721a744efb4c7cbb5e0488835b53dc475b6829e0615e643e529ac1f",
        approvedAt: "1788956572",
        txHash: "0x431d654a2f50ca2fe80fbe186ae3e0f8de77745e8839387ea71835ecfbd6df66"
      },
      {
        id: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab-0x9ddff4fda21b48fda19a5d406df8ead0169054544d7326ec81596869c5c47e41",
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        idHash: "0x9ddff4fda21b48fda19a5d406df8ead0169054544d7326ec81596869c5c47e41",
        approvedAt: "1789025176",
        txHash: "0xf156608865a655ee519ed53471955ccbcad52ddf69581b57dff1db89ccc0a70d"
      },
      {
        id: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab-0xaf311dca9eea9946d4a06438eab238b8c23d3247d54660f5ff5a02ee4ff5a20d",
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        idHash: "0xaf311dca9eea9946d4a06438eab238b8c23d3247d54660f5ff5a02ee4ff5a20d",
        approvedAt: "1789778835",
        txHash: "0xb37b50e7f194fd53ffaedf0d71790078488bfb2ada099505a61cab0169698cb2"
      },
      {
        id: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab-0xcf566bef005aeb24167fd63d61275661164b47a0952d2ae3e0ba08ff6327a1ca",
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        idHash: "0xcf566bef005aeb24167fd63d61275661164b47a0952d2ae3e0ba08ff6327a1ca",
        approvedAt: "1789025194",
        txHash: "0x3a69073a421dca03947a4727412a3bbfca3e2c57a095aefb8b9226c8a5546727"
      },
      {
        id: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab-0xdb6361c6b9e9ce57966f96f805a6b92e0f75a6b0decc342e4b92da5e748fe81d",
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        idHash: "0xdb6361c6b9e9ce57966f96f805a6b92e0f75a6b0decc342e4b92da5e748fe81d",
        approvedAt: "1789025208",
        txHash: "0xba388dfa3ef6e2adc60262736bfb42faa3d5c7a4ab6eef2f8c528d3e80918ea5"
      }
    ]
  },
  disbursementss: {
    items: [
      {
        id: "0x28ac782476bfccb96f839ffe79620dce1e91204dcd95b834a1cbe49da8dec717-undefined",
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        idHash: "0x9ddff4fda21b48fda19a5d406df8ead0169054544d7326ec81596869c5c47e41",
        amount: "100000000000000000000",
        timestamp: "1789824377",
        txHash: "0x28ac782476bfccb96f839ffe79620dce1e91204dcd95b834a1cbe49da8dec717"
      },
      {
        id: "0x6b9cc486e9bdd66bb5d05b838a5bd8939f6cfe880d837e7459496c251822deb9-undefined",
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        idHash: "0xdb6361c6b9e9ce57966f96f805a6b92e0f75a6b0decc342e4b92da5e748fe81d",
        amount: "100000000000000000000",
        timestamp: "1790311818",
        txHash: "0x6b9cc486e9bdd66bb5d05b838a5bd8939f6cfe880d837e7459496c251822deb9"
      },
      {
        id: "0xc9c1bbd23922d52cffacaba6ff566a38605c08ea9569ea0f3b187870efc15da9-undefined",
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        idHash: "0x11dadb1cc33f8fa1d162361197ad56faa0528dcd49f5bbcfbc877166df5d0744",
        amount: "100000000000000000000",
        timestamp: "1789022802",
        txHash: "0xc9c1bbd23922d52cffacaba6ff566a38605c08ea9569ea0f3b187870efc15da9"
      }
    ]
  },
  disputess: {
    items: [
      {
        id: "0xd494cb16bc42da859985bb8eaf0ad83ef51b38b154992932b6f17e44798b44e1-undefined",
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        idHash: "0xaf311dca9eea9946d4a06438eab238b8c23d3247d54660f5ff5a02ee4ff5a20d",
        pelapor: "0xd6baba5e61acff78791952a44c1fa6ef491889e7",
        alasanURI: "Tes validasi: memastikan sanggahan tercatat on-chain",
        timestamp: "1789779346",
        txHash: "0xd494cb16bc42da859985bb8eaf0ad83ef51b38b154992932b6f17e44798b44e1"
      },
      {
        id: "0xef4a8de3384e3d3c2da06c8ef6064eacf061308d27e4a6d869a630b0c2e34462-undefined",
        programId: "0xb34b13363632b775bf627be8a9d2f1cd420163080d4f36fdcef12771c1d350ab",
        idHash: "0xaf311dca9eea9946d4a06438eab238b8c23d3247d54660f5ff5a02ee4ff5a20d",
        pelapor: "0xd6baba5e61acff78791952a44c1fa6ef491889e7",
        alasanURI: "Indexer test: second objection on a synthetic candidate.",
        timestamp: "1790642599",
        txHash: "0xef4a8de3384e3d3c2da06c8ef6064eacf061308d27e4a6d869a630b0c2e34462"
      }
    ]
  }
};

/**
 * Suspensions and the status change that ended each one, from the raw StatusDiperbarui
 * logs in the same database. The indexer keeps only the latest status, so this history
 * exists only in the snapshot; with the live indexer it is simply empty.
 */
export const SNAPSHOT_STATUS_EVENTS: StatusEvent[] = [
  {
    idHash: "0xaf311dca9eea9946d4a06438eab238b8c23d3247d54660f5ff5a02ee4ff5a20d",
    status: "Suspended",
    timestamp: "1789779722",
    txHash: "0x0c036ded228eb7fe64ae1633306e2dfa4cde1d66df7c851dc8dae7b0f1c6b001"
  },
  {
    idHash: "0xdb6361c6b9e9ce57966f96f805a6b92e0f75a6b0decc342e4b92da5e748fe81d",
    status: "Suspended",
    timestamp: "1789782421",
    txHash: "0x7c26bf7f27da19f068afeb2603a6f5ecdadec1fd5a82e06f20a7b72b1c68836a"
  },
  {
    idHash: "0xdb6361c6b9e9ce57966f96f805a6b92e0f75a6b0decc342e4b92da5e748fe81d",
    status: "Verified",
    timestamp: "1790310272",
    txHash: "0x5fc62702d6dfea020f1e8ed7adfd0c80cf21b83df610999a12aa6c1b56b9607c"
  }
];
