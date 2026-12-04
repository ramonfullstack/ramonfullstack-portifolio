import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Eyebrow, StatusText, textLink } from "@/components/site/Editorial";
import { SiteFooter, SiteHeader, WhatsAppButton, external } from "@/components/site/SiteChrome";
import { langOf, seo } from "@/lib/i18n/seo";
import { useT } from "@/lib/i18n/use-lang";
import { cases, getCase } from "@/lib/site/cases";
import { copy } from "@/lib/site/copy";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const found = getCase(params.slug);
    if (!found) throw notFound();
    return { slug: found.slug };
  },
  head: ({ match, params }) => {
    const lang = langOf(match);
    const c = getCase(params.slug);
    const m = copy[lang].meta;
    const head = seo({
      lang,
      title: c ? `${c.title}${c.org ? ` · ${c.org}` : ""} — Ramon Santos` : m.caseNotFound,
      description: c?.summary[lang] ?? m.caseFallback,
      path: `/work/${params.slug}`,
      type: "article",
    });
    return c ? head : { ...head, meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  notFoundComponent: CaseNotFound,
  errorComponent: CaseNotFound,
  component: CasePage,
});

function CaseNotFound() {
  const { lang } = useT();
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-32">
        <h1 className="font-display text-4xl font-bold">{copy[lang].meta.caseNotFound}</h1>
        <Link to="/work" className={`${textLink} mt-8 text-muted-foreground`}>{copy[lang].detail.back}</Link>
      </main>
    </div>
  );
}

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-border py-10 md:grid-cols-12">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground md:col-span-3">{label}</h2>
      <div className="text-lg leading-relaxed md:col-span-9">{children}</div>
    </div>
  );
}

function CasePage() {
  const { slug } = Route.useLoaderData();
  const { lang } = useT();
  const d = copy[lang].detail;
  const c = getCase(slug)!;
  const idx = cases.findIndex((x) => x.slug === slug);
  const next = cases[(idx + 1) % cases.length]!;

  return (
    <div className="min-h-screen overflow-x-hidden">
      <SiteHeader />
      <main>
        <article>
          <header className="mx-auto max-w-6xl px-6 pb-16 pt-14 sm:pt-20">
            <Link to="/work" className={`${textLink} text-sm text-muted-foreground`}>
              <ArrowLeft className="h-4 w-4" /> {d.back}
            </Link>
            <div className="mt-14 grid gap-10 md:grid-cols-12">
              <div className="md:col-span-8">
                <Eyebrow>{copy[lang].groups[c.group][0]}</Eyebrow>
                <h1 className="mt-6 text-balance font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">{c.title}</h1>
                {c.org && <p className="mt-5 text-xl text-primary">{c.org}</p>}
                <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted-foreground">{c.summary[lang]}</p>
              </div>
              <dl className="space-y-6 self-end border-l border-border pl-6 text-sm md:col-span-4">
                <div><dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{d.maturity}</dt><dd className="mt-2"><StatusText lang={lang} c={c} /></dd></div>
                <div><dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{d.domains}</dt><dd className="mt-2">{c.domains.map((x) => copy[lang].domains[x]).join(" · ")}</dd></div>
                {c.stack.length > 0 && <div><dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{d.stack}</dt><dd className="mt-2 font-mono text-xs leading-relaxed">{c.stack.join(" · ")}</dd></div>}
                <div className="flex flex-col gap-3">
                  {c.lab && <Link to="/labs/$slug" params={{ slug: c.lab }} className={`${textLink} text-primary`}>{d.lab} <ArrowUpRight className="h-4 w-4" /></Link>}
                  {c.live && <a href={c.live} {...external} className={`${textLink} text-primary`}>{d.live} <ArrowUpRight className="h-4 w-4" /></a>}
                  {c.repo ? (
                    <a href={c.repo} {...external} className={textLink}>{d.repo} <ArrowUpRight className="h-4 w-4" /></a>
                  ) : c.group === "professional" ? (
                    <span className="text-muted-foreground">{d.repoPending}</span>
                  ) : null}
                </div>
              </dl>
            </div>
          </header>

          <div className="mx-auto max-w-6xl px-6 pb-20">
            {c.context && <Block label={d.context}>{c.context[lang]}</Block>}
            {c.role && <Block label={d.role}>{c.role[lang]}</Block>}
            {c.challenge && <Block label={d.challenge}>{c.challenge[lang]}</Block>}
            {c.approach && <Block label={d.approach}>{c.approach[lang]}</Block>}
            {c.flow && (
              <Block label={d.flow}>
                <ol aria-label={d.flow} className="flex flex-wrap items-center gap-x-3 gap-y-4 font-mono text-sm">
                  {c.flow.map((step, i) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className="border border-border px-3 py-2">{step}</span>
                      {i < c.flow!.length - 1 && <ArrowRight aria-hidden className="h-4 w-4 text-primary" />}
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-sm text-muted-foreground">{d.flowNote}</p>
              </Block>
            )}
            {c.tradeoffs && (
              <Block label={d.tradeoffs}>
                <ol className="space-y-4">
                  {c.tradeoffs.map((t, i) => (
                    <li key={i} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2"><span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span><span>{t[lang]}</span></li>
                  ))}
                </ol>
              </Block>
            )}
            {c.caveat && <Block label={d.limits}><span className="text-muted-foreground">{c.caveat[lang]}</span></Block>}
            <div className="flex flex-wrap items-center gap-6 border-t border-border pt-10">
              <WhatsAppButton />
              <span className="text-sm text-muted-foreground">{d.contact}</span>
            </div>
          </div>
        </article>

        <Link to="/work/$slug" params={{ slug: next.slug }} className="group block border-t border-border">
          <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-6 px-6 py-14">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{d.next}</p>
              <p className="mt-3 truncate font-display text-3xl font-bold transition-colors group-hover:text-primary sm:text-5xl">{next.title}</p>
            </div>
            <ArrowUpRight className="h-8 w-8 shrink-0 text-muted-foreground transition group-hover:rotate-45 group-hover:text-primary" />
          </div>
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
