import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";
import type { Case } from "@/lib/site/cases";
import { copy } from "@/lib/site/copy";
import { cn } from "@/lib/utils";

export const textLink =
  "inline-flex items-center gap-1.5 underline decoration-border underline-offset-[6px] transition hover:decoration-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-sm";

export function Eyebrow({ n, children, className }: { n?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground", className)}>
      {n && <span className="text-primary">{n}</span>}
      {n && <span className="h-px w-10 bg-border" aria-hidden />}
      {children}
    </p>
  );
}

/** Section heading on a 12-column editorial grid: label left, title + lead right. */
export function SectionHead({ n, label, title, lead, children }: { n: string; label: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className="grid gap-8 md:grid-cols-12">
      <div className="md:col-span-4">
        <Eyebrow n={n}>{label}</Eyebrow>
      </div>
      <div className="md:col-span-8">
        <h2 className="text-balance font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">{title}</h2>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{lead}</p>}
        {children}
      </div>
    </div>
  );
}

export function StatusText({ lang, c }: { lang: Lang; c: Case }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", c.status === "concept" ? "bg-muted-foreground" : c.status === "experience" ? "bg-foreground" : "bg-primary")} />
      {copy[lang].status[c.status]}
    </span>
  );
}

/** One editorial list row linking to the case detail page. */
export function CaseRow({ c, lang, index }: { c: Case; lang: Lang; index: number }) {
  return (
    <li>
      <Link
        to="/work/$slug"
        params={{ slug: c.slug }}
        data-testid="case-row"
        className="group grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2 border-b border-border py-7 transition-colors hover:bg-card/40 focus-visible:outline-2 focus-visible:outline-ring md:grid-cols-[3rem_minmax(0,5fr)_minmax(0,6fr)_auto] md:gap-x-8"
      >
        <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
        <div className="min-w-0">
          <h3 className="font-display text-xl font-bold leading-tight transition-colors group-hover:text-primary sm:text-2xl">{c.title}</h3>
          {c.org && <p className="mt-1 text-sm text-muted-foreground">{c.org}</p>}
        </div>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition group-hover:rotate-45 group-hover:text-primary md:order-last" />
        <div className="col-span-2 col-start-2 min-w-0 md:col-span-1 md:col-start-auto">
          <p className="leading-relaxed text-muted-foreground">{c.summary[lang]}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <StatusText lang={lang} c={c} />
            {c.stack.length > 0 && <span className="font-mono text-[11px] text-muted-foreground">{c.stack.join(" · ")}</span>}
          </div>
        </div>
      </Link>
    </li>
  );
}
