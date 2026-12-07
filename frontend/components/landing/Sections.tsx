"use client";

import Link from "next/link";
import { bscscanAddress, POOL, REGISTRY } from "@/lib/contracts";
import { LOCALE, text, type Language } from "@/lib/i18n/text";
import { KOMPAS_URL, LIMITATIONS_URL } from "@/lib/links";
import { stagger, useRevealGroup } from "@/lib/motion";
import { CopyButton } from "@/components/ui/CopyButton";
import { ExplorerLink } from "@/components/ui/ExplorerLink";
import { ArrowCircleLink } from "@/components/site/ArrowCircleLink";
import { ArrowIcon } from "@/components/site/ArrowIcon";
import { CountUp } from "./CountUp";
import { ReceiptCard } from "./ReceiptCard";

const container = "mx-auto max-w-6xl px-4 md:px-8";

function Kicker({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <p className={`font-mono text-label uppercase ${tone === "dark" ? "text-accent-verified" : "text-background/90"}`}>
      {children}
    </p>
  );
}

export function Hero({ lang }: { lang: Language }) {
  const t = text[lang];
  const hero = t.landing.hero;
  const lines = hero.titleLines;
  return (
    <section className={`${container} grid gap-12 pb-12 pt-12 md:pb-20 md:pt-20 lg:grid-cols-12 lg:items-center lg:gap-16`}>
      <div className="lg:col-span-7">
        <Kicker>{hero.kicker}</Kicker>
        <h1 className="mt-5 text-display">
          {lines.map((line, i) => (
            <span key={i} className="block">
              <span className="motion-hero-line block" style={stagger(i)}>
                {line}
              </span>
              {i < lines.length - 1 ? " " : null}
            </span>
          ))}
        </h1>
        <p className="motion-hero-line mt-6 max-w-xl text-lg leading-relaxed text-foreground/75" style={stagger(lines.length)}>
          {hero.body}
        </p>
        <div className="motion-hero-line mt-9 flex flex-wrap items-center gap-3" style={stagger(lines.length + 1)}>
          <ArrowCircleLink href="/audit" size="lg">{t.nav.openAudit}</ArrowCircleLink>
          <Link
            href="#cara-kerja"
            className="inline-flex items-center rounded-full bg-plane-paper px-6 py-4 text-base font-medium text-foreground transition-colors hover:bg-plane-cream dark:inset-ring dark:inset-ring-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified"
          >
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
    <section aria-labelledby="stats-heading" className={`${container} pb-16 md:pb-24`}>
      <div className="rounded-panel bg-plane-ink px-6 py-2 text-background md:px-12 md:py-4">
        <h2 id="stats-heading" className="sr-only">{stats.heading}</h2>
        <div className="grid md:grid-cols-3">
          {stats.items.map((item, i) => (
            <div
              key={item.unit}
              className={`py-8 md:py-10 ${i > 0 ? "border-t border-background/15 md:border-l md:border-t-0 md:pl-10" : ""} ${i < 2 ? "md:pr-10" : ""}`}
            >
              <p>
                <span className="text-stat">
                  <CountUp value={item.value} decimals={item.decimals} prefix={item.prefix} locale={LOCALE[lang]} />
                </span>{" "}
                <span className="text-2xl font-medium tracking-tight text-background/70">{item.unit}</span>
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/75">{item.label}</p>
              {item.source && (
                <a
                  href={KOMPAS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs text-background/60 underline underline-offset-4 hover:text-background dark:text-background/70"
                >
                  {item.source}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Positioning({ lang }: { lang: Language }) {
  const p = text[lang].landing.positioning;
  return (
    <section className={`${container} grid gap-10 py-4 md:py-8 lg:grid-cols-12 lg:gap-16`}>
      <div className="lg:col-span-5">
        <Kicker>{p.kicker}</Kicker>
        <h2 className="mt-5 text-headline text-balance">{p.statement}</h2>
      </div>
      <div className="lg:col-span-7">
        <p className="text-lg leading-relaxed text-foreground/80">{p.body}</p>
        <dl className="mt-8 grid gap-3 sm:grid-cols-2">
          {p.stages.map((stage, i) => {
            const ours = i === p.stages.length - 1;
            return (
              <div
                key={stage.tag}
                className={`flex flex-col rounded-card p-6 ${ours ? "bg-plane-forest text-background" : "bg-plane-paper text-foreground"}`}
              >
                <dt>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 font-mono text-label uppercase ${ours ? "bg-background text-accent-verified" : "bg-plane-cream text-foreground"}`}
                  >
                    {stage.tag}
                  </span>
                  <span className={`mt-3 block text-xs ${ours ? "text-background/90" : "text-foreground/65"}`}>{stage.where}</span>
                  <span className="mt-6 block text-title">{stage.title}</span>
                </dt>
                <dd className={`mt-2 text-sm leading-relaxed ${ours ? "text-background/85" : "text-foreground/70"}`}>{stage.body}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

/** Colour plane per step card: two light cards, then the objection window in green and payout in charcoal. */
const STEP_TONES = [
  { card: "bg-plane-paper text-foreground", circle: "bg-plane-ink text-background", body: "text-foreground/70" },
  { card: "bg-plane-paper text-foreground", circle: "bg-plane-ink text-background", body: "text-foreground/70" },
  { card: "bg-plane-forest text-background", circle: "bg-background text-accent-verified", body: "text-background/85" },
  { card: "bg-plane-ink text-background", circle: "bg-background text-foreground", body: "text-background/75" },
] as const;

export function HowItWorks({ lang }: { lang: Language }) {
  const how = text[lang].howItWorks;
  const revealRef = useRevealGroup<HTMLOListElement>();
  return (
    <section id="cara-kerja" aria-labelledby="how-heading" className="scroll-mt-24 py-16 md:py-24">
      <div className={container}>
        <Kicker>{how.kicker}</Kicker>
        <h2 id="how-heading" className="mt-5 max-w-2xl text-headline text-balance">{how.title}</h2>
        <ol ref={revealRef} className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {how.steps.map((step, i) => {
            const tone = STEP_TONES[i % STEP_TONES.length];
            return (
              <li key={step.number} className="reveal-item flex" style={stagger(i)}>
                <article className={`motion-lift relative flex w-full flex-col rounded-card p-6 md:p-7 ${tone.card}`}>
                  <span
                    aria-hidden="true"
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-mono text-sm font-medium ${tone.circle}`}
                  >
                    {step.number}
                  </span>
                  <h3 className="mt-8 text-title">
                    <span className="sr-only">{step.number}. </span>
                    {step.title}
                  </h3>
                  <p className={`mt-3 flex-1 text-sm leading-relaxed ${tone.body}`}>{step.description}</p>
                  <Link
                    href="/audit"
                    className="group mt-8 inline-flex items-center gap-2 self-start text-sm font-medium outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent-verified"
                  >
                    {how.seeInAudit}
                    <span className="sr-only">: {step.title}</span>
                    <ArrowIcon className="motion-nudge h-4 w-4" />
                  </Link>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export function HonestNote({ lang }: { lang: Language }) {
  const h = text[lang].landing.honest;
  return (
    <section className={`${container} pb-4 md:pb-6`}>
      <div className="grid gap-8 rounded-panel bg-plane-paper p-6 md:p-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-label uppercase text-accent-warning">{h.kicker}</p>
          <h2 className="mt-4 text-title text-balance md:text-2xl md:leading-snug">{h.title}</h2>
        </div>
        <div className="space-y-4 text-base leading-relaxed text-foreground/80 lg:col-span-8">
          {h.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="pt-2">
            <a
              href={LIMITATIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-plane-cream px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-page dark:inset-ring dark:inset-ring-border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-verified"
            >
              {h.limitations}
              <ArrowIcon className="h-4 w-4 -rotate-45" />
            </a>
          </div>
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
    <section id="kontrak" aria-labelledby="contracts-heading" className={`${container} scroll-mt-24 pb-16 md:pb-24`}>
      <div className="grid gap-10 rounded-panel bg-plane-forest p-6 text-background md:p-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Kicker tone="light">{c.kicker}</Kicker>
          <h2 id="contracts-heading" className="mt-5 text-headline text-balance">{c.title}</h2>
          <p className="mt-5 text-base leading-relaxed text-background/85">{c.body}</p>
        </div>
        <ul className="grid content-start gap-3 lg:col-span-7">
          {contracts.map((contract) =>
            contract.address ? (
              <li key={contract.name} className="rounded-card bg-plane-paper p-5 text-foreground md:p-6">
                <p className="text-title">{contract.name}</p>
                <p className="mt-1 text-sm text-foreground/65">{contract.role}</p>
                <p className="mt-4 break-all border-t border-border pt-4 font-mono text-sm text-foreground/80">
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
