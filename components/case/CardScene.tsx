import type { Scene } from "@/content/case-intro";

const bubble = "rounded-lg px-3.5 py-2.5 text-[14px] leading-[140%]";

/** Pomniejszona scena z podstrony na karcie projektu. Ozdobna: pełna treść jest na podstronie. */
export function CardScene({ scene }: { scene: Scene }) {
  let body: React.ReactNode = null;
  if (scene.kind === "sms") {
    body = (
      <>
        <dl className="rounded-sm border border-border-on-dark bg-ink-soft px-3.5 py-2.5 text-[13px]">
          {scene.fields.slice(0, 2).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 py-0.5"><dt className="text-text-muted-on-dark">{k}</dt><dd className="font-semibold">{v}</dd></div>
          ))}
        </dl>
        <p className={`${bubble} ml-8 rounded-br-xs bg-paper text-text-primary`}>{scene.sms}</p>
      </>
    );
  } else if (scene.kind === "chat") {
    body = (
      <>
        <p className={`${bubble} ml-8 rounded-br-xs bg-paper text-text-primary`}>{scene.question}</p>
        <p className={`${bubble} mr-8 rounded-bl-xs border border-border-on-dark bg-ink-soft`}>{scene.answer.split(". ")[0]}.</p>
      </>
    );
  } else if (scene.kind === "compare") {
    body = (
      <>
        <p className="text-[13px] leading-[150%] text-text-muted-on-dark">{scene.beforeTitle}: {scene.before.join(" → ").toLowerCase()}</p>
        <ol className="flex flex-col gap-2 rounded-sm bg-paper px-3.5 py-3 text-[14px] font-semibold text-text-primary">
          {scene.after.map((x, i) => (
            <li key={x} className="flex items-center gap-2.5"><span className="grid size-5 shrink-0 place-items-center rounded-xs bg-accent text-[11px]">{i + 1}</span>{x}</li>
          ))}
        </ol>
      </>
    );
  }
  else if (scene.kind === "transcript") {
    body = (
      <>
        {scene.lines.slice(-1).map((l) => (
          <p key={l.text} className={`${bubble} mr-8 rounded-bl-xs border border-border-on-dark bg-ink-soft`}>{l.text}</p>
        ))}
        <ul className="ml-8 flex flex-col gap-1.5 rounded-sm bg-paper px-3.5 py-3 text-[14px] font-semibold text-text-primary">
          {scene.result.map((x) => (
            <li key={x} className="flex items-center gap-2.5"><span className="size-2 shrink-0 bg-accent" />{x}</li>
          ))}
        </ul>
      </>
    );
  }
  if (!body) return null;
  return <div aria-hidden="true" className="flex min-h-[204px] flex-col justify-center gap-3 bg-ink p-5 text-text-on-dark">{body}</div>;
}
