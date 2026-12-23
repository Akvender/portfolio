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
  flowBefore: "Przed", flowAfter: "Po",
  flows: {
    "formularze-crm-powiadomienia": { before: "Każde zgłoszenie ktoś zapisuje i przekazuje dalej ręcznie.", steps: [{ icon: "form", text: "Formularz z reklamy" }, { icon: "server", text: "Baza klientów" }, { icon: "chat", text: "SMS do klienta" }, { icon: "users", text: "Sygnał dla zespołu" }] },
    "mleczarnia-automatyzacja-zamowien": { before: "Te same dane są przepisywane kilka razy.", steps: [{ icon: "tablet", text: "Jeden wpis w biurze" }, { icon: "factory", text: "Produkcja widzi go od razu" }, { icon: "document", text: "Plik do programu księgowego" }] },
    "agent-obslugi-klienta": { before: "Zespół odpowiada od nowa na te same pytania.", steps: [{ icon: "chat", text: "Pytanie klienta" }, { icon: "document", text: "Odpowiedź z danych firmy" }, { icon: "users", text: "Człowiek, gdy trzeba" }] },
    "call-center-analiza-rozmow": { before: "Żeby poznać treść rozmów, trzeba je odsłuchać.", steps: [{ icon: "mic", text: "Nagranie" }, { icon: "note", text: "Zapis rozmowy" }, { icon: "tasks", text: "Najważniejsze informacje" }, { icon: "server", text: "Jedna baza" }] },
  },
  trust: { label: "Zasady współpracy", items: [{ icon: "check", text: "Audytor wewnętrzny ISO/IEC 42001" }, { icon: "server", text: "Dane w Unii Europejskiej albo u klienta" }, { icon: "users", text: "Człowiek zatwierdza ważne decyzje" }, { icon: "pulse", text: "Błędy widać w monitoringu" }] },
  axis: { label: "Kolejne etapy współpracy", steps: [{ title: "Rozmowa", time: "20 minut, bezpłatnie" }, { title: "Audyt", time: "5 dni roboczych" }, { title: "Pilot", time: "2–4 tygodnie" }, { title: "Opieka", time: "co miesiąc" }] },
  calc: { title: "Ile czasu zajmuje dziś ten proces?", lead: "Wpisz, ile zgłoszeń albo zamówień obsługujecie w miesiącu i ile trwa jedno.", count: "Liczba w miesiącu", minutes: "Minuty na jedno", result: "Praca ręczna w miesiącu", hours: "godz.", days: "dni pracy po 8 godzin", note: "To szacunek czasu pracy, a nie obietnica oszczędności. Ile z tego da się zautomatyzować, sprawdzamy w audycie.", cta: "Opisz swój proces" },
  sticky: "Opisz swój proces",
};

const en: Visuals = {
  flowBefore: "Before", flowAfter: "After",
  flows: {
    "formularze-crm-powiadomienia": { before: "Someone saves every lead and passes it on by hand.", steps: [{ icon: "form", text: "Ad form" }, { icon: "server", text: "Customer database" }, { icon: "chat", text: "Text to the customer" }, { icon: "users", text: "Alert for the team" }] },
    "mleczarnia-automatyzacja-zamowien": { before: "The same data is copied several times.", steps: [{ icon: "tablet", text: "One entry in the office" }, { icon: "factory", text: "Production sees it right away" }, { icon: "document", text: "A file for the accounting program" }] },
    "agent-obslugi-klienta": { before: "The team answers the same questions again and again.", steps: [{ icon: "chat", text: "Customer's question" }, { icon: "document", text: "Answer from company data" }, { icon: "users", text: "A person when needed" }] },
    "call-center-analiza-rozmow": { before: "To know what was said, someone has to listen to the calls.", steps: [{ icon: "mic", text: "Recording" }, { icon: "note", text: "Transcript" }, { icon: "tasks", text: "Key information" }, { icon: "server", text: "One database" }] },
  },
  trust: { label: "How I work", items: [{ icon: "check", text: "ISO/IEC 42001 internal auditor" }, { icon: "server", text: "Data in the European Union or at the client's" }, { icon: "users", text: "A person approves important decisions" }, { icon: "pulse", text: "Monitoring shows errors" }] },
  axis: { label: "Stages of working together", steps: [{ title: "Call", time: "20 minutes, free" }, { title: "Audit", time: "5 working days" }, { title: "Pilot", time: "2–4 weeks" }, { title: "Care", time: "every month" }] },
  calc: { title: "How much time does the process take today?", lead: "Enter how many leads or orders you handle in a month and how long one takes.", count: "Number per month", minutes: "Minutes for each", result: "Manual work per month", hours: "hours", days: "8-hour working days", note: "This estimates working time and doesn't promise savings. The audit shows how much of it can be automated.", cta: "Describe your process" },
  sticky: "Describe your process",
};

export const visuals: Record<Lang, Visuals> = { pl, en };
