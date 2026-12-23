"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Icon } from "@/components/site/Icon";
import { approvalDemo, type Decision } from "@/content/approval-demo";
import type { Lang } from "@/content/i18n";
import { container, h2, sectionY } from "@/lib/ui";

const STEP_MS = 1100;
const DECISIONS: Decision[] = ["approve", "limit", "stop"];

/**
 * Pokaz pod hero: agent obsługuje zapytanie, trafia na granicę swoich zasad i czeka na decyzję gościa.
 * Startuje sam, gdy wjedzie w widok; przy ograniczonym ruchu od razu pokazuje pytanie.
 */
export function ApprovalDemo({ lang }: { lang: Lang }) {
  const t = approvalDemo[lang];
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [played, setPlayed] = useState(0);
  const [decision, setDecision] = useState<Decision | null>(null);

  const total = t.steps.length;
  const shown = reduce ? total : played;
  const waiting = shown >= total;

  useEffect(() => {
    if (!inView || reduce || played >= total) return;
    const timer = window.setTimeout(() => setPlayed((n) => n + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [inView, reduce, played, total]);

  const restart = () => {
    setDecision(null);
    setPlayed(0);
  };

  return (
    <section id="demo" aria-labelledby="demo-tytul" className="scroll-mt-[72px] bg-paper">
      <div className={`${container} ${sectionY} grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-20`}>
        <div className="flex flex-col gap-6">
          <h2 id="demo-tytul" className={`${h2} mark-heading text-balance`}>{t.title}</h2>
          <p className="max-w-[48ch] text-[17px] leading-[165%] text-text-primary/85">{t.lead}</p>
          <p className="text-[17px] font-semibold">{t.prompt}</p>
          <p className="text-[14px] text-text-muted">{t.note}</p>
        </div>

        <div ref={ref} className="overflow-hidden rounded-xs bg-ink text-text-on-dark shadow-[0_30px_60px_-30px_rgba(14,23,38,0.55)]">
          <div className="flex gap-4 border-b border-border-on-dark bg-ink-soft p-5 md:p-6">
            <Icon name="mail" className="mt-0.5 size-5 shrink-0 text-accent" />
            <div className="flex flex-col gap-1.5">
              <p className="text-[14px] font-semibold text-text-muted-on-dark">{t.inbox}</p>
              <p className="text-[16px] leading-[150%]">{t.message}</p>
            </div>
          </div>

          <div className="p-5 md:p-6">
            <div className="mb-2 flex min-h-[44px] items-center justify-between gap-4">
              <p className="text-[14px] font-semibold text-text-muted-on-dark">{t.log}</p>
              {!waiting && (
                <button type="button" onClick={() => setPlayed(total)} className="inline-flex min-h-[44px] cursor-pointer items-center text-[14px] font-semibold text-text-muted-on-dark underline underline-offset-4 transition-colors hover:text-accent">
                  {t.skip}
                </button>
              )}
            </div>
            {/* Wszystkie kroki są w układzie od początku, żeby karta nie zmieniała wysokości. */}
            <ol aria-live="polite" className="flex flex-col gap-3">
              {t.steps.map((step, i) => {
                const visible = i < shown;
                const blocked = i === total - 1;
                return (
                  <li
                    key={step}
                    aria-hidden={!visible}
                    className={`flex items-start gap-3 text-[15px] leading-[150%] transition-[opacity,transform] duration-300 ease-out ${visible ? "opacity-100" : "translate-y-1 opacity-0"} ${blocked ? "font-semibold text-accent" : ""}`}
                  >
                    <Icon name={blocked ? "users" : "check"} className={`mt-0.5 size-[18px] shrink-0 ${blocked ? "" : "text-text-muted-on-dark"}`} />
                    {step}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="flex min-h-[196px] flex-col justify-center border-t border-border-on-dark p-5 sm:min-h-[148px] md:p-6">
            <div aria-live="polite">
              {decision && <p className="text-[16px] font-semibold leading-[150%]">{t.results[decision]}</p>}
            </div>
            {decision ? (
              <button
                type="button"
                onClick={restart}
                className="mt-2 inline-flex min-h-[44px] cursor-pointer items-center self-start text-[15px] font-semibold text-text-muted-on-dark underline underline-offset-4 transition-colors hover:text-accent"
              >
                {t.restart}
              </button>
            ) : (
              <div className={`flex flex-col gap-4 transition-opacity duration-300 ${waiting ? "" : "opacity-40"}`}>
                <p className="text-[16px] font-semibold">{t.question}</p>
                <div className="flex flex-wrap gap-3">
                  {DECISIONS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      disabled={!waiting}
                      onClick={() => setDecision(d)}
                      className="inline-flex min-h-[48px] cursor-pointer items-center rounded-xs border border-white/40 px-5 text-[15px] font-semibold transition-[background-color,border-color,color] duration-200 hover:border-accent hover:bg-accent hover:text-on-accent disabled:cursor-default disabled:hover:border-white/40 disabled:hover:bg-transparent disabled:hover:text-text-on-dark"
                    >
                      {t.options[d]}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
