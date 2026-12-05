import Link from "next/link";
import { bscscanAddress, POOL, REGISTRY } from "@/lib/contracts";
import { text, type Language } from "@/lib/i18n/text";
import { KOMPAS_URL, LIMITATIONS_URL } from "@/lib/links";
import { CopyButton } from "@/components/ui/CopyButton";
import { ExplorerLink } from "@/components/ui/ExplorerLink";
import { ArrowCircleLink } from "@/components/site/ArrowCircleLink";
import { ArrowIcon } from "@/components/site/ArrowIcon";
import { ReceiptCard } from "./ReceiptCard";

const container = "mx-auto max-w-6xl px-4 md:px-8";

function Kicker({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <p className={`font-mono text-label uppercase ${tone === "dark" ? "text-accent-verified" : "text-background/60"}`}>
      {children}
    </p>
  );
}

export function Hero({ lang }: { lang: Language }) {
  const t = text[lang];
  const hero = t.landing.hero;
  return (
    <section className={`${container} grid gap-12 pb-16 pt-14 md:pb-24 md:pt-20 lg:grid-cols-12 lg:items-center lg:gap-16`}>
      <div className="lg:col-span-7">
        <Kicker>{hero.kicker}</Kicker>
        <h1 className="mt-5 text-display text-balance">{hero.title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75">{hero.body}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ArrowCircleLink href="/audit" size="lg">{t.nav.openAudit}</ArrowCircleLink>
          <Link href="#cara-kerja" className="text-base font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">
            {hero.secondary}
          </Link>
        </div>
      </div>
      <div className="lg:col-span-5">
        <ReceiptCard lang={lang} />
      </div>
    </section>
  );
}

export function StatRibbon({ lang }: { lang: Language }) {
  const stats = text[lang].landing.stats;
  return (
    <section aria-labelledby="stats-heading" className="bg-foreground text-background">
      <h2 id="stats-heading" className="sr-only">{stats.heading}</h2>
      <div className={`${container} grid md:grid-cols-3`}>
        {stats.items.map((item, i) => (
          <div
            key={item.unit}
            className={`py-10 md:py-14 ${i > 0 ? "border-t border-background/15 md:border-l md:border-t-0 md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
          >
            <p>
              <span className="text-stat tabular-nums">{item.value}</span>{" "}
              <span className="text-2xl font-medium tracking-tight text-background/70">{item.unit}</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/75">{item.label}</p>
            {item.source && (
              <a
                href={KOMPAS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs text-background/60 underline underline-offset-4 hover:text-background"
              >
                {item.source}
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Positioning({ lang }: { lang: Language }) {
  const p = text[lang].landing.positioning;
  return (
    <section className={`${container} grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-16`}>
      <div className="lg:col-span-6">
        <Kicker>{p.kicker}</Kicker>
        <h2 className="mt-5 text-headline text-balance">{p.statement}</h2>
      </div>
      <div className="lg:col-span-6 lg:pt-10">
        <p className="text-lg leading-relaxed text-foreground/80">{p.body}</p>
        <dl className="mt-8 border-b border-border">
          {p.stages.map((stage) => (
            <div key={stage.tag} className="flex gap-6 border-t border-border py-5">
              <dt className="w-28 shrink-0">
                <span className="block font-mono text-label uppercase text-foreground">{stage.tag}</span>
                <span className="mt-1 block text-xs text-foreground/60">{stage.where}</span>
              </dt>
              <dd>
                <span className="block text-title">{stage.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-foreground/70">{stage.body}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function HowItWorks({ lang }: { lang: Language }) {
  const how = text[lang].howItWorks;
  return (
    <section id="cara-kerja" aria-labelledby="how-heading" className="scroll-mt-24 border-t border-border bg-background py-16 md:py-24">
      <div className={container}>
        <Kicker>{how.kicker}</Kicker>
        <h2 id="how-heading" className="mt-5 max-w-2xl text-headline text-balance">{how.title}</h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {how.steps.map((step) => (
            <li key={step.number} className="flex flex-col border border-border bg-surface p-6">
              <span className="font-mono text-sm text-accent-verified">{step.number}</span>
              <h3 className="mt-8 text-title">{step.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/70">{step.description}</p>
              <Link
                href="/audit"
                className="group mt-8 inline-flex items-center gap-2 self-start text-sm font-medium text-foreground hover:underline"
              >
                {how.seeInAudit}
                <ArrowIcon className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function HonestNote({ lang }: { lang: Language }) {
  const h = text[lang].landing.honest;
  return (
    <section className={`${container} py-16 md:py-24`}>
      <div className="grid gap-8 border-l-4 border-accent-warning bg-surface p-6 md:p-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-label uppercase text-accent-warning">{h.kicker}</p>
          <h2 className="mt-4 text-title text-balance md:text-2xl md:leading-snug">{h.title}</h2>
        </div>
        <div className="space-y-4 text-base leading-relaxed text-foreground/80 lg:col-span-8">
          {h.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a
            href={LIMITATIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 pt-2 text-sm font-medium text-foreground hover:underline"
          >
            {h.limitations}
            <ArrowIcon className="h-4 w-4 -rotate-45" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Contracts({ lang }: { lang: Language }) {
  const c = text[lang].landing.contracts;
  const contracts = [
    { name: "BeneficiaryRegistry", address: REGISTRY, role: c.registry },
    { name: "DisbursementPool", address: POOL, role: c.pool },
  ];
  return (
    <section id="kontrak" aria-labelledby="contracts-heading" className="scroll-mt-24 border-t border-border">
      <div className={`${container} grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-5">
          <Kicker>{c.kicker}</Kicker>
          <h2 id="contracts-heading" className="mt-5 text-headline text-balance">{c.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-foreground/75">{c.body}</p>
        </div>
        <ul className="border-b border-border lg:col-span-7">
          {contracts.map((contract) =>
            contract.address ? (
              <li key={contract.name} className="border-t border-border py-6">
                <p className="text-title">{contract.name}</p>
                <p className="mt-1 text-sm text-foreground/60">{contract.role}</p>
                <p className="mt-3 break-all font-mono text-sm text-foreground/80">
                  {contract.address}
                  <CopyButton value={contract.address} what={contract.name} lang={lang} />
                  <ExplorerLink href={bscscanAddress(contract.address)} lang={lang} />
                </p>
              </li>
            ) : null
          )}
        </ul>
      </div>
    </section>
  );
}
