import { useAccount, useChainId, useSwitchChain } from "wagmi";
import { text, type ContractErrorKey, type Language } from "@/lib/i18n/text";

export const BSC_TESTNET_ID = 97;

// Substrings in a wallet or contract error, mapped to a readable message in lib/i18n/text.ts.
const ERROR_MATCHERS: Array<{ match: string[]; key: ContractErrorKey }> = [
  { match: ["User rejected", "user rejected", "denied", "Rejected"], key: "userRejected" },
  { match: ["insufficient funds"], key: "insufficientFunds" },
  { match: ["MasihMasaSanggah"], key: "stillInObjectionWindow" },
  { match: ["BukanEligible"], key: "notEligible" },
  { match: ["ProgramTidakAktif"], key: "programInactive" },
  { match: ["SudahDiklaim"], key: "alreadyClaimed" },
  { match: ["CapTerlampaui"], key: "capExceeded" },
  { match: ["LewatBatasNominal"], key: "amountOverLimit" },
  { match: ["BelumWaktunya"], key: "notYetTime" },
  { match: ["BelumDisetujui"], key: "notApproved" },
  { match: ["BukanVerifier"], key: "notVerifier" },
  { match: ["PenerimaSudahTerdaftar"], key: "alreadyRegistered" },
  { match: ["PenerimaTidakDitemukan"], key: "beneficiaryNotFound" },
];

export function parseContractError(err: unknown, lang: Language = "id"): string {
  if (!err) return "";
  const errObj = err as { shortMessage?: string; message?: string };
  const msg = [errObj.shortMessage, errObj.message].filter(Boolean).join(" ") || String(err);
  for (const entry of ERROR_MATCHERS) {
    if (entry.match.some((m) => msg.includes(m))) return text[lang].errors[entry.key];
  }
  return errObj.shortMessage || (msg.length > 120 ? msg.slice(0, 120) + "…" : msg);
}

export function useWrongNetwork() {
  const { isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain, isPending: isSwitching } = useSwitchChain();
  const isWrongNetwork = isConnected && chainId !== BSC_TESTNET_ID;

  function trySwitch() {
    if (switchChain) switchChain({ chainId: BSC_TESTNET_ID });
  }

  return { isConnected, isWrongNetwork, isSwitching, trySwitch, switchChainAvailable: Boolean(switchChain), chainId };
}
