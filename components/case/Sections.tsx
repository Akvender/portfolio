import Image from "next/image";
import Link from "next/link";
import type { LocalizedProject as Project } from "@/content/projects";
import { type Lang, localePath, ui, type UI } from "@/content/i18n";
import type {
  ApproachSection, CaseSection, ImpactSection, ProblemSection, ResultsSection, RoadmapSection, SolutionSection,
} from "@/content/projects/types";
import type { CaseIntro } from "@/content/case-intro";
import { Arrow } from "@/components/site/Arrow";
import { Icon } from "@/components/site/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/Reveal";
import { ScrollLine } from "@/components/site/ScrollLine";
import { SectionHeader, Tags } from "@/components/home/Sections";
import { OrderTable } from "./Interactive";
import { Scene } from "./Scene";
import { StatusBadge } from "./Status";
import { asset, container, sectionY } from "@/lib/ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/** Góra podstrony: korzyść jednym zdaniem, krótki opis i scena, która pokazuje działanie. Technologia jest na końcu strony. */
export function CaseHero({ project, intro, lang }: { project: Project; intro: CaseIntro; lang: Lang }) {
  const t = ui[lang].case;
  return (
    <section className="bg-ink pt-[72px] text-text-on-dark">
      <div className={`${container} py-10 lg:py-16`}>
        <Link href={localePath(lang, "/#umiejetnosci")} className="intro-up inline-flex min-h-[44px] w-fit items-center gap-2 text-[15px] font-semibold text-text-muted-on-dark hover:text-text-on-dark" style={d(0)}>
          <span aria-hidden="true">←</span> {t.back}
        </Link>
        <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div>
            <p
              className="intro-up text-[16px] font-semibold text-text-muted-on-dark"
              style={{ ...d(80), viewTransitionName: `project-${project.slug}` } as React.CSSProperties}
            >
              {project.title}
            </p>
            <h1 className="intro-up mt-4 text-balance font-display text-[clamp(36px,4.6vw,60px)] font-extrabold leading-[1.05] tracking-[-0.025em]" style={d(120)}>
              {intro.headline}
            </h1>
            <p className="intro-up mt-6 max-w-[52ch] text-[18px] leading-[160%] text-text-muted-on-dark" style={d(220)}>{intro.lead}</p>
            <p className="intro-up mt-7" style={d(300)}>
              <StatusBadge status={project.meta.status} label={t.status} dark />
            </p>
          </div>
          <Scene scene={intro.scene} />
        </div>
      </div>
    </section>
  );
}

/** Problem, rozwiązanie, efekt: całość do przeczytania w kilkanaście sekund. */
export function CaseBrief({ intro, lang }: { intro: CaseIntro; lang: Lang }) {
  return (
    <section className="bg-paper py-12 md:py-16 lg:py-20">
      <RevealGroup as="ul" className={`${container} grid gap-10 md:grid-cols-3 md:gap-12`}>
        {intro.brief.map((text, i) => (
          <RevealItem as="li" key={text} className={`border-t-2 pt-5 ${i === 2 ? "border-accent" : "border-ink"}`}>
            <h2 className="font-display text-[24px] font-bold leading-[1.15]">{ui[lang].case.brief[i]}</h2>
            <p className="mt-3 text-[17px] leading-[160%] text-text-muted">{text}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}

/** Dane techniczne projektu pod schematem architektury, dla osób, które chcą wejść głębiej. */
export function CaseMetaList({ project, lang }: { project: Project; lang: Lang }) {
  const t = ui[lang].case;
  const meta = [
    [t.client, project.meta.client], [t.role, project.meta.role], [t.period, project.meta.period], [t.stack, project.meta.stack],
  ].filter(([, v]) => v);
  return (
    <dl className="grid gap-x-12 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
      {meta.map(([k, v]) => (
        <div key={k}>
          <dt className="text-[14px] text-text-muted">{k}</dt>
          <dd className="mt-1 text-[15px] font-semibold leading-[145%]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Adres repozytorium w tekście zamienia na link. */
function withRepoLink(text: string) {
  const [before, path] = text.split(/github\.com\/(\S+)/);
  if (!path) return text;
  return <>{before}<a className="underline" href={`https://github.com/${path}`} target="_blank" rel="noopener noreferrer">github.com/{path}</a></>;
}

function Problem({ s }: { s: ProblemSection }) {
  return (
    <section className={`bg-paper ${sectionY}`}>
      <div className={`${container} flex flex-col gap-12`}>
        <SectionHeader title={s.title}>{s.intro}</SectionHeader>
        <div>
          <ScrollLine className="hidden lg:block" />
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0">
            {s.steps.map((step, i) => (
              <RevealItem key={i} className="rounded-xs border border-border bg-white p-5 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:pr-5 lg:pt-5">
                <p className="font-display text-[28px] font-extrabold leading-none tracking-[-0.025em]">{i + 1}</p>
                <h3 className="mt-2 text-[16px] font-semibold leading-[135%]">{step.title}</h3>
                <p className="mt-1 text-[14px] leading-[150%] text-text-muted">{step.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}

function Solution({ s, t }: { s: SolutionSection; t: UI["case"] }) {
  return (
    <section className={`bg-white ${sectionY}`}>
      <div className={`${container} flex flex-col gap-12`}>
        <SectionHeader title={s.title}>{s.intro}</SectionHeader>
        {s.table && (
          <Reveal className="rounded-xs border border-border p-4 md:p-8">
            <div className="mb-4 flex flex-wrap justify-between gap-2 text-[14px] font-medium text-text-muted">
              <span>{t.orderCard}</span>
              <span>{t.sampleData}</span>
            </div>
            <OrderTable columns={s.table.columns} rows={s.table.rows} dashLabel={t.dash} label={t.orderCard} />
          </Reveal>
        )}
        {s.image && (
          <Reveal>
            <Image src={asset(s.image)} alt={s.imageAlt ?? ""} width={1400} height={900} sizes="(min-width: 1280px) 1248px, 100vw" className="w-full rounded-xs" />
          </Reveal>
        )}
        <div>
          <Reveal><h3 className="font-display text-[24px] font-bold leading-[1.15]">{s.modulesTitle ?? t.modules}</h3></Reveal>
          <RevealGroup as="ul" className="mt-5 border-t border-ink">
            {s.modules.map((m, i) => (
              <RevealItem as="li" key={i} className="grid gap-1.5 border-b border-border py-5 md:grid-cols-[300px_minmax(0,1fr)] md:gap-8">
                <span className="font-display text-[20px] font-bold leading-[125%]">{m.title}</span>
                <span className="text-[17px] leading-[155%] text-text-muted">{m.text}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}

function Results({ s }: { s: ResultsSection }) {
  const [only] = s.metrics;
  const single = s.metrics.length === 1;
  return (
    <section className={`bg-ink text-text-on-dark ${sectionY}`}>
      <div className={`${container} flex flex-col gap-12`}>
        <SectionHeader title={s.title} dark>{!single && s.intro}</SectionHeader>
        {single && (
          <Reveal className="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-16">
            <span className="font-display text-[clamp(88px,17vw,220px)] font-extrabold leading-[0.85] tracking-[-0.04em] text-accent">{only.value}{only.suffix}</span>
            <div className="max-w-[46ch]">
              <p className="text-[20px] font-semibold leading-[140%]">{only.label}</p>
              {s.intro && <p className="mt-3 text-[16px] leading-[155%] text-text-muted-on-dark">{s.intro}</p>}
            </div>
          </Reveal>
        )}
        {s.metrics.length > 1 && (
          <RevealGroup as="ul" className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
            {s.metrics.map((m) => (
              <RevealItem as="li" key={m.label}>
                <span className="block font-display text-[clamp(44px,6vw,76px)] font-extrabold leading-none tracking-[-0.03em] tabular-nums">{m.value.toLocaleString("pl-PL")}{m.suffix}</span>
                <p className="mt-3 text-[15px] leading-[145%] text-text-muted-on-dark">{m.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
        {s.proofs.length > 0 && (
          <RevealGroup as="ul" className="grid gap-x-12 gap-y-7 md:grid-cols-2">
            {s.proofs.map((p) => (
              <RevealItem as="li" key={p} className="flex gap-4 border-t border-border-on-dark pt-5 text-[17px] leading-[155%]">
                <Icon name="check" className="mt-1 size-5 shrink-0 text-accent" />
                <span className="min-w-0 [overflow-wrap:anywhere]">{withRepoLink(p)}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </div>
    </section>
  );
}

function Approach({ s }: { s: ApproachSection }) {
  return (
    <section className={`bg-paper ${sectionY}`}>
      <div className={`${container} flex flex-col gap-12`}>
        <SectionHeader title={s.title} />
        <Reveal className="flex flex-col gap-4 rounded-xs border border-border bg-white p-8 md:flex-row md:items-center md:gap-10 md:p-10">
          <span aria-hidden="true" className="font-display text-[72px] font-extrabold leading-none text-ink md:text-[96px]">—</span>
          <figure>
            <blockquote className="text-[clamp(20px,2.4vw,26px)] font-extrabold leading-[130%]">{s.quote}</blockquote>
            {s.quoteAuthor && <figcaption className="mt-3 text-[16px] leading-[155%] text-text-muted">{s.quoteAuthor}</figcaption>}
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/** Kolejne krótkie bloki obok siebie tworzą jedną sekcję, zamiast kilku prawie pustych ekranów. */
function Impacts({ items }: { items: ImpactSection[] }) {
  return (
    <section className={`bg-white ${sectionY}`}>
      <RevealGroup className={`${container} flex flex-col gap-12 lg:gap-16`}>
        {items.map((s) => (
          <RevealItem key={s.title} className="grid gap-4 lg:grid-cols-2 lg:gap-16">
            <h2 className="text-balance font-display text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.1] tracking-[-0.02em]">{s.title}</h2>
            <p className="max-w-[56ch] text-[18px] leading-[165%] text-text-muted">{s.text}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}

function Roadmap({ s }: { s: RoadmapSection }) {
  return (
    <section className={`bg-white ${sectionY} border-t border-border`}>
      <div className={`${container} flex flex-col gap-12`}>
        <SectionHeader title={s.title} />
        <RevealGroup as="ol" className={`grid gap-4 ${s.items.length % 3 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {s.items.map((it, i) => (
            <RevealItem as="li" key={i} className="rounded-xs border border-border bg-paper p-7">
              <span aria-hidden="true" className="font-display text-[40px] font-extrabold leading-none tracking-[-0.025em]">{i + 1}</span>
              <h3 className="mt-3 text-[20px] font-semibold leading-[130%]">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-[150%] text-text-muted">{it.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

export function CaseSections({ sections, lang }: { sections: CaseSection[]; lang: Lang }) {
  const t = ui[lang].case;
  return sections.map((s, i) => {
    switch (s.type) {
      case "problem": return <Problem key={i} s={s} />;
      case "solution": return <Solution key={i} s={s} t={t} />;
      case "results": return <Results key={i} s={s} />;
      case "approach": return <Approach key={i} s={s} />;
      case "impact": {
        const prev = sections[i - 1];
        if (prev?.type === "impact") return null;
        const end = sections.findIndex((x, j) => j > i && x.type !== "impact");
        const group = sections.slice(i, end === -1 ? undefined : end).filter((x) => x.type === "impact");
        return <Impacts key={i} items={group} />;
      }
      case "roadmap": return <Roadmap key={i} s={s} />;
    }
  });
}

export function NextProject({ project, lang }: { project: Project; lang: Lang }) {
  const t = ui[lang].case;
  return (
    <section className={`bg-paper ${sectionY}`}>
      <div className={container}>
        <Reveal>
          <Link
            href={localePath(lang, `/projekty/${project.slug}/`)}
            className={`group grid gap-6 rounded-xs border border-border bg-white p-5 transition-colors duration-300 hover:border-ink md:p-8 ${project.cover ? "md:grid-cols-[1fr_1.2fr] md:items-center md:gap-8" : ""}`}
          >
            <div className="flex min-w-0 flex-col gap-4">
              <p className="text-[14px] font-semibold text-text-muted">{t.next}</p>
              <h2 className="text-[clamp(24px,3vw,30px)] font-extrabold leading-[120%] [overflow-wrap:anywhere]">
                {project.title}{" "}
                <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />
              </h2>
              <p className="max-w-[62ch] text-[15px] leading-[150%] text-text-muted">{project.description}</p>
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={project.meta.status} label={t.status} />
                <Tags tags={project.tags} />
              </div>
            </div>
            {project.cover && (
              <div className="overflow-hidden rounded-[2px]">
                <Image src={asset(project.cover)} alt={project.coverAlt ?? project.title} width={1600} height={1000} sizes="(min-width: 768px) 640px, 100vw" className="aspect-[8/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
              </div>
            )}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
