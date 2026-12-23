import type { Lang } from "./i18n";

/**
 * Zrzuty ekranów systemów na podstronach projektów (klucz: slug).
 * PLACEHOLDER: brak materiałów, więc nic się nie wyświetla. Przed dodaniem pliku zamazać
 * imiona, telefony, adresy e-mail i kwoty, a w podpisie napisać, że dane są zanonimizowane albo przykładowe.
 */
export type Shot = { src: string; width: number; height: number; alt: Record<Lang, string>; caption: Record<Lang, string> };

export const shots: Record<string, Shot | undefined> = {};
