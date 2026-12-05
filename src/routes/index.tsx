import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import photo from "@/assets/ramon.jpg";
import { CaseRow, Eyebrow, SectionHead, textLink } from "@/components/site/Editorial";
import { CertificationsSection } from "@/components/site/Certifications";
import { QaLabRow } from "@/components/site/QaLab";
import { SiteFooter, SiteHeader, WhatsAppButton, external } from "@/components/site/SiteChrome";
import { messages } from "@/lib/i18n/messages";
import { langOf, seo } from "@/lib/i18n/seo";
import { useT } from "@/lib/i18n/use-lang";
import { getLabs } from "@/lib/labs/localized";
import { cases, getCase } from "@/lib/site/cases";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, WHATSAPP_DISPLAY, socials, whatsappHref } from "@/lib/site/contact";
import { experience, stack } from "@/lib/site/content";
import { copy } from "@/lib/site/copy";

export const Route = createFileRoute("/")({
  head: ({ match }) => {
    const lang = langOf(match);
    const m = messages[lang].meta;
    return seo({ lang, title: m.homeTitle, description: m.homeDesc, ogDescription: m.homeOg, path: "/" });
  },
  component: Index,
});

const wrap = "mx-auto max-w-6xl px-6";

function Index() {
  const { lang, t } = useT();
  const c = copy[lang];
  const labs = getLabs(lang);
  const featured = cases.filter((x) => x.featured && x.group === "professional");
  const product = cases.filter((x) => x.featured && x.group === "products");

  return (
    <div className="min-h-screen overflow-x-hidden">
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className={`${wrap} pb-20 pt-14 sm:pt-20`}>
          <p className="animate-rise font-mono text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">{c.hero.role}</p>
          <div className="mt-10 grid gap-12 md:grid-cols-12 md:items-end">
            <div className="animate-rise md:col-span-7">
              <h1 className="font-display text-[clamp(3.5rem,15vw,5rem)] md:text-[clamp(4rem,8.5vw,7rem)] font-extrabold leading-[0.85] tracking-[-0.04em]">
                Ramon
                <br />
                <span className="md:pl-[12%]">Santos<span className="text-primary">.</span></span>
              </h1>
              <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{c.hero.lead}</p>
            </div>
            <figure className="animate-rise [animation-delay:150ms] md:col-span-5">
              <img src={photo} alt={t.hero.photoAlt} width={480} height={600} fetchPriority="high" className="aspect-[4/5] w-full max-w-sm object-cover md:ml-auto" />
              <figcaption className="mt-4 flex justify-between font-mono text-[11px] uppercase tracking-wider text-muted-foreground md:ml-auto md:max-w-sm">
                <span>Brasil · Remote</span>
                <span>PT · EN · ES</span>
              </figcaption>
            </figure>
          </div>
          <div className="mt-14 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
            <WhatsAppButton />
            <Link to="/work" className={`${textLink} text-sm`}>{c.hero.work} <ArrowUpRight className="h-4 w-4" /></Link>
            <a href={LINKEDIN_URL} {...external} className={`${textLink} text-sm text-muted-foreground`}>LinkedIn</a>
            <a href={GITHUB_URL} {...external} className={`${textLink} text-sm text-muted-foreground`}>GitHub</a>
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(c.hero.cvSubject)}`} className={`${textLink} text-sm text-muted-foreground`}>{c.hero.cv}</a>
          </div>
        </section>

        {/* Focus mosaic */}
        <section id="sobre" aria-label={c.focus.label} className="scroll-mt-20 border-t border-border">
          <div className={`${wrap} py-20`}>
            <Eyebrow n="01">{c.focus.label}</Eyebrow>
            <ol className="mt-12 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
              {c.focus.items.map(([name, detail], i) => (
                <li key={name} className="border-b border-r border-border p-7 sm:p-8">
                  <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 font-display text-2xl font-bold sm:text-3xl">{name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 grid gap-3 font-mono text-xs leading-loose text-muted-foreground md:grid-cols-12">
              <span className="uppercase tracking-[0.2em] text-foreground md:col-span-3">{t.about.stackLabel}</span>
              <span className="md:col-span-9">{stack.join("  ·  ")}</span>
            </p>
          </div>
        </section>

        {/* Remote */}
        <section aria-labelledby="remote-title" className="border-t border-border bg-card/40">
          <div className={`${wrap} grid gap-10 py-20 sm:py-28 md:grid-cols-12`}>
            <div className="md:col-span-3"><Eyebrow n="02">{c.remote.label}</Eyebrow></div>
            <div className="md:col-span-9">
              <h2 id="remote-title" className="text-balance font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">{c.remote.title}</h2>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{c.remote.lead}</p>
              <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-3 font-mono text-xs uppercase tracking-[0.2em]">
                {c.remote.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section id="experiencia" className="scroll-mt-20 border-t border-border">
          <div className={`${wrap} py-24 sm:py-32`}>
            <SectionHead n="03" label={c.timeline.label} title={c.timeline.title} lead={c.timeline.lead} />
            <ol className="relative mt-16 md:ml-[33.333%]">
              <span aria-hidden className="absolute bottom-0 left-[5px] top-2 w-px bg-border" />
              {experience.map((item) => (
                <li key={item.company} className="relative grid gap-3 pb-14 pl-10 last:pb-0">
                  <span aria-hidden className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full border border-primary bg-background" />
                  <p className="font-mono text-xs text-muted-foreground">{item.period[lang]} · {item.place[lang]}</p>
                  <h3 className="font-display text-2xl font-bold sm:text-3xl">{item.company}</h3>
                  <p className="text-sm text-primary">{item.role}</p>
                  <p className="max-w-2xl leading-relaxed text-muted-foreground">{item.summary[lang]}</p>
                  {item.cases?.map((slug) => {
                    const k = getCase(slug);
                    return k ? (
                      <Link key={slug} to="/work/$slug" params={{ slug }} className={`${textLink} w-fit text-sm`}>
                        {c.timeline.related}: {k.title} <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : null;
                  })}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Selected cases */}
        <section id="projetos" className="scroll-mt-20 border-t border-border">
          <div className={`${wrap} py-24 sm:py-32`}>
            <SectionHead n="04" label={c.selected.label} title={c.selected.title} lead={c.selected.lead}>
              <Link to="/work" className={`${textLink} mt-8 text-sm`}>{c.selected.all} ({cases.length}) <ArrowUpRight className="h-4 w-4" /></Link>
            </SectionHead>
            <ol className="mt-16 border-t border-border">
              {[...featured, ...product].map((x, i) => <CaseRow key={x.slug} c={x} lang={lang} index={i} />)}
            </ol>
            <QaLabRow lang={lang} />
          </div>
        </section>

        {/* Proof matrix */}
        <section aria-labelledby="proof-title" className="border-t border-border">
          <div className={`${wrap} py-24 sm:py-32`}>
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-4"><Eyebrow n="05">{c.proof.label}</Eyebrow></div>
              <div className="md:col-span-8">
                <h2 id="proof-title" className="text-balance font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">{c.proof.title}</h2>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{c.proof.lead}</p>
              </div>
            </div>
            <dl className="mt-16 border-t border-border">
              {c.proof.rows.map((row) => (
                <div key={row.area} className="grid gap-3 border-b border-border py-7 md:grid-cols-12 md:gap-8">
                  <dt className="md:col-span-4">
                    <span className="font-display text-xl font-bold">{row.area}</span>
                    <span className="mt-1 block font-mono text-[11px] text-muted-foreground">{row.stack}</span>
                  </dt>
                  <dd className="flex flex-wrap gap-x-6 gap-y-2 text-sm md:col-span-8">
                    {row.slugs.map((slug) => {
                      const k = getCase(slug);
                      return k ? <Link key={slug} to="/work/$slug" params={{ slug }} className={`${textLink} text-muted-foreground`}>{k.title}</Link> : null;
                    })}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* AI Labs */}
        <section id="ia" className="scroll-mt-20 border-t border-border">
          <div className={`${wrap} py-24 sm:py-32`}>
            <SectionHead n="06" label={c.ai.label} title={c.ai.title} lead={c.ai.lead}>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                <Link to="/labs" className={textLink}>{t.labsHome.overview} <ArrowUpRight className="h-4 w-4" /></Link>
                <Link to="/interview-lab" className={`${textLink} text-muted-foreground`}>{t.nav.interview}</Link>
              </div>
            </SectionHead>
            <ul className="mt-16 grid border-t border-border md:grid-cols-2">
              {labs.map((lab, i) => (
                <li key={lab.slug} className={i % 2 === 0 ? "md:border-r md:border-border md:pr-8" : "md:pl-8"}>
                  <Link to="/labs/$slug" params={{ slug: lab.slug }} className="group block border-b border-border py-8 focus-visible:outline-2 focus-visible:outline-ring">
                    <span className="font-mono text-xs text-muted-foreground">{lab.index}</span>
                    <h3 className="mt-3 flex items-start justify-between gap-4 font-display text-2xl font-bold transition-colors group-hover:text-primary">
                      {lab.shortTitle}
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition group-hover:rotate-45 group-hover:text-primary" />
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{lab.tagline}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Cloud certifications roadmap — every item is "in preparation" until verifiable */}
        <CertificationsSection n="07" wrap={wrap} />

        {/* Contact */}
        <section id="contato" className="scroll-mt-20 border-t border-border">
          <div className={`${wrap} py-24 sm:py-32`}>
            <Eyebrow n="08">{t.contact.label}</Eyebrow>
            <h2 className="mt-8 max-w-5xl text-balance font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-8xl">{t.contact.title}</h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">{t.contact.lead}</p>
            <div className="mt-14 grid gap-10 border-t border-border pt-10 md:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">WhatsApp</p>
                <a href={whatsappHref(lang)} {...external} className="mt-3 block font-display text-2xl font-bold transition hover:text-primary">{WHATSAPP_DISPLAY}</a>
                <WhatsAppButton className="mt-6" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{t.contact.email}</p>
                <a href={`mailto:${EMAIL}`} className="mt-3 block break-all text-lg transition hover:text-primary">{EMAIL}</a>
                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">LinkedIn</p>
                <a href={LINKEDIN_URL} {...external} className={`${textLink} mt-3 text-lg`}>LinkedIn <ArrowUpRight className="h-4 w-4" /></a>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{t.contact.elsewhere}</p>
                <ul className="mt-3 space-y-3">
                  <li>
                    <a href={GITHUB_URL} {...external} className="flex items-baseline justify-between gap-4 border-b border-border pb-3 transition hover:text-primary">
                      GitHub <span className="font-mono text-xs text-muted-foreground">@ramonfullstack</span>
                    </a>
                  </li>
                  {socials.map((s) => (
                    <li key={s.name}>
                      <a href={s.href} {...external} className="flex items-baseline justify-between gap-4 border-b border-border pb-3 transition hover:text-primary">
                        {s.name} <span className="font-mono text-xs text-muted-foreground">{s.handle}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
