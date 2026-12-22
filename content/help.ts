import type { Lang } from "./i18n";

/** „W czym mogę pomóc”: rodzaje zadań. Każdy ma pokrycie w opisanym projekcie. */
type HelpItem = { task: string; answer: string; project: string; link: string };
type Help = { title: string; lead: string; items: HelpItem[]; otherTitle: string; otherText: string; cta: string };

const pl: Help = {
  title: "Cztery procesy, które automatyzuję",
  lead: "Biorę jeden powtarzalny proces, łączę systemy, które już macie, i pilnuję, żeby całość działała po uruchomieniu.",
  items: [
    {
      task: "Zgłoszenia ze strony i z reklam",
      answer: "Formularze z reklam i strony trafiają do jednej bazy klientów. Klient od razu dostaje potwierdzenie, zespół powiadomienie, a system reklamowy informację, które kontakty zostały klientami.",
      project: "formularze-crm-powiadomienia", link: "Zobacz projekt dla kliniki dentystycznej",
    },
    {
      task: "Zamówienia przepisywane ręcznie",
      answer: "Zamówienie wpisuje się raz, a potem samo przechodzi na produkcję i do programu księgowego, bez kartek, skanów i przepisywania. Taki system budujemy teraz dla mleczarni.",
      project: "mleczarnia-automatyzacja-zamowien", link: "Zobacz projekt dla mleczarni",
    },
    {
      task: "Powtarzające się pytania klientów",
      answer: "Asystent AI odpowiada na podstawie regulaminu i danych firmy: cen, zasad i rezerwacji. Gdy nie zna odpowiedzi albo klient chce coś zmienić, kieruje do człowieka.",
      project: "agent-obslugi-klienta", link: "Zobacz projekt asystenta",
    },
    {
      task: "Nagrania rozmów",
      answer: "AI zamienia nagrania w tekst i wybiera z nich najważniejsze informacje. Wyniki trafiają do jednej bazy, więc nie trzeba odsłuchiwać każdej rozmowy.",
      project: "call-center-analiza-rozmow", link: "Zobacz projekt dla call center",
    },
  ],
  otherTitle: "Inny proces?",
  otherText: "Opisz, na czym polega i jakich programów używacie. Odpowiem wprost, czy da się go zautomatyzować i czy to ma sens, także jeśli odpowiedź brzmi „nie warto”.",
  cta: "Opisz swój proces",
};

const en: Help = {
  title: "Four processes I automate",
  lead: "I take one repetitive process, connect the systems you already have and make sure it all keeps working after launch.",
  items: [
    {
      task: "Leads from the website and ads",
      answer: "Ad and website forms feed one customer database. The customer gets a confirmation right away, the team gets a notification, and the ad platform learns which leads became customers.",
      project: "formularze-crm-powiadomienia", link: "See the dental clinic project",
    },
    {
      task: "Orders copied by hand",
      answer: "An order is entered once, then moves to production and the accounting program on its own, with no paper, scans or retyping. We are building a system like this for a dairy now.",
      project: "mleczarnia-automatyzacja-zamowien", link: "See the dairy project",
    },
    {
      task: "Repeated customer questions",
      answer: "An AI assistant answers from the company's policies and data: prices, rules and bookings. When it doesn't know the answer or the customer wants to change something, it points to a person.",
      project: "agent-obslugi-klienta", link: "See the assistant project",
    },
    {
      task: "Call recordings",
      answer: "AI turns recordings into text and picks out the most important information. The results go to one database, so nobody has to listen to every call.",
      project: "call-center-analiza-rozmow", link: "See the call center project",
    },
  ],
  otherTitle: "A different process?",
  otherText: "Tell me what it involves and which programs you use. I'll say plainly whether it can be automated and whether it makes sense, even if the answer is “not worth it”.",
  cta: "Describe your process",
};

export const help: Record<Lang, Help> = { pl, en };
