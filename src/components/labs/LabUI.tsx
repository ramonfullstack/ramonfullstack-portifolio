import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { useT } from "@/lib/i18n/use-lang";
import type { LabProject } from "@/lib/labs/data";
import { cn } from "@/lib/utils";

export const LabHeader = SiteHeader;
export const LabFooter = SiteFooter;

export function StatusBadges({
  className,
}: {
  lab?: Pick<LabProject, "status" | "mode">;
  className?: string;
}) {
  const { t } = useT();
  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground",
        className,
      )}
    >
      <span className="inline-flex items-center gap-1.5 text-primary">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
        {t.status.demo}
      </span>
      <span aria-hidden>·</span>
      <span>{t.status.simulated}</span>
      <span aria-hidden>·</span>
      <span>{t.status.pending}</span>
    </p>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}

export function DemoFrame({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  const { t } = useT();
  return (
    <div>
      <div className="flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{description}</p>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
          {t.status.local}
        </span>
      </div>
      <div className="pt-7">{children}</div>
    </div>
  );
}

export function ArchitectureDiagram({ steps }: { steps: LabProject["architecture"] }) {
  const { t } = useT();
  return (
    <ol
      className="mt-10 grid gap-x-10 border-t border-border md:grid-cols-3"
      aria-label={t.labs.diagramLabel}
    >
      {steps.map((step, index) => (
        <li key={step.name} className="border-b border-border py-6">
          <span className="font-mono text-xs text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 font-display text-lg font-bold">{step.name}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function RepositoryAction() {
  const { t } = useT();
  return (
    <span
      className="inline-flex cursor-not-allowed items-center text-sm text-muted-foreground"
      aria-disabled="true"
      title={t.lab.repoPendingTitle}
    >
      {t.lab.repoPending}
    </span>
  );
}

export function BackToLabs() {
  const { t } = useT();
  return (
    <Link
      to="/labs"
      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground"
    >
      <ArrowLeft className="h-4 w-4" /> {t.lab.back}
    </Link>
  );
}

export function FieldLabel({ children, htmlFor }: { children: ReactNode; htmlFor: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted-foreground"
    >
      {children}
    </label>
  );
}

export const inputClass =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-hidden transition placeholder:text-muted-foreground/60 focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/30 disabled:opacity-50";
export const secondaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition hover:border-foreground disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
