import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { LANGS } from "@/lib/i18n";
import { useT } from "@/lib/i18n/use-lang";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  QA_PRODUCTION_LAB_URL,
  WHATSAPP_DISPLAY,
  socials,
  whatsappHref,
} from "@/lib/site/contact";
import { certCopy } from "@/lib/site/certifications";
import { copy } from "@/lib/site/copy";
import { cn } from "@/lib/utils";

export const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useT();
  return (
    <div role="group" aria-label={t.nav.language} className={cn("flex items-center", className)}>
      {LANGS.map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span aria-hidden className="mx-1.5 text-border">/</span>}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            lang={code}
            className={cn(
              "rounded-sm px-0.5 font-mono text-[11px] uppercase tracking-widest transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
              lang === code ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  );
}

const linkClass =
  "text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring rounded-sm";

export function SiteHeader() {
  const { lang, t } = useT();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const items = (
    <>
      <Link to="/work" className={linkClass} activeProps={{ className: "text-foreground" }} onClick={close}>
        {copy[lang].nav.work}
      </Link>
      <Link to="/" hash="experiencia" className={linkClass} onClick={close}>
        {copy[lang].nav.trajectory}
      </Link>
      <Link to="/labs" className={linkClass} activeProps={{ className: "text-foreground" }} onClick={close}>
        {t.nav.labs}
      </Link>
      <Link to="/interview-lab" className={linkClass} activeProps={{ className: "text-foreground" }} onClick={close}>
        {t.nav.interview}
      </Link>
      <a href={QA_PRODUCTION_LAB_URL} {...external} className={linkClass} onClick={close}>
        {copy[lang].nav.qa}
      </a>
      <Link to="/" hash="certifications" className={linkClass} onClick={close}>
        {certCopy[lang].nav}
      </Link>
      <Link to="/" hash="contato" className={linkClass} onClick={close}>
        {t.nav.contact}
      </Link>
    </>
  );
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <nav
        aria-label={t.nav.primary}
        className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5"
      >
        <Link to="/" className="font-display text-lg font-bold tracking-tight">
          Ramon Santos<span className="text-primary">.</span>
        </Link>
        <div className="hidden items-center gap-7 lg:flex">{items}</div>
        <div className="flex items-center gap-5">
          <a href={LINKEDIN_URL} {...external} className={cn(linkClass, "hidden sm:inline")}>
            LinkedIn
          </a>
          <a href={GITHUB_URL} {...external} className={cn(linkClass, "hidden sm:inline")}>
            GitHub
          </a>
          <LanguageSwitcher />
          <button
            type="button"
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground lg:hidden"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="flex flex-col gap-5 border-t border-border px-6 py-6 lg:hidden">
          {items}
          <a href={LINKEDIN_URL} {...external} className={linkClass}>
            LinkedIn
          </a>
        </div>
      )}
    </header>
  );
}

export function WhatsAppButton({ className }: { className?: string }) {
  const { lang, t } = useT();
  return (
    <a
      href={whatsappHref(lang)}
      {...external}
      className={cn(
        "group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
        className,
      )}
    >
      {t.hero.whatsapp}
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

export function SiteFooter() {
  const { lang, t } = useT();
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-lg font-bold">
            Ramon Santos<span className="text-primary">.</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{t.footer.role}</p>
          <p className="mt-4 text-sm text-foreground">{copy[lang].remote.title}</p>
          <p className="mt-2 font-mono text-[11px] text-muted-foreground">{t.footer.labsNote}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <li>
            <a href={LINKEDIN_URL} {...external} className={linkClass}>LinkedIn</a>
          </li>
          <li>
            <a href={GITHUB_URL} {...external} className={linkClass}>GitHub</a>
          </li>
          {socials.map((s) => (
            <li key={s.name}>
              <a href={s.href} {...external} className={linkClass}>{s.name}</a>
            </li>
          ))}
          <li>
            <a href={`mailto:${EMAIL}`} className={linkClass}>{EMAIL}</a>
          </li>
          <li className="font-mono text-xs text-muted-foreground">{WHATSAPP_DISPLAY}</li>
        </ul>
      </div>
      <p className="mx-auto max-w-6xl px-6 pb-8 font-mono text-[11px] text-muted-foreground">
        © {new Date().getFullYear()} Ramon Santos
      </p>
    </footer>
  );
}
