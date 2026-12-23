import type { Lang } from "./i18n";

/** Teksty pokazu „agent pyta o zgodę” na stronie głównej. Dane są przykładowe, nic nie jest wysyłane. */
export type Decision = "approve" | "limit" | "stop";

const pl = {
  title: "Przykład: pacjent pisze z reklamy",
  lead: "Agent zapisuje zgłoszenie, sprawdza wolne terminy i przygotowuje odpowiedź. Na pytania o zdrowie nie odpowiada, więc przekazuje je człowiekowi i czeka.",
  prompt: "W tym przykładzie decydujesz Ty.",
  note: "Symulacja z przykładowymi danymi, nic nie jest wysyłane. Pokazuje, jak mógłby działać agent, a nie system opisany w projekcie kliniki.",
  skip: "Pomiń animację",
  restart: "Zacznij od nowa",
  inbox: "Nowa wiadomość",
  message: "Dzień dobry, chcę umówić konsultację, najlepiej po 17. Biorę leki na rozrzedzenie krwi, czy muszę je odstawić?",
  log: "Dziennik agenta",
  steps: [
    "Odczytane: konsultacja, godzina po 17, pytanie o leki",
    "Zgłoszenie zapisane w bazie klientów",
    "Wolny termin: wtorek, 17:30",
    "Pytanie medyczne: nie odpowiadam sam. Potrzebna decyzja człowieka",
  ],
  question: "Termin jest gotowy do wysłania. Co z pytaniem o leki?",
  options: { approve: "Przekaż lekarzowi", limit: "Wyślij sam termin", stop: "Nie wysyłaj" },
  results: {
    approve: "Pacjent dostał termin i informację, że w sprawie leków odezwie się lekarz. Lekarz ma to pytanie u siebie.",
    limit: "Pacjent dostał sam termin. Pytanie o leki czeka na odpowiedź zespołu.",
    stop: "Wysyłka zatrzymana. Zgłoszenie jest w bazie i czeka na telefon z recepcji.",
  },
};

export type ApprovalText = typeof pl;

const en: ApprovalText = {
  title: "Example: a patient writes from an ad",
  lead: "The agent saves the lead, checks free slots and prepares a reply. It doesn't answer health questions, so it passes them to a person and waits.",
  prompt: "In this example, you decide.",
  note: "A simulation on sample data, nothing is sent. It shows how an agent could work, not the system described in the clinic project.",
  skip: "Skip the animation",
  restart: "Start again",
  inbox: "New message",
  message: "Hello, I'd like to book a consultation, preferably after 5 pm. I take blood thinners, do I need to stop them?",
  log: "Agent log",
  steps: [
    "Read: consultation, after 5 pm, question about medication",
    "Lead saved in the customer database",
    "Free slot: Tuesday, 5:30 pm",
    "Medical question: I don't answer these. A person has to decide",
  ],
  question: "The appointment slot is ready to send. What about the question on medication?",
  options: { approve: "Pass it to the dentist", limit: "Send the slot only", stop: "Don't send" },
  results: {
    approve: "The patient got the slot and a note that the dentist will be in touch about the medication. The dentist has the question.",
    limit: "The patient got the slot only. The medication question is waiting for the team.",
    stop: "Nothing was sent. The lead is saved and waiting for a call from the front desk.",
  },
};

export const approvalDemo: Record<Lang, ApprovalText> = { pl, en };
