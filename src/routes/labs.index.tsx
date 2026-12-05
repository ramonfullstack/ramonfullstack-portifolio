import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { ArchitectureDiagram, LabFooter, LabHeader, StatusBadges } from "@/components/labs/LabUI";
import { external } from "@/components/site/SiteChrome";
import { messages } from "@/lib/i18n/messages";
import { langOf, seo } from "@/lib/i18n/seo";
import { useT } from "@/lib/i18n/use-lang";
import { getLabs } from "@/lib/labs/localized";
import { GITHUB_URL, githubHandle } from "@/lib/site/contact";

export const Route = createFileRoute("/labs/")({
  head: ({ match }) => {
    const lang = langOf(match);
    const m = messages[lang].meta;
    return seo({ lang, title: m.labsTitle, description: m.labsDesc, path: "/labs" });
  },
  component: LabsPage,
});

function LabsPage() {
  const { lang, t } = useT();
  const labs = getLabs(lang);
  return (
    <div className="min-h-screen">
      <LabHeader />
      <main>
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pb-28 sm:pt-24">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {t.labs.eyebrow}
          </p>
          <h1 className="mt-8 max-w-4xl break-words font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
            {t.labs.title1}
            <br />
            <span className="text-primary">{t.labs.title2}</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t.labs.lead}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#catalogo"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              {t.labs.explore} <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              to="/interview-lab"
              className="text-sm underline decoration-border underline-offset-[6px] transition hover:decoration-primary"
            >
              {t.labs.openInterview}
            </Link>
          </div>
          <ul className="mt-16 flex flex-wrap gap-x-10 gap-y-3 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
            {t.labs.principles.map((item) => (
              <li key={item}>— {item}</li>
            ))}
          </ul>
        </section>

        <section id="catalogo" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {t.labs.catalog}
                </p>
                <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">{t.labs.catalogTitle}</h2>
              </div>
              <p className="text-muted-foreground">{t.labs.catalogLead}</p>
            </div>
            <ol className="mt-14 border-t border-border">
              {labs.map((lab) => (
                <li key={lab.slug} className="grid gap-5 border-b border-border py-10 md:grid-cols-[4rem_1fr_1.2fr] md:gap-10">
                  <span className="font-display text-3xl font-bold text-muted-foreground">{lab.index}</span>
                  <div>
                    <h3 className="font-display text-2xl font-bold leading-tight">{lab.title}</h3>
                    <p className="mt-2 text-sm text-primary">{lab.tagline}</p>
                    <StatusBadges lab={lab} className="mt-5" />
                  </div>
                  <div>
                    <p className="leading-relaxed text-muted-foreground">{lab.description}</p>
                    <p className="mt-4 font-mono text-xs text-muted-foreground">
                      {lab.stack.slice(0, 4).join(" · ")}
                    </p>
                    <div className="mt-6 flex items-center gap-6">
                      <Link
                        to="/labs/$slug"
                        params={{ slug: lab.slug }}
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-primary"
                      >
                        {t.labs.openDemo}
                        <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
                      </Link>
                      <span className="font-mono text-[11px] text-muted-foreground">{t.labs.readme}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{t.labs.flow}</p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight">{t.labs.flowTitle}</h2>
            <ArchitectureDiagram steps={t.labs.flowSteps} />
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <a href={GITHUB_URL} {...external} className="underline decoration-border underline-offset-[6px] transition hover:decoration-primary">
                GitHub {githubHandle()}
              </a>
              <span className="text-muted-foreground">{t.labs.reposPending}</span>
            </div>
          </div>
        </section>
      </main>
      <LabFooter />
    </div>
  );
}
