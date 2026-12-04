import { ArrowUpRight } from "lucide-react";
import { Eyebrow, textLink } from "@/components/site/Editorial";
import { external } from "@/components/site/SiteChrome";
import type { Lang } from "@/lib/i18n";
import { getCase } from "@/lib/site/cases";
import { QA_PRODUCTION_LAB_DEPLOYED, QA_PRODUCTION_LAB_URL } from "@/lib/site/contact";
import { copy } from "@/lib/site/copy";
import { cn } from "@/lib/utils";

/**
 * QA Production Lab — editorial highlight row in the projects area.
 *
 * The console address comes from a single constant, QA_PRODUCTION_LAB_URL. While
 * that constant still holds its temporary placeholder, the row states
 * "deployment pending" instead of implying a live deployment, and it never
 * claims a real LLM: the agents are deterministic baselines. A published
 * interface is not proof of a connected API or operational production services.
 */
export function QaLabRow({ lang, className }: { lang: Lang; className?: string }) {
  const q = copy[lang].qa;
  const s = copy[lang].status;
  const d = copy[lang].detail;
  const c = getCase("qa-production-lab");
  return (
    <div className={cn("mt-14 grid gap-8 border-t border-border pt-10 md:grid-cols-12", className)}>
      <div className="md:col-span-4">
        <Eyebrow n="↗">{q.label}</Eyebrow>
        <p className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          <span
            aria-hidden
            className={cn("h-1.5 w-1.5 rounded-full", QA_PRODUCTION_LAB_DEPLOYED ? "bg-primary" : "bg-muted-foreground")}
          />
          {QA_PRODUCTION_LAB_DEPLOYED ? s.live : q.pending}
        </p>
      </div>
      <div className="md:col-span-8">
        <h3 className="text-balance font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl">{q.title}</h3>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">{q.lead}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href={QA_PRODUCTION_LAB_URL} {...external} className={`${textLink} text-sm`}>
            {q.open} <ArrowUpRight className="h-4 w-4" />
          </a>
          {c && c.stack.length > 0 && (
            <span className="font-mono text-[11px] text-muted-foreground">{d.stack}: {c.stack.join(" · ")}</span>
          )}
        </div>
      </div>
    </div>
  );
}
