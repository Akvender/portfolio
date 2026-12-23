import Image from "next/image";
import { Reveal } from "@/components/site/Reveal";
import type { Lang } from "@/content/i18n";
import { shots } from "@/content/shots";
import { asset, container } from "@/lib/ui";

/** Zrzut ekranu systemu z podpisem. Bez materiału w `content/shots.ts` nie renderuje nic. */
export function CaseShot({ slug, lang }: { slug: string; lang: Lang }) {
  const shot = shots[slug];
  if (!shot) return null;
  return (
    <section className="bg-paper pb-12 md:pb-16 lg:pb-24">
      <Reveal className={container}>
        <figure className="max-w-[1040px]">
          <Image src={asset(shot.src)} alt={shot.alt[lang]} width={shot.width} height={shot.height} sizes="(min-width: 1104px) 1040px, 92vw" className="h-auto w-full rounded-xs border border-border" />
          <figcaption className="mt-4 max-w-[72ch] text-[15px] leading-[155%] text-text-muted">{shot.caption[lang]}</figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
