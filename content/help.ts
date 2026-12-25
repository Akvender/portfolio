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
      answer: "Wszystkie zgłoszenia trafiają w jedno miejsce, niezależnie od tego, skąd przyszły. System reklamowy dowiaduje się też, które kontakty zostały klientami.",
      project: "formularze-crm-powiadomienia", link: "Zobacz projekt dla kliniki dentystycznej",
    },
    {
      task: "Zamówienia z telefonu i kartek",
      answer: "Jedno zamówienie nie musi być przepisywane na każdym etapie. Taki system budujemy teraz dla mleczarni.",
      project: "mleczarnia-automatyzacja-zamowien", link: "Zobacz projekt dla mleczarni",
    },
    {
      task: "Powtarzające się pytania klientów",
      answer: "Asystent AI odpowiada na podstawie danych firmy. Gdy nie zna odpowiedzi, kieruje do człowieka.",
      project: "agent-obslugi-klienta", link: "Zobacz projekt asystenta",
    },
    {
      task: "Rozmowy telefoniczne z klientami",
      answer: "Rozmowy z klientami to cenne informacje, ale rzadko jest czas, żeby odsłuchać wszystkie.",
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
      answer: "All leads land in one place, wherever they came from. The ad platform also learns which leads became customers.",
      project: "formularze-crm-powiadomienia", link: "See the dental clinic project",
    },
    {
      task: "Orders taken by phone and on paper",
      answer: "One order doesn't have to be retyped at every stage. We are building a system like this for a dairy now.",
      project: "mleczarnia-automatyzacja-zamowien", link: "See the dairy project",
    },
    {
      task: "Repeated customer questions",
      answer: "The AI assistant answers from the company's data. When it doesn't know the answer, it points to a person.",
      project: "agent-obslugi-klienta", link: "See the assistant project",
    },
    {
      task: "Phone calls with customers",
      answer: "Customer calls hold valuable information, but there is rarely time to listen to all of them.",
      project: "call-center-analiza-rozmow", link: "See the call center project",
    },
  ],
  otherTitle: "A different process?",
  otherText: "Tell me what it involves and which programs you use. I'll say plainly whether it can be automated and whether it makes sense, even if the answer is “not worth it”.",
  cta: "Describe your process",
};

export const help: Record<Lang, Help> = { pl, en };
