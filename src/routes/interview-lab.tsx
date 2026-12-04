import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  RotateCcw,
} from "lucide-react";
import { useMemo, useState } from "react";
import { LabFooter, LabHeader, inputClass, secondaryButtonClass } from "@/components/labs/LabUI";
import { getLab, type LabSlug } from "@/lib/labs/data";
import { getLabs, getLocalizedLab } from "@/lib/labs/localized";
import { messages } from "@/lib/i18n/messages";
import { langOf, seo } from "@/lib/i18n/seo";
import { useT } from "@/lib/i18n/use-lang";

type InterviewSearch = { lab?: LabSlug };

export const Route = createFileRoute("/interview-lab")({
  validateSearch: (search: Record<string, unknown>): InterviewSearch => {
    const lab =
      typeof search["lab"] === "string" && getLab(search["lab"])
        ? (search["lab"] as LabSlug)
        : null;
    return lab ? { lab } : {};
  },
  head: ({ match }) => {
    const lang = langOf(match);
    const m = messages[lang].meta;
    return seo({ lang, title: m.interviewTitle, description: m.interviewDesc, path: "/interview-lab" });
  },
  component: InterviewLabPage,
});

function InterviewLabPage() {
  const search = Route.useSearch();
  const [slug, setSlug] = useState<LabSlug>(search.lab ?? "rag");
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [confidence, setConfidence] = useState<Record<string, number>>({});
  const { lang, t } = useT();
  const labs = getLabs(lang);
  const lab = getLocalizedLab(lang, slug) ?? getLab(slug)!;
  const question = lab.interview[index]!;
  const completed = useMemo(
    () => Object.values(confidence).filter((value) => value >= 2).length,
    [confidence],
  );

  const selectLab = (next: LabSlug) => {
    setSlug(next);
    setIndex(0);
    setVisible(false);
  };
  const move = (direction: number) => {
    setIndex((current) => (current + direction + lab.interview.length) % lab.interview.length);
    setVisible(false);
  };
  const key = `${slug}-${index}`;

  return (
    <div className="min-h-screen">
      <LabHeader />
      <main className="relative">
        <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <Link
            to="/labs"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> {t.interview.back}
          </Link>
          <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                Interview Lab
              </p>
              <h1 className="mt-4 font-display text-5xl font-extrabold leading-none sm:text-6xl">
                {t.interview.h1}
                <br />
                <span className="text-primary">{t.interview.h2}</span>
                <br />
                {t.interview.h3}
              </h1>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                {t.interview.lead}
              </p>
              <div className="mt-8">
                <label
                  htmlFor="interview-lab"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted-foreground"
                >
                  {t.interview.project}
                </label>
                <select
                  id="interview-lab"
                  className={inputClass}
                  value={slug}
                  onChange={(event) => selectLab(event.target.value as LabSlug)}
                >
                  {labs.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.shortTitle}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mt-8 border-t border-border pt-6">
                <p className="font-display text-3xl font-bold text-primary">
                  {completed}
                  <span className="text-lg text-muted-foreground">
                    {" "}
                    / {labs.reduce((sum, item) => sum + item.interview.length, 0)}
                  </span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t.interview.progress}
                </p>
                <p className="mt-3 font-mono text-[10px] text-muted-foreground">
                  {t.interview.volatile}
                </p>
              </div>
            </div>
            <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-primary">{lab.shortTitle}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {index + 1} / {lab.interview.length}
                </span>
              </div>
              <div className="mt-10 min-h-36">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  {t.interview.question}
                </p>
                <h2 className="mt-4 font-display text-3xl font-bold leading-tight">
                  {question.question}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setVisible(!visible)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {visible ? t.interview.hide : t.interview.reveal}
              </button>
              {visible && (
                <div
                  className="mt-6 border-l-2 border-primary pl-5"
                  aria-live="polite"
                >
                  <p className="font-mono text-[10px] uppercase tracking-widest text-primary">
                    {t.interview.model}
                  </p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{question.answer}</p>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-5">
                    {t.interview.levels.map((label, level) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setConfidence((current) => ({ ...current, [key]: level }))}
                        className={`rounded-full border px-4 py-2 text-xs transition ${confidence[key] === level ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"}`}
                      >
                        {level === 2 && <Check className="mr-1 inline h-3 w-3" />}
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
                <button type="button" onClick={() => move(-1)} className={secondaryButtonClass}>
                  <ArrowLeft className="h-4 w-4" /> {t.interview.prev}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIndex(0);
                    setVisible(false);
                  }}
                  className="rounded-full p-3 text-muted-foreground hover:text-primary"
                  aria-label={t.interview.restart}
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => move(1)} className={secondaryButtonClass}>
                  {t.interview.next} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          <ol className="mt-16 grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
            {t.interview.steps.map(([title, text]) => (
              <li key={title} className="text-sm text-muted-foreground">
                <strong className="block font-display text-base text-foreground">{title}</strong>
                <span className="mt-1 block">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </main>
      <LabFooter />
    </div>
  );
}
