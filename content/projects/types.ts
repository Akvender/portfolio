/** Typowany schemat danych case study. Dodanie nowego projektu = nowy plik w tym katalogu. */

export type Metric = {
  /** Wartość liczbowa (animowany licznik). Placeholder: 0 → renderowane jako „00”. */
  value: number;
  suffix?: string;
  label: string;
};

export type CaseMeta = {
  client: string;
  role: string;
  period: string;
  status: string;
  stack: string;
};

export type ProblemSection = {
  type: "problem";
  title: string;
  intro?: string;
  steps: { title: string; text: string }[];
};

export type SolutionSection = {
  type: "solution";
  title: string;
  intro?: string;
  /** Makieta tabeli zamówień — wiersze pojawiają się kolejno, komórki „—” podświetlają się bursztynem. */
  table?: { columns: string[]; rows: string[][] };
  /** Nagłówek listy `modules`. Brak = domyślny „Moduły systemu” z i18n. */
  modulesTitle?: string;
  modules: { title: string; text: string }[];
  image?: string;
  imageAlt?: string;
};

export type ResultsSection = {
  type: "results";
  title: string;
  intro?: string;
  metrics: Metric[];
  proofs: string[];
  image?: string;
  imageAlt?: string;
};

export type ApproachSection = {
  type: "approach";
  title: string;
  quote: string;
  quoteAuthor?: string;
};

/** Blok opcjonalny — renderowany tylko, gdy projekt go ma. */
export type ImpactSection = {
  type: "impact";
  title: string;
  text: string;
};

/** Blok opcjonalny — renderowany tylko, gdy projekt go ma. */
export type RoadmapSection = {
  type: "roadmap";
  title: string;
  items: { title: string; text: string }[];
};

export type CaseSection =
  | ProblemSection
  | SolutionSection
  | ResultsSection
  | ApproachSection
  | ImpactSection
  | RoadmapSection;

import type { SkillId } from "../skills";

/** Schemat architektury: kolumny od wejścia do wyniku + pas infrastruktury. */
export type Architecture = {
  columns: { title: string; items: string[] }[];
  infra?: string;
};

/** Film o projekcie pod public/. `src` bez rozszerzenia: obok leżą `.webm` i `.mp4`. */
export type CaseVideo = {
  src: string;
  poster: string;
  /** Opis filmu dla czytników ekranu. */
  label: string;
};

export type Project = {
  slug: string;
  /** Numer projektu: „01”, „02”, … */
  number: string;
  title: string;
  /** Krótki opis na kartę (1 zdanie). */
  description: string;
  year: string;
  tags: string[];
  /** Umiejętności użyte w projekcie — zasilają mapę umiejętności na stronie głównej. */
  skills: SkillId[];
  /** Wyróżniona realizacja: pokazywana szerzej na liście projektów. */
  featured: boolean;
  /** Projekt poza listami; jego adres nadal działa. */
  unlisted?: boolean;
  /** Prawdziwa okładka (zrzut, zdjęcie) pod public/. */
  cover?: string;
  coverAlt?: string;
  meta: CaseMeta;
  /** 3 metryki na kartę wyróżnioną. */
  metrics: Metric[];
  sections: CaseSection[];
  /** Schemat połączeń systemu na podstronie projektu. */
  architecture?: Architecture;
  /** Film „jak to działa”, pokazywany pod schematem architektury. */
  video?: CaseVideo;
  /** Wersja angielska; brakujące pola biorą się z polskiej. */
  en?: ProjectText;
};

/** Pola projektu, które tłumaczymy. Bez `sections` szczegóły case study zostają po polsku. */
export type ProjectText = Pick<Project, "title" | "description" | "tags" | "coverAlt"> & {
  meta?: Partial<CaseMeta>;
  sections?: CaseSection[];
  architecture?: Architecture;
  video?: CaseVideo;
};
