import type { ReactNode } from "react";
import type { Scene as SceneData } from "@/content/case-intro";
import { Icon } from "@/components/site/Icon";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
/** Kolejne elementy sceny pojawiają się co STEP ms (czysty CSS, bez JS). */
const START = 450;
const STEP = 380;

function Step({ i, className = "", children }: { i: number; className?: string; children: ReactNode }) {
  return <div className={`intro-up ${className}`} style={d(START + i * STEP)}>{children}</div>;
}

const label = "text-[13px] font-semibold text-text-muted-on-dark";
const box = "rounded-sm border border-border-on-dark bg-ink-soft p-5";
const light = "rounded-sm bg-paper p-5 text-text-primary";

function Fields({ rows }: { rows: string[][] }) {
  return (
    <dl className="mt-3 grid gap-2 text-[15px]">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 border-b border-border-on-dark pb-2 last:border-b-0 last:pb-0">
          <dt className="text-text-muted-on-dark">{k}</dt>
          <dd className="text-right font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Checks({ items, from = 1 }: { items: string[]; from?: number }) {
  return items.map((text, i) => (
    <Step key={text} i={from + i} className="flex items-start gap-2.5 px-1 text-[15px] leading-[145%] text-text-muted-on-dark">
      <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
      {text}
    </Step>
  ));
}

function Body({ s }: { s: SceneData }) {
  switch (s.kind) {
    case "sms":
      return (
        <>
          <Step i={0} className={box}><p className={label}>{s.formTitle}</p><Fields rows={s.fields} /></Step>
          <Step i={1} className="w-[88%] self-end rounded-lg rounded-br-xs bg-paper px-5 py-4 text-text-primary">
            <p className="text-[13px] font-semibold text-text-muted">{s.smsTitle}</p>
            <p className="mt-1 text-[17px] leading-[150%]">{s.sms}</p>
          </Step>
          <Checks items={s.after} from={2} />
        </>
      );
    case "chat":
      return (
        <>
          <Step i={0} className="w-[88%] self-end rounded-lg rounded-br-xs bg-paper px-5 py-4 text-[17px] leading-[150%] text-text-primary">{s.question}</Step>
          <Checks items={s.steps} />
          <Step i={1 + s.steps.length} className="w-[92%] rounded-lg rounded-bl-xs border border-border-on-dark bg-ink-soft px-5 py-4 text-[17px] leading-[150%]">{s.answer}</Step>
        </>
      );
    case "compare":
      return (
        <>
          <Step i={0} className={box}>
            <p className={label}>{s.beforeTitle}</p>
            <ol className="mt-3 flex flex-wrap gap-2">
              {s.before.map((x) => <li key={x} className="rounded-xs border border-border-on-dark px-3 py-1.5 text-[15px] text-text-muted-on-dark">{x}</li>)}
            </ol>
          </Step>
          <Step i={1} className={light}>
            <p className="text-[13px] font-semibold text-text-muted">{s.afterTitle}</p>
            <ol className="mt-3 flex flex-col gap-2.5">
              {s.after.map((x, i) => (
                <li key={x} className="flex items-center gap-3 text-[17px] font-semibold">
                  <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-xs bg-accent text-[14px] text-on-accent">{i + 1}</span>{x}
                </li>
              ))}
            </ol>
          </Step>
        </>
      );
    case "transcript":
      return (
        <>
          {s.lines.map((l, i) => (
            <Step key={l.text} i={i} className={box}>
              <p className={label}>{l.who}</p>
              <p className="mt-1 text-[16px] leading-[150%]">{l.text}</p>
            </Step>
          ))}
          <Step i={s.lines.length} className={light}>
            <p className="text-[13px] font-semibold text-text-muted">{s.resultTitle}</p>
            <ul className="mt-2 flex flex-col gap-1.5 text-[16px] font-semibold">
              {s.result.map((x) => <li key={x} className="flex gap-2.5"><span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-accent" />{x}</li>)}
            </ul>
          </Step>
        </>
      );
    case "review":
      return s.steps.map((x, i) => (
        <Step key={x.who} i={i} className={i === s.steps.length - 1 ? light : box}>
          <p className={i === s.steps.length - 1 ? "text-[13px] font-semibold text-text-muted" : label}>{x.who}</p>
          <p className={`mt-1 text-[16px] leading-[150%] ${x.alert ? "font-semibold text-accent" : ""}`}>{x.text}</p>
        </Step>
      ));
    case "tiles":
      return (
        <>
          <Step i={0} className={box}><p className={label}>{s.inputTitle}</p><Fields rows={s.fields} /></Step>
          <Step i={1}>
            {/* 40 × 10 = 400 kafelków z jednego wzoru SVG, bez 400 elementów w DOM. */}
            <svg viewBox="0 0 40 10" role="img" aria-label={s.tilesLabel} className="w-full text-accent">
              <defs><pattern id="kafelki" width="1" height="1" patternUnits="userSpaceOnUse"><rect width="0.72" height="0.72" fill="currentColor" /></pattern></defs>
              <rect width="40" height="10" fill="url(#kafelki)" />
            </svg>
            <p className="mt-3 text-[15px] text-text-muted-on-dark">{s.tilesLabel}</p>
          </Step>
        </>
      );
  }
}

/** Obrazek „jak to wygląda” obok tytułu realizacji: pokazuje działanie, zanim zacznie się opis. */
export function Scene({ scene }: { scene: SceneData }) {
  return (
    <figure className="flex w-full flex-col gap-3">
      <Body s={scene} />
      <figcaption className="px-1 pt-1 text-[13px] text-text-muted-on-dark">{scene.caption}</figcaption>
    </figure>
  );
}
