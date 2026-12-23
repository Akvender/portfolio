import Link from "next/link";
import { ProcessFlow } from "@/components/home/Visuals";
import { Arrow } from "@/components/site/Arrow";
import { ContactLink } from "@/components/site/ContactLink";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { help } from "@/content/help";
import { type Lang, localePath } from "@/content/i18n";
import { container, h2 } from "@/lib/ui";

/** Rodzaje zadań, krótki opis i link do projektu, który go potwierdza. */
export function Help({ lang }: { lang: Lang }) {
  const t = help[lang];
  return (
    <section id="pomoc" aria-labelledby="pomoc-tytul" className="scroll-mt-[72px] bg-white">
      <div className={`${container} flex flex-col gap-12 py-14 md:py-20 lg:py-24`}>
        <Reveal className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="pomoc-tytul" className={`${h2} mark-heading text-balance`}>{t.title}</h2>
          <p className="max-w-[52ch] text-[16px] leading-[155%] text-text-muted">{t.lead}</p>
        </Reveal>
        <RevealGroup as="ul" className="grid gap-x-16 gap-y-12 md:grid-cols-2">
          {t.items.map((item) => (
            <RevealItem as="li" key={item.project} className="group relative flex flex-col border-t-2 border-ink pt-6">
              <h3 className="text-balance font-display text-[clamp(22px,2.2vw,28px)] font-bold leading-[1.2]">{item.task}</h3>
              <p className="mt-4 max-w-[54ch] text-[17px] leading-[160%] text-text-muted">{item.answer}</p>
              <ProcessFlow project={item.project} lang={lang} />
              <Link
                href={localePath(lang, `/projekty/${item.project}/`)}
                className="mt-4 inline-flex min-h-[44px] w-fit items-center gap-2 text-[15px] font-semibold underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
              >
                {item.link}
                <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="flex flex-col gap-6 rounded-sm bg-ink p-7 text-text-on-dark md:flex-row md:items-center md:justify-between md:gap-12 md:p-9">
          <div>
            <p className="font-display text-[24px] font-bold leading-[1.2]">{t.otherTitle}</p>
            <p className="mt-2 max-w-[58ch] text-[16px] leading-[155%] text-text-muted-on-dark">{t.otherText}</p>
          </div>
          <ContactLink href={localePath(lang, "/#kontakt")} topic={0} className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-3 rounded-xs bg-accent px-6 text-[16px] font-semibold text-on-accent transition-colors hover:bg-[#ff8a3d]">
            {t.cta}
          </ContactLink>
        </Reveal>
      </div>
    </section>
  );
}
