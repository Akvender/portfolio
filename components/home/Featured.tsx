import Link from "next/link";
import { StatusBadge } from "@/components/case/Status";
import { CardScene } from "@/components/case/CardScene";
import type { Scene } from "@/content/case-intro";
import { Arrow } from "@/components/site/Arrow";
import { RevealGroup, RevealItem, Reveal } from "@/components/site/Reveal";
import { type Lang, localePath } from "@/content/i18n";
import { uiExtra } from "@/content/ui-extra";
import { container, h2 } from "@/lib/ui";

export type FeaturedProject = { slug: string; title: string; description: string; status: string; scene?: Scene };

/**
 * Wybrane realizacje: karty projektów z polem `featured`, ze statusem; najpierw realne wdrożenia.
 * Pozostałe projekty są linkami pod kartami.
 */
export function Featured({ projects, others, lang }: { projects: FeaturedProject[]; others: { slug: string; title: string }[]; lang: Lang }) {
  const t = uiExtra[lang];
  if (projects.length === 0) return null;
  return (
    <section id="realizacje" aria-labelledby="realizacje-tytul" className="scroll-mt-[72px] bg-paper">
      <div className={`${container} flex flex-col gap-10 py-12 md:py-16 lg:py-20`}>
        <Reveal className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h2 id="realizacje-tytul" className={`${h2} mark-heading text-balance`}>{t.featured.title}</h2>
          <div className="flex flex-col items-start gap-3">
            <p className="max-w-[52ch] text-[16px] leading-[155%] text-text-muted">{t.featured.lead}</p>
          </div>
        </Reveal>

        <RevealGroup as="ul" className="grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <RevealItem as="li" key={p.slug} className="group relative flex min-w-0 flex-col overflow-hidden rounded-xs border border-border bg-white transition-colors duration-200 hover:border-ink focus-within:border-ink">
              {p.scene && <CardScene scene={p.scene} />}
              <div className="flex flex-1 flex-col gap-4 p-6">
              <StatusBadge status={p.status} label={t.status} />
              <h3 className="font-display text-[22px] font-bold leading-[1.15] tracking-[-0.012em] text-balance [overflow-wrap:anywhere]">
                {/* Link na tytule, klikalna cała karta przez ::after. */}
                <Link
                  href={localePath(lang, `/projekty/${p.slug}/`)}
                  className="after:absolute after:inset-0 after:content-['']"
                  style={{ viewTransitionName: `project-${p.slug}` } as React.CSSProperties}
                >
                  {p.title}
                </Link>
              </h3>
              <p className="text-[15px] leading-[150%] text-text-muted">{t.featured.texts[p.slug] ?? p.description}</p>
              <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-2 text-[15px] font-semibold">
                {t.featured.open}
                <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />
              </span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        {others.map((p) => (
          <p key={p.slug} className="text-[16px] text-text-muted">
            {t.featured.also}{" "}
            <Link href={localePath(lang, `/projekty/${p.slug}/`)} className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-text-primary underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              {p.title}
              <Arrow />
            </Link>
          </p>
        ))}
      </div>
    </section>
  );
}
