"use client";

import { useId, useState } from "react";
import { ContactLink } from "@/components/site/ContactLink";
import { Reveal } from "@/components/site/Reveal";
import { type Lang, localePath } from "@/content/i18n";
import { visuals } from "@/content/visuals";
import { container, h2, sectionY } from "@/lib/ui";

const MAX_COUNT = 100000;
const MAX_MINUTES = 480;
const HOURS_PER_DAY = 8;

const parse = (raw: string, max: number) => Math.min(max, Math.max(0, Number(raw) || 0));

/** Szacunek czasu pracy ręcznej: liczba spraw × minuty. Liczone w przeglądarce, nic nie jest wysyłane. */
export function Calculator({ lang }: { lang: Lang }) {
  const t = visuals[lang].calc;
  const [count, setCount] = useState("300");
  const [minutes, setMinutes] = useState("5");
  const countId = useId();
  const minutesId = useId();
  const hours = (parse(count, MAX_COUNT) * parse(minutes, MAX_MINUTES)) / 60;
  const fmt = (n: number) => n.toLocaleString(lang === "pl" ? "pl-PL" : "en-GB", { maximumFractionDigits: n < 10 ? 1 : 0 });
  const field = "min-h-[56px] w-full rounded-xs border border-text-muted/60 bg-white px-4 font-display text-[22px] font-bold outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent-strong";

  return (
    <section id="kalkulator" aria-labelledby="kalkulator-tytul" className="scroll-mt-[72px] bg-white">
      <div className={`${container} ${sectionY} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20`}>
        <Reveal>
          <h2 id="kalkulator-tytul" className={`${h2} mark-heading text-balance`}>{t.title}</h2>
          <p className="mt-5 max-w-[52ch] text-[17px] leading-[160%] text-text-muted">{t.lead}</p>
          <div className="mt-7 grid max-w-[520px] gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor={countId} className="text-[15px] font-semibold">{t.count}</label>
              <input id={countId} type="number" inputMode="numeric" min={0} max={MAX_COUNT} value={count} onChange={(e) => setCount(e.target.value)} className={field} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor={minutesId} className="text-[15px] font-semibold">{t.minutes}</label>
              <input id={minutesId} type="number" inputMode="numeric" min={0} max={MAX_MINUTES} value={minutes} onChange={(e) => setMinutes(e.target.value)} className={field} />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.05} className="rounded-xs bg-ink p-7 text-text-on-dark md:p-9">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-[15px] font-semibold text-text-muted-on-dark">{t.result}</p>
            <p className="mt-2 font-display text-[clamp(44px,6vw,72px)] font-extrabold leading-none tracking-[-0.03em] [overflow-wrap:anywhere]">
              {fmt(hours)} <span className="text-[0.45em] tracking-normal">{t.hours}</span>
            </p>
            <p className="mt-3 text-[17px]">≈ {fmt(hours / HOURS_PER_DAY)} {t.days}</p>
          </div>
          <p className="mt-5 max-w-[52ch] border-t border-border-on-dark pt-5 text-[15px] leading-[155%] text-text-muted-on-dark">{t.note}</p>
          <ContactLink href={localePath(lang, "/#kontakt")} topic={0} className="mt-6 inline-flex min-h-[52px] items-center rounded-xs bg-accent px-6 text-[16px] font-semibold text-on-accent transition-colors hover:bg-[#ff8a3d]">
            {t.cta}
          </ContactLink>
        </Reveal>
      </div>
    </section>
  );
}
