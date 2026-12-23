import { notFound } from "next/navigation";
import { ApprovalDemo } from "@/components/home/ApprovalDemo";
import { Calculator } from "@/components/home/Calculator";
import { Faq } from "@/components/home/Faq";
import { Featured } from "@/components/home/Featured";
import { Help } from "@/components/home/Help";
import { Hero } from "@/components/home/Hero";
import { Risk } from "@/components/home/Offer";
import { Packages } from "@/components/home/Packages";
import { About } from "@/components/home/Sections";
import { TrustBar } from "@/components/home/Visuals";
import { Architecture } from "@/components/case/Architecture";
import { CaseShot } from "@/components/case/CaseShot";
import { CaseVideo } from "@/components/case/CaseVideo";
import { CaseBrief, CaseHero, CaseMetaList, CaseSections, NextProject } from "@/components/case/Sections";
import { Contact } from "@/components/site/Contact";
import { pageMetadata } from "@/components/site/RootShell";
import { getCaseIntro } from "@/content/case-intro";
import { type Lang, ui } from "@/content/i18n";
import { getNextProject, getProject, getProjects, projectSlugs } from "@/content/projects";

/** Widoki stron wspólne dla obu języków; pliki w app/(pl) i app/(en) tylko podają język. */

export function HomeView({ lang }: { lang: Lang }) {
  const all = getProjects(lang);
  const others = all.filter((p) => !p.featured).map(({ slug, title }) => ({ slug, title }));
  // Wyróżnione realizacje (pole `featured`) pokazujemy osobno pod hero; reszta to linki pod kartami.
  const featured = all.filter((p) => p.featured).map(({ slug, title, description, meta }) => ({ slug, title, description, status: meta.status, scene: getCaseIntro(lang, slug)?.scene }));
  return (
    <>
      <Hero lang={lang} />
      <Help lang={lang} />
      <Featured lang={lang} projects={featured} others={others} />
      <Risk lang={lang} />
      <ApprovalDemo lang={lang} />
      <Calculator lang={lang} />
      <Packages lang={lang} />
      <About lang={lang} />
      <Faq lang={lang} />
      <TrustBar lang={lang} />
      <Contact lang={lang} />
    </>
  );
}

export const caseStaticParams = () => projectSlugs.map((slug) => ({ slug }));

export function caseMetadata(lang: Lang, slug: string) {
  const p = getProject(lang, slug);
  if (!p) return {};
  const meta = pageMetadata(lang, `/projekty/${slug}/`, p.title, p.description);
  return { ...meta, openGraph: { ...meta.openGraph, title: p.title, description: p.description } };
}

export function CaseView({ lang, slug }: { lang: Lang; slug: string }) {
  const project = getProject(lang, slug);
  const intro = getCaseIntro(lang, slug);
  if (!project || !intro) notFound();
  return (
    <>
      <CaseHero project={project} intro={intro} lang={lang} />
      <CaseBrief intro={intro} lang={lang} />
      {project.video && <CaseVideo data={project.video} title={ui[lang].case.flowCaption} />}
      <CaseShot slug={slug} lang={lang} />
      <CaseSections sections={project.sections} lang={lang} />
      {project.architecture && (
        <Architecture data={project.architecture} title={ui[lang].case.architecture} infraLabel={ui[lang].case.infra}>
          <CaseMetaList project={project} lang={lang} />
        </Architecture>
      )}
      <NextProject project={getNextProject(lang, slug)} lang={lang} />
      <Contact lang={lang} compact />
    </>
  );
}
