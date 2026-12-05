export const REGISTRY = process.env.NEXT_PUBLIC_BENEFICIARY_REGISTRY_ADDRESS as `0x${string}`;
export const POOL = process.env.NEXT_PUBLIC_DISBURSEMENT_POOL_ADDRESS as `0x${string}`;

export const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";

const BSCSCAN = "https://testnet.bscscan.com";

export const bscscanTx = (hash: string) => `${BSCSCAN}/tx/${hash}`;
export const bscscanAddress = (address: string) => `${BSCSCAN}/address/${address}`;
