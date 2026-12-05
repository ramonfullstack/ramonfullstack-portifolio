import { ArrowUpRight, Cloud } from "lucide-react";
import { useState } from "react";
import { SectionHead } from "@/components/site/Editorial";
import { external } from "@/components/site/SiteChrome";
import { useT } from "@/lib/i18n/use-lang";
import {
  CERT_PROVIDERS,
  certCopy,
  certifications,
  isEarned,
  providerName,
  type CertProvider,
} from "@/lib/site/certifications";
import { cn } from "@/lib/utils";

const filterBtn = (active: boolean) =>
  cn(
    "rounded-sm text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
    active
      ? "text-foreground underline decoration-primary underline-offset-[6px]"
      : "text-muted-foreground hover:text-foreground",
  );

export function CertificationsSection({
  n,
  wrap,
}: {
  n: string;
  wrap: string;
}) {
  const { lang } = useT();
  const c = certCopy[lang];
  const [provider, setProvider] = useState<CertProvider | undefined>(undefined);
  const visible = provider
    ? certifications.filter((x) => x.provider === provider)
    : certifications;
  const done = certifications.filter(isEarned).length;
  const total = certifications.length;

  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-t border-border"
    >
      <div className={`${wrap} py-24 sm:py-32`}>
        <SectionHead n={n} label={c.label} title={c.title} lead={c.lead}>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {c.focus}
          </p>
          <div className="mt-8 max-w-md">
            <div className="flex items-baseline justify-between font-mono text-xs text-muted-foreground">
              <span data-testid="cert-progress">{c.progress(done, total)}</span>
              <span>{Math.round((done / total) * 100)}%</span>
            </div>
            <div
              role="progressbar"
              aria-label={c.progress(done, total)}
              aria-valuemin={0}
              aria-valuemax={total}
              aria-valuenow={done}
              className="mt-2 h-1 w-full bg-border"
            >
              <div
                className="h-1 bg-primary"
                style={{ width: `${(done / total) * 100}%` }}
              />
            </div>
          </div>
        </SectionHead>

        <div
          role="group"
          aria-label={c.filter}
          className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {c.filter}
          </span>
          <button
            type="button"
            aria-pressed={!provider}
            className={filterBtn(!provider)}
            onClick={() => setProvider(undefined)}
          >
            {c.all}
          </button>
          {CERT_PROVIDERS.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={provider === p}
              className={filterBtn(provider === p)}
              onClick={() => setProvider(provider === p ? undefined : p)}
            >
              {p === "gcp" ? "GCP" : p === "aws" ? "AWS" : "Azure"}
            </button>
          ))}
        </div>

        <ul className="mt-6 grid border-t border-border md:grid-cols-2 lg:grid-cols-3">
          {visible.map((cert) => {
            const earned = isEarned(cert);
            return (
              <li
                key={cert.id}
                className="flex flex-col border-b border-border py-7 md:pr-8"
              >
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  <Cloud aria-hidden className="h-4 w-4 text-primary" />
                  {providerName[cert.provider]}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug">
                  {cert.officialName}
                </h3>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  {[cert.code, cert.level].filter(Boolean).join(" · ")}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider",
                      earned ? "text-primary" : "text-accent",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        earned ? "bg-primary" : "bg-accent",
                      )}
                    />
                    {earned ? c.certified : c.inProgress}
                  </span>
                  {earned && cert.credlyUrl && (
                    <a
                      href={cert.credlyUrl}
                      {...external}
                      className="inline-flex items-center gap-1 text-sm text-primary"
                    >
                      {c.verify} <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-xs text-muted-foreground">{c.note}</p>
      </div>
    </section>
  );
}
