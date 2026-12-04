import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  CircleAlert,
  Code2,
  MessageSquareText,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import {
  ArchitectureDiagram,
  BackToLabs,
  DemoFrame,
  LabFooter,
  LabHeader,
  RepositoryAction,
  SectionTitle,
  StatusBadges,
} from "@/components/labs/LabUI";
import { RagDemo } from "@/components/labs/demos/RagDemo";
import { McpDemo } from "@/components/labs/demos/McpDemo";
import { PipelineDemo } from "@/components/labs/demos/PipelineDemo";
import { WorkflowDemo } from "@/components/labs/demos/WorkflowDemo";
import { FintechDemo } from "@/components/labs/demos/FintechDemo";
import { getLab, type LabSlug } from "@/lib/labs/data";
import { getLocalizedLab } from "@/lib/labs/localized";
import { messages } from "@/lib/i18n/messages";
import { langOf, seo } from "@/lib/i18n/seo";
import { useT } from "@/lib/i18n/use-lang";
import type { Lang } from "@/lib/i18n";
import ragReadme from "@/content/labs/rag.README.md?raw";
import mcpReadme from "@/content/labs/mcp.README.md?raw";
import pipelineReadme from "@/content/labs/pipeline.README.md?raw";
import langgraphReadme from "@/content/labs/langgraph.README.md?raw";
import fintechReadme from "@/content/labs/fintech.README.md?raw";
import ragReadmeEn from "@/content/labs/rag.README.en.md?raw";
import mcpReadmeEn from "@/content/labs/mcp.README.en.md?raw";
import pipelineReadmeEn from "@/content/labs/pipeline.README.en.md?raw";
import langgraphReadmeEn from "@/content/labs/langgraph.README.en.md?raw";
import fintechReadmeEn from "@/content/labs/fintech.README.en.md?raw";
import ragReadmeEs from "@/content/labs/rag.README.es.md?raw";
import mcpReadmeEs from "@/content/labs/mcp.README.es.md?raw";
import pipelineReadmeEs from "@/content/labs/pipeline.README.es.md?raw";
import langgraphReadmeEs from "@/content/labs/langgraph.README.es.md?raw";
import fintechReadmeEs from "@/content/labs/fintech.README.es.md?raw";

const readmes: Record<Lang, Record<LabSlug, string>> = {
  pt: { rag: ragReadme, mcp: mcpReadme, pipeline: pipelineReadme, langgraph: langgraphReadme, fintech: fintechReadme },
  en: { rag: ragReadmeEn, mcp: mcpReadmeEn, pipeline: pipelineReadmeEn, langgraph: langgraphReadmeEn, fintech: fintechReadmeEn },
  es: { rag: ragReadmeEs, mcp: mcpReadmeEs, pipeline: pipelineReadmeEs, langgraph: langgraphReadmeEs, fintech: fintechReadmeEs },
};

export const Route = createFileRoute("/labs/$slug")({
  loader: ({ params }) => {
    const lab = getLab(params.slug);
    if (!lab) throw notFound();
    return { lab };
  },
  head: ({ match, params }) => {
    const lang = langOf(match);
    const lab = getLocalizedLab(lang, params.slug);
    const m = messages[lang].meta;
    const head = seo({
      lang,
      title: lab ? `${lab.shortTitle} — AI Lab | Ramon Santos` : m.labNotFound,
      description: lab?.tagline ?? m.labFallbackDesc,
      path: `/labs/${params.slug}`,
      type: "article",
    });
    return lab ? head : { ...head, meta: [...head.meta, { name: "robots", content: "noindex" }] };
  },
  component: LabDetailPage,
});

function LabDemo({ slug }: { slug: LabSlug }) {
  if (slug === "rag") return <RagDemo />;
  if (slug === "mcp") return <McpDemo />;
  if (slug === "pipeline") return <PipelineDemo />;
  if (slug === "langgraph") return <WorkflowDemo />;
  return <FintechDemo />;
}

function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`mx-auto max-w-6xl px-6 py-16 sm:py-20 ${className}`}>{children}</section>
  );
}

function LabDetailPage() {
  const { lab: baseLab } = Route.useLoaderData();
  const { lang, t } = useT();
  const lab = getLocalizedLab(lang, baseLab.slug) ?? baseLab;
  const [readmeOpen, setReadmeOpen] = useState(false);
  const readme = readmes[lang][lab.slug];

  const downloadReadme = () => {
    const url = URL.createObjectURL(new Blob([readme], { type: "text/markdown;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = lang === "pt" ? `${lab.slug}.README.md` : `${lab.slug}.README.${lang}.md`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen">
      <LabHeader />
      <main>
        <Section className="relative pb-10 pt-12 sm:pt-16">
          <BackToLabs />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div>
              <StatusBadges lab={lab} />
              <p className="mt-7 font-mono text-xs uppercase tracking-widest text-primary">
                Lab {lab.index} · {t.lab.authored}
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.02] sm:text-6xl">
                {lab.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                {lab.description}
              </p>
            </div>
            <div className="border-l border-border pl-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                {t.lab.transparency}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {lab.integrationNote}
              </p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              {t.lab.openDemo} <ArrowUpRight className="h-4 w-4" />
            </a>
            <RepositoryAction />
            <Link
              to="/interview-lab"
              search={{ lab: lab.slug }}
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition hover:border-primary"
            >
              <MessageSquareText className="h-4 w-4" /> {t.lab.practice}
            </Link>
          </div>
        </Section>

        <div className="border-t border-border">
          <Section>
            <SectionTitle
              eyebrow={t.lab.valueEyebrow}
              title={t.lab.valueTitle}
              description={lab.businessValue}
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lab.stack.map((item) => (
                <div
                  key={item}
                  className="border-b border-border py-3 font-mono text-xs"
                >
                  {item}
                </div>
              ))}
            </div>
          </Section>
        </div>

        <Section>
          <SectionTitle
            eyebrow={t.lab.archEyebrow}
            title={t.lab.archTitle}
            description={t.lab.archLead}
          />
          <ArchitectureDiagram steps={lab.architecture} />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {lab.decisions.map((decision) => (
              <article
                key={decision.title}
                className="border-l border-border pl-5"
              >
                <h3 className="font-display text-lg font-bold">{decision.title}</h3>
                <p className="mt-3 text-sm leading-relaxed">{decision.decision}</p>
                <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                  <strong className="text-accent">Trade-off: </strong>
                  {decision.tradeoff}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <div id="demo" className="scroll-mt-24 border-y border-border bg-card/30">
          <Section>
            <LabDemo slug={lab.slug} />
          </Section>
        </div>

        <Section>
          <SectionTitle
            eyebrow={t.lab.contractsEyebrow}
            title={t.lab.contractsTitle}
          />
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="border-l border-border pl-5">
              <h3 className="flex items-center gap-2 font-display font-bold">
                <Code2 className="h-4 w-4 text-primary" /> {t.lab.input}
              </h3>
              <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-muted-foreground">
                {lab.exampleInput}
              </pre>
            </div>
            <div className="border-l border-border pl-5">
              <h3 className="flex items-center gap-2 font-display font-bold">
                <ArrowUpRight className="h-4 w-4 text-primary" /> {t.lab.output}
              </h3>
              <pre className="mt-4 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-muted-foreground">
                {lab.exampleOutput}
              </pre>
            </div>
          </div>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {lab.failures.map((failure) => (
              <div key={failure.scenario} className="grid gap-2 py-5 sm:grid-cols-[0.65fr_1.35fr]">
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <CircleAlert className="h-4 w-4 shrink-0 text-accent" />
                  {failure.scenario}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{failure.behavior}</p>
              </div>
            ))}
          </div>
        </Section>

        <div className="border-t border-border">
          <Section>
            <SectionTitle eyebrow={t.lab.deepEyebrow} title={t.lab.deepTitle} />
            <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {lab.deepDive.map((topic) => (
                <article key={topic.title} className="border-t border-border pt-6">
                  <h3 className="font-display text-xl font-bold">{topic.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{topic.text}</p>
                </article>
              ))}
            </div>
          </Section>
        </div>

        <Section>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionTitle
              eyebrow={t.lab.docsEyebrow}
              title={t.lab.docsTitle}
              description={t.lab.docsLead}
            />
            <button
              type="button"
              onClick={downloadReadme}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm transition hover:border-primary"
            >
              <ArrowDownToLine className="h-4 w-4" /> {t.lab.download}
            </button>
          </div>
          <div className="mt-8 border-y border-border">
            <button
              type="button"
              className="flex w-full items-center justify-between py-5 text-left"
              onClick={() => setReadmeOpen(!readmeOpen)}
              aria-expanded={readmeOpen}
            >
              <span className="flex items-center gap-2 font-mono text-xs">
                <BookOpen className="h-4 w-4 text-primary" />
                {lang === "pt" ? `${lab.slug}.README.md` : `${lab.slug}.README.${lang}.md`}
              </span>
              <ChevronDown className={`h-4 w-4 transition ${readmeOpen ? "rotate-180" : ""}`} />
            </button>
            {readmeOpen && (
              <pre className="max-h-[42rem] overflow-auto whitespace-pre-wrap break-words border-t border-border p-5 font-mono text-xs leading-relaxed text-muted-foreground">
                {readme}
              </pre>
            )}
          </div>
        </Section>

        <div className="border-t border-border">
          <Section>
            <SectionTitle
              eyebrow="Interview Lab"
              title={t.lab.interviewTitle}
              description={t.lab.interviewLead}
            />
            <div className="mt-8 border-t border-border">
              {lab.interview.map((item, index) => (
                <details
                  key={item.question}
                  className="group border-b border-border py-5"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-4 font-display font-bold">
                    <span className="font-mono text-xs text-primary">Q{index + 1}</span>
                    <span className="flex-1">{item.question}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
            <Link
              to="/interview-lab"
              search={{ lab: lab.slug }}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              {t.lab.practiceMode} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Section>
        </div>
      </main>
      <LabFooter />
    </div>
  );
}
