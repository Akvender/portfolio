import Link from "next/link";
import { StageAxis } from "@/components/home/Visuals";
import { Arrow } from "@/components/site/Arrow";
import { ContactLink } from "@/components/site/ContactLink";
import { Icon, type IconName } from "@/components/site/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { type Lang, localePath } from "@/content/i18n";
import { packages } from "@/content/packages";
import { container, h2, sectionY } from "@/lib/ui";

const PACKAGE_ICONS: IconName[] = ["tasks", "bolt", "server"];

/** Trzy pakiety (środkowy wyróżniony), opieka i zasady rozliczeń. */
export function Packages({ lang }: { lang: Lang }) {
  const t = packages[lang];
  return (
    <section id="start" aria-labelledby="start-tytul" className="scroll-mt-[72px] bg-ink text-text-on-dark">
      <div className={`${container} ${sectionY} flex flex-col gap-10 md:gap-12`}>
        <Reveal className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="start-tytul" className={`${h2} mark-heading text-balance`}>{t.title}</h2>
          <p className="max-w-[56ch] text-[16px] leading-[155%] text-text-muted-on-dark">{t.lead}</p>
        </Reveal>
        <Reveal>
          <StageAxis lang={lang} />
        </Reveal>
        <RevealGroup as="ul" className="grid gap-x-4 gap-y-7 lg:grid-cols-3">
          {t.items.map((p, i) => {
            const main = Boolean(p.tag);
            const muted = main ? "text-text-muted" : "text-text-muted-on-dark";
            const line = main ? "border-border" : "border-border-on-dark";
            return (
              <RevealItem as="li" key={p.name} className={`relative flex flex-col rounded-xs border p-6 md:p-7 ${main ? "border-accent bg-white text-text-primary" : "border-border-on-dark bg-ink-soft"}`}>
                <div>
                  <h3 className="flex items-center gap-3 font-display text-[22px] font-bold leading-[1.2]">
                    <Icon name={PACKAGE_ICONS[i]} className={`size-6 shrink-0 ${main ? "text-accent-strong" : "text-accent"}`} />
                    {p.name}
                  </h3>
                  {p.tag && <span className="absolute -top-4 left-6 rounded-xs bg-accent px-2.5 py-1 text-[14px] font-semibold text-on-accent">{p.tag}</span>}
                </div>
                <p className={`mt-2 text-[15px] leading-[150%] lg:min-h-[45px] ${muted}`}>{p.forWhom}</p>
                <p className="mt-5 font-display text-[clamp(24px,2.1vw,29px)] font-extrabold leading-[1.15] tracking-[-0.02em]">{p.time}</p>
                <p className={`mt-1 text-[15px] ${muted}`}>{t.quote}</p>
                <p className={`mt-5 border-t pt-5 text-[17px] font-semibold leading-[145%] ${line}`}>{p.effect}</p>
                <ul className={`mb-7 mt-4 flex flex-col gap-2.5 text-[15px] leading-[150%] ${muted}`}>
                  {p.scope.map((s) => (
                    <li key={s} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[8px] size-1.5 shrink-0 bg-accent" />
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col gap-1">
                  {p.example && (
                    <Link href={localePath(lang, p.example.href)} className="group inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold underline decoration-current/40 underline-offset-4 hover:text-accent">
                      {p.example.label}
                      <Arrow className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  )}
                  <ContactLink href={localePath(lang, "/#kontakt")} topic={0} className={`inline-flex min-h-[52px] items-center justify-center rounded-xs px-6 text-[16px] font-semibold transition-colors ${main ? "bg-accent text-on-accent hover:bg-[#ff8a3d]" : "border border-text-muted-on-dark/50 hover:border-accent hover:text-accent"}`}>
                    {p.cta}
                  </ContactLink>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
        <Reveal className="grid gap-3 border-l-4 border-accent bg-ink-soft p-6 md:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10">
          <div>
            <h3 className="font-display text-[22px] font-bold leading-[1.2]">{t.care.name}</h3>
            <p className="mt-2 text-[15px] text-text-muted-on-dark">{t.quote}</p>
          </div>
          <div className="max-w-[68ch] text-[16px] leading-[160%] text-text-muted-on-dark">
            <p>{t.care.text}</p>
          </div>
        </Reveal>
        <Reveal>
          <dl className="grid gap-6 border-t border-border-on-dark pt-8 md:grid-cols-3 md:gap-8">
            {t.terms.map((x) => (
              <div key={x.title}>
                <dt className="text-[17px] font-semibold">{x.title}</dt>
                <dd className="mt-1.5 max-w-[46ch] text-[15px] leading-[155%] text-text-muted-on-dark">{x.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
