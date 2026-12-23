import type { Lang } from "./i18n";

/** Pakiety współpracy. Bez kwot: wycena po rozmowie. */
type Package = { name: string; forWhom: string; time: string; effect: string; scope: string[]; cta: string; tag?: string; example?: { label: string; href: string } };
type Packages = {
  title: string;
  lead: string;
  quote: string;
  items: Package[];
  care: { name: string; text: string };
  terms: { title: string; text: string }[];
};

const clinic = "/projekty/formularze-crm-powiadomienia/";

const pl: Packages = {
  title: "Zakres współpracy",
  lead: "Możesz zacząć od audytu albo od jednego procesu. Na początek wystarczy bezpłatna, 20-minutowa rozmowa, w której sprawdzimy, czy mogę pomóc i który krok ma sens.",
  quote: "Wycena po rozmowie",
  items: [
    {
      name: "Audyt procesu", time: "5 dni roboczych",
      forWhom: "Dla firm, które nie wiedzą, od czego zacząć",
      effect: "Wiesz, co warto zautomatyzować, a czego nie ruszać.",
      scope: ["Opis wybranego procesu krok po kroku", "Lista zmian w zalecanej kolejności", "Ocena ryzyka związanego z danymi", "Wycena wdrożenia", "Cena odliczana od wdrożenia zamówionego w ciągu 30 dni"],
      cta: "Zapytaj o audyt",
    },
    {
      name: "Pilot jednego procesu", time: "2–4 tygodnie", tag: "Dobry pierwszy krok",
      forWhom: "Dla firm, które znają swój najbardziej czasochłonny proces",
      effect: "Jeden proces działa automatycznie w codziennej pracy.",
      scope: ["Połączenie 1–2 programów, których już używacie", "Ustalone przed startem, co znaczy „działa”", "Testy na prawdziwych danych", "Szkolenie zespołu", "30 dni poprawek po uruchomieniu"],
      cta: "Opisz swój proces",
    },
    {
      name: "Wdrożenie systemowe", time: "zwykle 4–8 tygodni",
      forWhom: "Dla firm, w których praca przechodzi przez kilka programów",
      effect: "Kilka procesów działa razem, a błędy widać od razu.",
      scope: ["Kilka procesów lub kanałów kontaktu", "Połączenie z bazą klientów i systemem firmy", "Monitoring i powiadomienia o błędach", "Dokumentacja dla zespołu", "Plan działania na wypadek awarii"],
      cta: "Opisz projekt", example: { label: "Przykład tej skali: system dla kliniki", href: clinic },
    },
  ],
  care: {
    name: "Opieka po wdrożeniu",
    text: "Pilnuję, czy system działa, reaguję na błędy i wprowadzam drobne zmiany, na przykład gdy któryś z programów się zaktualizuje. Co miesiąc dostajesz krótki raport.",
  },
  terms: [
    { title: "Cena znana przed startem", text: "Dokładną kwotę ustalamy przed wdrożeniem. Zmienia się tylko wtedy, gdy wspólnie zmienimy zakres." },
    { title: "Płatność w etapach", text: "40% na start, 40% po pokazaniu działającej wersji i 20% po odbiorze." },
    { title: "Narzędzia bez narzutu", text: "Za programy, SMS-y i modele AI płacisz bezpośrednio dostawcom. Szacunek tych kosztów dostajesz przed startem." },
  ],
};

const en: Packages = {
  title: "Ways to work together",
  lead: "You can start with an audit or with a single process. A free 20-minute call is enough to begin: we check whether I can help and which step makes sense.",
  quote: "Quote after a call",
  items: [
    {
      name: "Process audit", time: "5 working days",
      forWhom: "For companies that don't know where to start",
      effect: "You know what is worth automating and what to leave alone.",
      scope: ["A step-by-step description of one process", "A list of changes in the recommended order", "An assessment of the data risks", "A quote for the implementation", "Price deducted from an implementation ordered within 30 days"],
      cta: "Ask about an audit",
    },
    {
      name: "Single-process pilot", time: "2–4 weeks", tag: "A good first step",
      forWhom: "For companies that know which process takes the most time",
      effect: "One process runs automatically in daily work.",
      scope: ["1–2 programs you already use, connected", "What “it works” means, agreed before the start", "Tests on real data", "Training for the team", "30 days of fixes after launch"],
      cta: "Describe your process",
    },
    {
      name: "System implementation", time: "usually 4–8 weeks",
      forWhom: "For companies whose work runs through several programs",
      effect: "Several processes work together and errors show up right away.",
      scope: ["Several processes or contact channels", "A connection to the customer database and company system", "Monitoring and error notifications", "Documentation for the team", "A plan for outages"],
      cta: "Describe the project", example: { label: "An example of this scale: the clinic's system", href: clinic },
    },
  ],
  care: {
    name: "Care after launch",
    text: "I check that the system works, react to errors and make small changes, for example when one of the programs is updated. You get a short report every month.",
  },
  terms: [
    { title: "Price known before the start", text: "We agree the exact amount before the implementation. It changes only if we change the scope together." },
    { title: "Payment in stages", text: "40% at the start, 40% after I show a working version and 20% after acceptance." },
    { title: "No markup on tools", text: "You pay for programs, texts and AI models directly to their providers. You get an estimate of these costs before the start." },
  ],
};

export const packages: Record<Lang, Packages> = { pl, en };
