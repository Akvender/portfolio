import { Icon } from "@/components/site/Icon";
import { Reveal } from "@/components/site/Reveal";
import type { Lang } from "@/content/i18n";
import { visuals } from "@/content/visuals";
import { container } from "@/lib/ui";

/** Schemat „przed / po” przy procesie: pionowy na telefonie, poziomy od lg. Kroki są zwykłą listą. */
export function ProcessFlow({ project, lang }: { project: string; lang: Lang }) {
  const t = visuals[lang];
  const flow = t.flows[project];
  if (!flow) return null;
  return (
    <div className="mt-5 rounded-xs bg-paper p-5">
      <p className="text-[15px] leading-[150%] text-text-muted">
        <span className="mr-2 font-semibold text-text-primary">{t.flowBefore}</span>
        {flow.before}
      </p>
      <div className="mt-4 border-t border-border pt-4">
        <p className="text-[15px] font-semibold">{t.flowAfter}</p>
        <ol className="mt-3 flex flex-col lg:flex-row">
          {flow.steps.map((s, i) => (
            <li key={s.text} className="relative flex flex-1 items-center gap-3 pb-4 last:pb-0 lg:flex-col lg:items-start lg:gap-2.5 lg:pb-0 lg:pr-3">
              {i < flow.steps.length - 1 && <span aria-hidden="true" className="absolute left-5 top-10 h-[calc(100%-40px)] w-0.5 bg-accent lg:left-10 lg:top-[19px] lg:h-0.5 lg:w-[calc(100%-40px)]" />}
              <span aria-hidden="true" className="relative grid size-10 shrink-0 place-items-center rounded-xs bg-ink text-accent">
                <Icon name={s.icon} className="size-5" />
              </span>
              <span className="text-[14px] font-semibold leading-[135%]">{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Cztery zasady z ikonami tuż przed kontaktem. */
export function TrustBar({ lang }: { lang: Lang }) {
  const t = visuals[lang].trust;
  return (
    <section aria-label={t.label} className="border-t border-border bg-paper">
      <Reveal className={container}>
        <ul className="grid gap-x-8 gap-y-5 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:py-10">
          {t.items.map((s) => (
            <li key={s.text} className="flex items-center gap-4">
              <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xs bg-ink text-accent">
                <Icon name={s.icon} className="size-[22px]" />
              </span>
              <span className="text-[15px] font-semibold leading-[140%]">{s.text}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/** Oś współpracy nad pakietami: etapy i czas. */
export function StageAxis({ lang }: { lang: Lang }) {
  const t = visuals[lang].axis;
  return (
    <ol aria-label={t.label} className="hidden gap-y-5 sm:grid sm:grid-cols-4">
      {t.steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-4 sm:flex-col sm:gap-3 sm:pr-4">
          {i < t.steps.length - 1 && <span aria-hidden="true" className="absolute left-[7px] top-5 h-full w-0.5 bg-border-on-dark sm:left-4 sm:top-[7px] sm:h-0.5 sm:w-[calc(100%-16px)]" />}
          <span aria-hidden="true" className="relative mt-1 size-4 shrink-0 bg-accent sm:mt-0" />
          <span>
            <span className="block text-[17px] font-semibold leading-[130%]">{s.title}</span>
            <span className="mt-0.5 block text-[15px] text-text-muted-on-dark">{s.time}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
