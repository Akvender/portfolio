import type { IconName } from "@/components/site/Icon";
import type { Lang } from "./i18n";

/** Teksty grafik: schematy procesów, pasek zasad, oś współpracy i kalkulator. */
export type FlowStep = { icon: IconName; text: string };
type Flow = { before: string; steps: FlowStep[] };
type Visuals = {
  flowBefore: string;
  flowAfter: string;
  /** Klucz: slug projektu z `content/help.ts`. */
  flows: Record<string, Flow>;
  trust: { label: string; items: FlowStep[] };
  axis: { label: string; steps: { title: string; time: string }[] };
  calc: { title: string; lead: string; count: string; minutes: string; result: string; hours: string; days: string; note: string; cta: string };
  sticky: string;
};

const pl: Visuals = {
  flowBefore: "Bez systemu", flowAfter: "Z systemem",
  flows: {
    "formularze-crm-powiadomienia": { before: "Ktoś przepisuje dane z formularza, a potem sam pilnuje, żeby zespół oddzwonił.", steps: [{ icon: "form", text: "Klient wysyła formularz ze strony albo z reklamy" }, { icon: "server", text: "Zgłoszenie samo zapisuje się w bazie klientów" }, { icon: "chat", text: "Klient od razu dostaje SMS z potwierdzeniem" }, { icon: "users", text: "Zespół dostaje powiadomienie i może oddzwonić" }] },
    "mleczarnia-automatyzacja-zamowien": { before: "Biuro zapisuje zamówienie na kartce, produkcja dostaje wydruk, a na końcu ktoś wpisuje te same dane do programu księgowego.", steps: [{ icon: "tablet", text: "Biuro wpisuje zamówienie raz, na tablecie" }, { icon: "factory", text: "Produkcja od razu widzi je na ekranie" }, { icon: "document", text: "System przygotowuje plik do programu księgowego" }] },
    "agent-obslugi-klienta": { before: "Zespół codziennie odpisuje na te same pytania.", steps: [{ icon: "chat", text: "Klient zadaje pytanie" }, { icon: "document", text: "Asystent sprawdza ceny, zasady i rezerwacje firmy" }, { icon: "check", text: "Klient dostaje odpowiedź" }, { icon: "users", text: "Zmiany i trudniejsze sprawy trafiają do człowieka" }] },
    "call-center-analiza-rozmow": { before: "Żeby wiedzieć, o czym mówią klienci, ktoś musi odsłuchać nagrania.", steps: [{ icon: "mic", text: "Rozmowa się nagrywa" }, { icon: "note", text: "AI zapisuje ją jako tekst" }, { icon: "tasks", text: "AI wybiera najważniejsze informacje" }, { icon: "users", text: "Zespół czyta wnioski zamiast słuchać nagrań" }] },
  },
  trust: { label: "Zasady współpracy", items: [{ icon: "check", text: "Audytor wewnętrzny ISO/IEC 42001" }, { icon: "server", text: "Dane w Unii Europejskiej albo u klienta" }, { icon: "users", text: "Człowiek zatwierdza ważne decyzje" }, { icon: "pulse", text: "Błędy widać w monitoringu" }] },
  axis: { label: "Kolejne etapy współpracy", steps: [{ title: "Rozmowa", time: "20 minut, bezpłatnie" }, { title: "Audyt", time: "5 dni roboczych" }, { title: "Pilot", time: "2–4 tygodnie" }, { title: "Opieka", time: "co miesiąc" }] },
  calc: { title: "Ile czasu zajmuje dziś ten proces?", lead: "Wpisz, ile zgłoszeń albo zamówień obsługujecie w miesiącu i ile trwa jedno.", count: "Liczba w miesiącu", minutes: "Minuty na jedno", result: "Praca ręczna w miesiącu", hours: "godz.", days: "dni pracy po 8 godzin", note: "To szacunek czasu pracy, a nie obietnica oszczędności. Ile z tego da się zautomatyzować, sprawdzamy w audycie.", cta: "Opisz swój proces" },
  sticky: "Opisz swój proces",
};

const en: Visuals = {
  flowBefore: "Without the system", flowAfter: "With the system",
  flows: {
    "formularze-crm-powiadomienia": { before: "Someone copies the details from the form, then has to make sure the team calls back.", steps: [{ icon: "form", text: "A customer sends a form from the website or an ad" }, { icon: "server", text: "The lead is saved in the customer database on its own" }, { icon: "chat", text: "The customer gets a confirmation text right away" }, { icon: "users", text: "The team gets a notification and can call back" }] },
    "mleczarnia-automatyzacja-zamowien": { before: "The office writes the order on paper, production gets a printout, and finally someone types the same data into the accounting program.", steps: [{ icon: "tablet", text: "The office enters the order once, on a tablet" }, { icon: "factory", text: "Production sees it on screen right away" }, { icon: "document", text: "The system prepares a file for the accounting program" }] },
    "agent-obslugi-klienta": { before: "The team answers the same questions every day.", steps: [{ icon: "chat", text: "A customer asks a question" }, { icon: "document", text: "The assistant checks the company's prices, rules and bookings" }, { icon: "check", text: "The customer gets an answer" }, { icon: "users", text: "Changes and harder cases go to a person" }] },
    "call-center-analiza-rozmow": { before: "To know what customers talk about, someone has to listen to the recordings.", steps: [{ icon: "mic", text: "The call is recorded" }, { icon: "note", text: "AI turns it into text" }, { icon: "tasks", text: "AI picks out the most important information" }, { icon: "users", text: "The team reads the findings instead of listening to recordings" }] },
  },
  trust: { label: "How I work", items: [{ icon: "check", text: "ISO/IEC 42001 internal auditor" }, { icon: "server", text: "Data in the European Union or at the client's" }, { icon: "users", text: "A person approves important decisions" }, { icon: "pulse", text: "Monitoring shows errors" }] },
  axis: { label: "Stages of working together", steps: [{ title: "Call", time: "20 minutes, free" }, { title: "Audit", time: "5 working days" }, { title: "Pilot", time: "2–4 weeks" }, { title: "Care", time: "every month" }] },
  calc: { title: "How much time does the process take today?", lead: "Enter how many leads or orders you handle in a month and how long one takes.", count: "Number per month", minutes: "Minutes for each", result: "Manual work per month", hours: "hours", days: "8-hour working days", note: "This estimates working time and doesn't promise savings. The audit shows how much of it can be automated.", cta: "Describe your process" },
  sticky: "Describe your process",
};

export const visuals: Record<Lang, Visuals> = { pl, en };
