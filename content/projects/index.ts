import type { Lang } from "../i18n";
import type { Project } from "./types";
import { mleczarnia } from "./mleczarnia-automatyzacja-zamowien";
import { projekt02 } from "./projekt-02";
import { projekt03 } from "./projekt-03";
import { projekt05 } from "./projekt-05";
import { projekt06 } from "./projekt-06";
import { projekt07 } from "./projekt-07";

export type { Project } from "./types";

/** Kolejność = kolejność na stronie (pole `number` idzie za nią). Wyróżnione najpierw: klinika, call center, mleczarnia, projekt demonstracyjny. Nowy projekt: nowy plik + jedna linia tutaj. */
const projects: Project[] = [projekt03, projekt05, mleczarnia, projekt07, projekt06, projekt02];

/** Projekt w danym języku. `translated` = szczegóły case study są w tym języku. */
export type LocalizedProject = Omit<Project, "en"> & { translated: boolean };

function localize({ en, ...p }: Project, lang: Lang): LocalizedProject {
  if (lang === "pl" || !en) return { ...p, translated: lang === "pl" };
  return { ...p, ...en, meta: { ...p.meta, ...en.meta }, sections: en.sections ?? p.sections, translated: !!en.sections };
}

/** Projekty na listach (bez `unlisted`). */
export const getProjects = (lang: Lang) => projects.filter((p) => !p.unlisted).map((p) => localize(p, lang));

export function getProject(lang: Lang, slug: string) {
  const project = projects.find((p) => p.slug === slug);
  return project && localize(project, lang);
}

/** Następny projekt cyklicznie. */
export function getNextProject(lang: Lang, slug: string) {
  const list = getProjects(lang);
  return list[(list.findIndex((p) => p.slug === slug) + 1) % list.length];
}

export const projectSlugs = projects.map((p) => p.slug);
