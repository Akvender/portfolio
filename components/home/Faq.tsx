import { Arrow } from "@/components/site/Arrow";
import { Reveal } from "@/components/site/Reveal";
import { faq } from "@/content/faq";
import type { Lang } from "@/content/i18n";
import { container, h2, sectionY } from "@/lib/ui";

/** Częste pytania w natywnych <details>: działają z klawiatury i bez JS. */
export function Faq({ lang }: { lang: Lang }) {
  const t = faq[lang];
  return (
    <section id="pytania" aria-labelledby="pytania-tytul" className="scroll-mt-[72px] bg-white">
      <div className={`${container} ${sectionY} grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20`}>
        <Reveal>
          <h2 id="pytania-tytul" className={`${h2} mark-heading text-balance`}>{t.title}</h2>
        </Reveal>
        <Reveal delay={0.05} className="border-t border-border">
          {t.items.map((item) => (
            <details key={item.q} className="group border-b border-border">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-[19px] font-bold leading-[1.3] md:text-[21px] [&::-webkit-details-marker]:hidden">
                {item.q}
                <Arrow dir="down" className="shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="max-w-[62ch] pb-6 text-[16px] leading-[165%] text-text-muted">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
