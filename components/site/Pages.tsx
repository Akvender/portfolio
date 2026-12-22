import { notFound } from "next/navigation";
import { ApprovalDemo } from "@/components/home/ApprovalDemo";
import { Featured } from "@/components/home/Featured";
import { Help } from "@/components/home/Help";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/Sections";
import { SkillMap } from "@/components/home/SkillMap";
import { Architecture } from "@/components/case/Architecture";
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
  const projects = all.map(({ slug, title, description, skills, meta }) => ({ slug, title, description, skills, status: meta.status }));
  // Wyróżnione realizacje (pole `featured`) pokazujemy osobno pod hero; pełna lista zostaje w mapie umiejętności.
  const featured = all.filter((p) => p.featured).map(({ slug, title, description, meta }) => ({ slug, title, description, status: meta.status, scene: getCaseIntro(lang, slug)?.scene }));
  return (
    <>
      <Hero lang={lang} />
      <ApprovalDemo lang={lang} />
      <Help lang={lang} />
      <Featured lang={lang} projects={featured} total={all.length} />
      <About lang={lang} />
      <SkillMap lang={lang} projects={projects} />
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
