import type { Lang } from "./i18n";

/** Teksty pokazu „agent pyta o zgodę” na stronie głównej. Dane są przykładowe, nic nie jest wysyłane. */
export type Decision = "approve" | "limit" | "stop";

const pl = {
  title: "Agent przygotowuje. Człowiek decyduje.",
  lead: "Tak wygląda praca, którą warto oddać AI. Agent czyta wiadomość, sprawdza dane i pisze odpowiedź. Gdy sprawa wykracza poza ustalone zasady, zatrzymuje się i pyta.",
  prompt: "Teraz Ty podejmij decyzję.",
  note: "Symulacja w przeglądarce, dane przykładowe. Nic nie jest wysyłane.",
  restart: "Zacznij od nowa",
  inbox: "Nowa wiadomość",
  message: "Dzień dobry, potrzebujemy 30 krzeseł konferencyjnych na 14 stycznia. Czy przy takiej liczbie dostaniemy 10% rabatu?",
  log: "Dziennik agenta",
  steps: [
    "Odczytane: 30 krzeseł, termin 14 stycznia, prośba o 10% rabatu",
    "Magazyn: 46 sztuk, wystarczy",
    "Dostawa na 14 stycznia: możliwa",
    "Rabat 10%: powyżej mojego limitu 5%. Potrzebna decyzja człowieka",
  ],
  question: "Odpowiedź jest gotowa. Jaki rabat wpisać?",
  options: { approve: "Zgoda na 10%", limit: "Zostaw 5%", stop: "Nie wysyłaj" },
  results: {
    approve: "Człowiek zatwierdził rabat 10%. Odpowiedź wysłana, decyzja zapisana.",
    limit: "Człowiek ustalił rabat 5%. Agent poprawił odpowiedź i ją wysłał.",
    stop: "Człowiek zatrzymał wysyłkę. Wiadomość czeka na ręczną odpowiedź.",
  },
};

export type ApprovalText = typeof pl;

const en: ApprovalText = {
  title: "The agent prepares. A person decides.",
  lead: "This is the kind of work worth handing over to AI. The agent reads the message, checks the data and writes a reply. When something goes beyond the agreed rules, it stops and asks.",
  prompt: "Now you make the call.",
  note: "Runs in your browser on sample data. Nothing is sent.",
  restart: "Start again",
  inbox: "New message",
  message: "Hello, we need 30 conference chairs for 14 January. Would we get a 10% discount on an order that size?",
  log: "Agent log",
  steps: [
    "Read: 30 chairs, needed by 14 January, 10% discount requested",
    "Stock: 46 units, enough",
    "Delivery by 14 January: possible",
    "10% discount: above my 5% limit. A person has to decide",
  ],
  question: "The reply is ready. Which discount should it offer?",
  options: { approve: "Approve 10%", limit: "Keep it at 5%", stop: "Don't send" },
  results: {
    approve: "A person approved the 10% discount. Reply sent, decision logged.",
    limit: "A person set the discount at 5%. The agent corrected the reply and sent it.",
    stop: "A person stopped the reply. The message is waiting for a manual answer.",
  },
};

export const approvalDemo: Record<Lang, ApprovalText> = { pl, en };
