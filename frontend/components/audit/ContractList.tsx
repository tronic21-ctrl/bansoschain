import { bscscanAddress, POOL, REGISTRY } from "@/lib/contracts";
import { text, type Language } from "@/lib/i18n/text";
import { CopyButton } from "@/components/ui/CopyButton";
import { ExplorerLink } from "@/components/ui/ExplorerLink";

const CONTRACTS = [
  { name: "BeneficiaryRegistry", address: REGISTRY },
  { name: "DisbursementPool", address: POOL },
];

export function ContractList({ lang }: { lang: Language }) {
  const t = text[lang].dashboard;
  return (
    <div className="space-y-2 rounded-card bg-plane-paper p-5 text-sm sm:p-6">
      <h2 className="font-mono text-label uppercase text-accent-verified">{t.verifyHeading}</h2>
      <p className="max-w-2xl text-foreground/70">{t.verifyBody}</p>
      <div className="space-y-2 break-all border-t border-border pt-3 text-foreground/70">
        {CONTRACTS.map(({ name, address }) =>
          address ? (
            <div key={name}>
              <span className="block text-xs text-foreground/60 sm:inline sm:text-sm sm:text-foreground/70">{`${name}:`}</span> {address}
              <CopyButton value={address} what={name} lang={lang} />
              <ExplorerLink href={bscscanAddress(address)} lang={lang} />
            </div>
          ) : null
        )}
      </div>
    </div>
  );
}
