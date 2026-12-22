import type { Lang } from "./i18n";

/** „W czym mogę pomóc”: rodzaje zadań. Każdy ma pokrycie w opisanym projekcie. */
type HelpItem = { task: string; answer: string; project: string; link: string };
type Help = { title: string; lead: string; items: HelpItem[]; otherTitle: string; otherText: string; cta: string };

const pl: Help = {
  title: "W czym mogę pomóc",
  lead: "Cztery rodzaje zadań, przy których pracowałem. Do każdego jest opisany projekt.",
  items: [
    {
      task: "Zgłoszenia ze strony i z reklam",
      answer: "Formularze trafiają do jednej bazy klientów, klient dostaje potwierdzenie, a zespół powiadomienie. Podłączam też strony na WordPressie.",
      project: "formularze-crm-powiadomienia", link: "Projekt: klinika dentystyczna",
    },
    {
      task: "Zamówienia przepisywane ręcznie",
      answer: "Zamówienie wpisuje się raz, a potem przechodzi na produkcję i do programu księgowego. Taki system budujemy we dwóch dla mleczarni.",
      project: "mleczarnia-automatyzacja-zamowien", link: "Projekt: mleczarnia",
    },
    {
      task: "Powtarzające się pytania klientów",
      answer: "Asystent AI odpowiada na podstawie regulaminu i danych firmy. Gdy nie zna odpowiedzi, kieruje do człowieka.",
      project: "agent-obslugi-klienta", link: "Projekt: asystent wypożyczalni rowerów",
    },
    {
      task: "Nagrania rozmów",
      answer: "AI zamienia nagrania w tekst i wybiera z nich najważniejsze informacje. Przez narzędzie, które budowałem, przeszło ponad 5000 rozmów.",
      project: "call-center-analiza-rozmow", link: "Projekt: call center",
    },
  ],
  otherTitle: "Inne zadanie",
  otherText: "Napisz, na czym polega i jakich programów używacie. Odpowiem, czy da się je zautomatyzować i czy to ma sens.",
  cta: "Napisz do mnie",
};

const en: Help = {
  title: "How I can help",
  lead: "Four kinds of tasks I have worked on. Each has a project description.",
  items: [
    {
      task: "Leads from the website and ads",
      answer: "Forms feed one customer database, the customer gets a confirmation and the team gets a notification. I connect WordPress sites too.",
      project: "formularze-crm-powiadomienia", link: "Project: dental clinic",
    },
    {
      task: "Orders copied by hand",
      answer: "An order is entered once, then moves to production and the accounting program. Two of us are building a system like this for a dairy.",
      project: "mleczarnia-automatyzacja-zamowien", link: "Project: dairy",
    },
    {
      task: "Repeated customer questions",
      answer: "An AI assistant answers from the company's policies and data. When it doesn't know the answer, it points to a person.",
      project: "agent-obslugi-klienta", link: "Project: bike rental assistant",
    },
    {
      task: "Call recordings",
      answer: "AI turns recordings into text and picks out the most important information. Over 5,000 calls went through the tool I worked on.",
      project: "call-center-analiza-rozmow", link: "Project: call center",
    },
  ],
  otherTitle: "A different task",
  otherText: "Tell me what it involves and which programs you use. I'll reply whether it can be automated and whether it makes sense.",
  cta: "Write to me",
};

export const help: Record<Lang, Help> = { pl, en };
