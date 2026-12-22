import Link from "next/link";
import { Arrow } from "@/components/site/Arrow";
import { ContactLink } from "@/components/site/ContactLink";
import { Icon, type IconName } from "@/components/site/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { type Lang, localePath } from "@/content/i18n";
import { offer } from "@/content/offer";
import { container, h2, sectionY } from "@/lib/ui";

/** Cztery sprawdzalne fakty pod hero; każdy prowadzi do projektu albo certyfikatu. */
export function ProofBar({ lang }: { lang: Lang }) {
  return (
    <ul className="grid border-t border-border-on-dark sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-8">
      {offer[lang].proofs.map((p) => (
        <li key={p.value} className="border-b border-border-on-dark lg:border-b-0">
          <Link href={localePath(lang, p.href)} className="group flex h-full flex-col gap-1 py-4 lg:py-5">
            <span className="flex items-center gap-2.5 font-display text-[clamp(20px,1.6vw,22px)] font-extrabold leading-[1.15] tracking-[-0.015em] transition-colors group-hover:text-accent">
              {p.value}
              <Arrow className="w-4 shrink-0 text-text-muted-on-dark transition-transform duration-200 group-hover:translate-x-1" />
            </span>
            <span className="max-w-[36ch] text-[14px] leading-[145%] text-text-muted-on-dark">{p.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Risk({ lang }: { lang: Lang }) {
  const t = offer[lang].risk;
  return (
    <section id="bezpieczenstwo" aria-labelledby="bezpieczenstwo-tytul" className="scroll-mt-[72px] bg-white">
      <div className={`${container} ${sectionY} flex flex-col gap-12`}>
        <Reveal className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="bezpieczenstwo-tytul" className={`${h2} mark-heading text-balance`}>{t.title}</h2>
          <p className="max-w-[52ch] text-[16px] leading-[155%] text-text-muted">{t.lead}</p>
        </Reveal>
        <RevealGroup as="ul" className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          {t.items.map((item) => (
            <RevealItem as="li" key={item.title} className="flex gap-5">
              <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xs bg-ink text-accent">
                <Icon name={item.icon as IconName} className="size-[22px]" />
              </span>
              <div>
                <h3 className="font-display text-[22px] font-bold leading-[1.2]">{item.title}</h3>
                <p className="mt-2 max-w-[48ch] text-[16px] leading-[160%] text-text-muted">{item.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="flex flex-col gap-4 border-l-4 border-accent bg-paper p-6 md:flex-row md:items-center md:justify-between md:gap-12 md:p-8">
          <div>
            <p className="font-display text-[22px] font-bold leading-[1.2]">{t.iso.title}</p>
            <p className="mt-2 max-w-[64ch] text-[16px] leading-[155%] text-text-muted">{t.iso.text}</p>
          </div>
          <Link href={localePath(lang, "/#certyfikaty")} className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 text-[15px] font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
            {t.iso.link}
            <Arrow dir="down" className="transition-transform duration-200 group-hover:translate-y-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/** Trzy etapy współpracy z zakresem i wynikiem. */
export function Start({ lang }: { lang: Lang }) {
  const t = offer[lang].start;
  return (
    <section id="start" aria-labelledby="start-tytul" className="scroll-mt-[72px] bg-ink text-text-on-dark">
      <div className={`${container} ${sectionY} flex flex-col gap-12`}>
        <Reveal className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="start-tytul" className={`${h2} mark-heading text-balance`}>{t.title}</h2>
          <p className="max-w-[52ch] text-[16px] leading-[155%] text-text-muted-on-dark">{t.lead}</p>
        </Reveal>
        <RevealGroup as="ol" className="grid gap-4 lg:grid-cols-3">
          {t.steps.map((s, i) => (
            <RevealItem as="li" key={s.title} className="flex flex-col rounded-xs border border-border-on-dark bg-ink-soft p-6 md:p-7">
              <span aria-hidden="true" className="grid size-8 place-items-center rounded-xs bg-accent font-display text-[16px] font-extrabold text-on-accent">{i + 1}</span>
              <h3 className="mt-5 font-display text-[24px] font-bold leading-[1.2]">{s.title}</h3>
              <p className="mb-6 mt-4 text-[16px] leading-[160%] text-text-muted-on-dark">{s.text}</p>
              <div className="mt-auto border-t border-border-on-dark pt-4">
                <p className="text-[14px] font-semibold text-text-muted-on-dark">{t.resultLabel}</p>
                <p className="mt-1 text-[16px] leading-[150%]">{s.result}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <ContactLink href={localePath(lang, "/#kontakt")} topic={0} className="inline-flex min-h-[52px] items-center rounded-xs bg-accent px-6 text-[16px] font-semibold text-on-accent transition-colors hover:bg-[#ff8a3d]">
            {t.cta}
          </ContactLink>
        </Reveal>
      </div>
    </section>
  );
}
