import type { Lang } from "./i18n";

/** Dodatkowe etykiety interfejsu (wyróżnione realizacje, status, krótki kontakt, mapa umiejętności). */
const pl = {
  featured: {
    title: "Wybrane realizacje",
    lead: "Trzy projekty dla prawdziwych firm i jeden demonstracyjny, z publicznym kodem i wynikami testów. Przy każdym piszę, na jakim jest etapie.",
    open: "Zobacz, jak to działa",
    also: "Zobacz też:",
    texts: {
      "formularze-crm-powiadomienia": "Pacjent zostawia numer w formularzu z reklamy albo na stronie i od razu dostaje SMS z potwierdzeniem. Zgłoszenie zapisuje się w bazie klientów, a zespół kliniki dostaje powiadomienie. Od sierpnia 2026 system obsłużył ponad 2000 zgłoszeń. Zbudowałem go samodzielnie w około dwa miesiące i nadal utrzymuję.",
      "call-center-analiza-rozmow": "Narzędzie dla firmy z branży OZE zamienia każdą rozmowę w tekst, a AI wybiera z niej najważniejsze informacje. W trzy miesiące przeszło przez nie ponad 5000 rozmów. Odpowiadałem za analizę rozmów, połączenie z systemem telefonicznym, serwer i wdrożenie.",
      "mleczarnia-automatyzacja-zamowien": "Dziś jedno zamówienie przechodzi przez sześć etapów, a te same dane są po drodze przepisywane kilka razy. We dwóch budujemy system, w którym biuro wpisuje je raz. Import dokumentów do programu księgowego sprawdziliśmy na prawdziwych plikach.",
      "agent-obslugi-klienta": "Asystent dla fikcyjnej wypożyczalni rowerów, zbudowany jako zadanie rekrutacyjne. Zasady bierze z regulaminu, daty z rezerwacji, a kwoty zwrotów liczy zwykły kod. W teście 59 z 60 odpowiedzi przeszło kontrolę, a kod i opis ograniczeń są publiczne.",
    } as Record<string, string>,
  },
  status: "Status",
  contactCompact: {
    lead: "Napisz, co chcesz usprawnić i z jakich systemów korzystasz, a ustalimy pierwszy krok.",
  },
};

export type UIExtra = typeof pl;

const en: UIExtra = {
  featured: {
    title: "Selected work",
    lead: "Three projects for real companies and one demo with public code and test results. Each one says what stage it is at.",
    open: "See how it works",
    also: "See also:",
    texts: {
      "formularze-crm-powiadomienia": "A patient leaves a number in an ad or website form and gets a confirmation text right away. The lead is saved in the customer database and the clinic's team is notified. Since August 2026 the system has handled over 2,000 leads. I built it on my own in about two months and still maintain it.",
      "call-center-analiza-rozmow": "A tool for a renewable-energy company turns every call into text, and AI picks out the most important information. Over 5,000 calls went through it in three months. I was responsible for the call analysis, the phone system connection, the server and the launch.",
      "mleczarnia-automatyzacja-zamowien": "Today one order goes through six stages and the same data is copied several times on the way. Two of us are building a system where the office enters it once. We tested the document import into the accounting program on real files.",
      "agent-obslugi-klienta": "An assistant for a fictional bike rental shop, built as a recruitment task. It takes rules from the policies, dates from the bookings, and ordinary code calculates refunds. In testing, 59 of 60 answers passed the checks, and the code and known limits are public.",
    } as Record<string, string>,
  },
  status: "Status",
  contactCompact: {
    lead: "Tell me what you want to improve and which systems you use, and we'll agree on a first step.",
  },
};

export const uiExtra: Record<Lang, UIExtra> = { pl, en };
