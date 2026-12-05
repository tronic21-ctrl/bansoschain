"use client";

import { useAccount, useReadContract } from "wagmi";
import { beneficiaryRegistryAbi } from "@/lib/abi";
import { REGISTRY, ZERO_ADDRESS } from "@/lib/contracts";
import { text } from "@/lib/i18n/text";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { useWrongNetwork } from "@/lib/web3-helpers";
import { Spinner } from "@/components/ui/Spinner";
import { LanguageSwitch } from "./LanguageSwitch";
import { RegisterForm } from "./RegisterForm";
import { StatusForm } from "./StatusForm";
import { btnBase } from "./styles";

export function AdminPanel() {
  const lang = useLanguage();
  const { common, admin } = text[lang];
  const { address, isConnected } = useAccount();
  const { isWrongNetwork, isSwitching, trySwitch } = useWrongNetwork();
  const { data: isVerifierWallet, isLoading: checking } = useReadContract({
    address: REGISTRY,
    abi: beneficiaryRegistryAbi,
    functionName: "isVerifier",
    args: [address ?? ZERO_ADDRESS],
    query: { enabled: isConnected && Boolean(address) },
  });

  if (!isConnected) return <main className="max-w-2xl mx-auto px-4 py-8"><LanguageSwitch lang={lang} /><p className="mt-4 font-sans text-sm text-foreground/60">{admin.connect}</p></main>;
  if (isWrongNetwork) return (
    <main className="max-w-2xl mx-auto px-4 py-8 space-y-3">
      <LanguageSwitch lang={lang} />
      <p className="font-sans text-sm text-accent-warning">{admin.wrongNetwork}</p>
      <button onClick={trySwitch} disabled={isSwitching} className={`${btnBase} border-accent-warning text-accent-warning`}>{isSwitching ? common.switching : common.switchToBsc}</button>
    </main>
  );
  if (checking) return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <LanguageSwitch lang={lang} />
      <div className="flex min-h-[40dvh] flex-col items-center justify-center gap-3">
        <Spinner label={common.loading} />
        <p className="font-sans text-sm text-foreground/50">{admin.checking}</p>
      </div>
    </main>
  );
  if (!isVerifierWallet) return <main className="max-w-2xl mx-auto px-4 py-8"><LanguageSwitch lang={lang} /><p className="mt-4 font-sans text-sm text-accent-rejected">{admin.notVerifier}</p></main>;

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="font-sans text-2xl">{admin.title}</h1>
        <div className="flex items-center gap-3">
          <LanguageSwitch lang={lang} />
          <a href="/" className="text-xs font-sans text-foreground/60 hover:text-foreground shrink-0">{admin.back}</a>
        </div>
      </div>
      <div className="border border-border bg-surface p-6 animate-fade-slide-up">
        <RegisterForm lang={lang} />
        <StatusForm lang={lang} />
        <p className="text-xs text-foreground/50 mt-8 pt-4 border-t border-border">
          {admin.activeProgram}: 0xb34b13…50ab
        </p>
      </div>

      <style jsx global>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-slide-up {
          animation: fadeSlideUp 0.4s ease-out;
        }
      `}</style>
    </main>
  );
}
