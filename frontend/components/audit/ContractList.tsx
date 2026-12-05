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
    <div className="space-y-2 text-sm">
      <h3 className="font-mono text-xs uppercase tracking-wider text-foreground/50">{t.verifyHeading}</h3>
      <p className="max-w-2xl text-foreground/70">{t.verifyBody}</p>
      <div className="space-y-1 text-foreground/70 break-all">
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
