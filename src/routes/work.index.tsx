import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { CaseRow, Eyebrow } from "@/components/site/Editorial";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { langOf, seo } from "@/lib/i18n/seo";
import { useT } from "@/lib/i18n/use-lang";
import { allStacks, DOMAINS, filterCases, GROUPS, type CaseFilter } from "@/lib/site/cases";
import { copy } from "@/lib/site/copy";
import { cn } from "@/lib/utils";

const str = (v: unknown) => (typeof v === "string" && v.length > 0 && v.length <= 80 ? v : undefined);

export const Route = createFileRoute("/work/")({
  validateSearch: (search: Record<string, unknown>): CaseFilter => {
    const out: CaseFilter = {};
    const group = str(search["group"]);
    const domain = str(search["domain"]);
    const stack = str(search["stack"]);
    const q = str(search["q"]);
    if (group) out.group = group;
    if (domain) out.domain = domain;
    if (stack) out.stack = stack;
    if (q) out.q = q;
    return out;
  },
  head: ({ match }) => {
    const lang = langOf(match);
    const m = copy[lang].meta;
    return seo({ lang, title: m.workTitle, description: m.workDesc, path: "/work" });
  },
  component: WorkPage,
});

function Options({ label, value, options, onPick, allLabel }: {
  label: string; value: string | undefined; options: [string, string][]; onPick: (v: string | undefined) => void; allLabel: string;
}) {
  const btn = (active: boolean) =>
    cn(
      "rounded-sm text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
      active ? "text-foreground underline decoration-primary underline-offset-[6px]" : "text-muted-foreground hover:text-foreground",
    );
  return (
    <div role="group" aria-label={label} className="grid gap-3 border-t border-border py-5 md:grid-cols-12">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground md:col-span-2">{label}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2 md:col-span-10">
        <button type="button" aria-pressed={!value} className={btn(!value)} onClick={() => onPick(undefined)}>{allLabel}</button>
        {options.map(([v, l]) => (
          <button key={v} type="button" aria-pressed={value === v} className={btn(value === v)} onClick={() => onPick(value === v ? undefined : v)}>{l}</button>
        ))}
      </div>
    </div>
  );
}

function WorkPage() {
  const { lang } = useT();
  const c = copy[lang];
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (key: keyof CaseFilter, v: string | undefined) =>
    navigate({ to: ".", search: (prev) => { const next = { ...prev }; if (v) next[key] = v; else delete next[key]; return next; }, replace: true, resetScroll: false });
  const results = filterCases(lang, search);
  const hasFilters = Object.keys(search).length > 0;

  return (
    <div className="min-h-screen overflow-x-hidden">
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-6xl px-6 pb-14 pt-16 sm:pt-24">
          <Eyebrow n="↘">{c.work.eyebrow}</Eyebrow>
          <h1 className="mt-8 max-w-4xl text-balance font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">{c.work.title}</h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{c.work.lead}</p>
        </section>

        <section aria-label={c.work.filters} className="mx-auto max-w-6xl px-6">
          <label className="flex items-center gap-4 border-b border-foreground/30 pb-4 focus-within:border-primary">
            <Search aria-hidden className="h-5 w-5 text-muted-foreground" />
            <span className="sr-only">{c.work.search}</span>
            <input
              type="search"
              maxLength={80}
              defaultValue={search.q ?? ""}
              placeholder={c.work.searchPlaceholder}
              onChange={(e) => set("q", e.target.value.trim() || undefined)}
              className="w-full bg-transparent font-display text-xl outline-hidden placeholder:text-muted-foreground/60 sm:text-2xl"
            />
          </label>
          <div className="mt-6">
            <Options label={c.work.group} value={search.group} allLabel={c.work.all} onPick={(v) => set("group", v)} options={GROUPS.map((g) => [g, c.groups[g][0]])} />
            <Options label={c.work.domain} value={search.domain} allLabel={c.work.all} onPick={(v) => set("domain", v)} options={DOMAINS.map((d) => [d, c.domains[d]])} />
            <Options label={c.work.stack} value={search.stack} allLabel={c.work.all} onPick={(v) => set("stack", v)} options={allStacks().slice(0, 18).map((s) => [s, s])} />
          </div>
          <div className="flex items-center justify-between border-t border-border py-5 font-mono text-xs text-muted-foreground">
            <span aria-live="polite" data-testid="result-count">{c.work.results(results.length)}</span>
            {hasFilters && (
              <Link to="/work" className="underline underline-offset-4 hover:text-foreground">{c.work.clear}</Link>
            )}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-28">
          {results.length === 0 && <p className="border-t border-border py-16 text-lg text-muted-foreground">{c.work.empty}</p>}
          {GROUPS.map((g) => {
            const items = results.filter((r) => r.group === g);
            if (items.length === 0) return null;
            return (
              <div key={g} className="mt-16 grid gap-8 md:grid-cols-12">
                <div className="md:col-span-3">
                  <h2 className="font-display text-2xl font-bold">{c.groups[g][0]}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{c.groups[g][1]}</p>
                  <p className="mt-4 font-mono text-xs text-primary">{String(items.length).padStart(2, "0")}</p>
                </div>
                <ol className="border-t border-border md:col-span-9">
                  {items.map((item, i) => <CaseRow key={item.slug} c={item} lang={lang} index={i} />)}
                </ol>
              </div>
            );
          })}
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
