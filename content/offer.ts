import type { Lang } from "./i18n";

/** Pasek dowodów, „Jak ograniczam ryzyko” i „Od czego zaczynamy”. Tylko fakty z opisanych projektów i certyfikatów. */
const pl = {
  proofs: [
    { value: "2000+ zgłoszeń", label: "Od sierpnia 2026 obsłużył system dla kliniki, który zbudowałem i utrzymuję", href: "/projekty/formularze-crm-powiadomienia/" },
    { value: "5000+ rozmów", label: "Zamienionych w tekst w 3 miesiące dla call center z branży OZE", href: "/projekty/call-center-analiza-rozmow/" },
    { value: "227 sklepów, 14 tras", label: "Cyfrowy obieg zamówień dla mleczarni, w budowie", href: "/projekty/mleczarnia-automatyzacja-zamowien/" },
    { value: "ISO/IEC 42001", label: "Zdany egzamin na audytora wewnętrznego systemów zarządzania AI", href: "/#certyfikaty" },
  ],
  risk: {
    title: "Jak ograniczam ryzyko",
    lead: "Model AI nie powinien sam decydować o pieniądzach, terminach i obietnicach składanych klientom. Dlatego granice ustalamy, zanim system zacznie działać.",
    items: [
      { icon: "users", title: "Człowiek zatwierdza ważne decyzje", text: "Agent przygotowuje odpowiedź albo zgłoszenie, ale rabat, termin wizyty czy zmianę zamówienia potwierdza Twój zespół." },
      { icon: "document", title: "Fakty pochodzą z danych firmy", text: "Ceny, zasady i terminy system bierze z regulaminu, bazy klientów i rezerwacji. Kwoty liczy zwykły kod, który da się przetestować." },
      { icon: "check", title: "Zmiany najpierw na kopii testowej", text: "Nowe funkcje sprawdzam w osobnym środowisku. Do codziennej pracy trafiają dopiero po testach i mojej decyzji." },
      { icon: "pulse", title: "Awarię widać w monitoringu", text: "System pilnuje, czy każdy krok się udał. Gdy coś nie zadziała, próbuje ponownie, a ja dostaję powiadomienie, także poza godzinami pracy." },
    ],
    iso: { title: "Audytor wewnętrzny ISO/IEC 42001", text: "To międzynarodowa norma o tym, jak firma powinna nadzorować swoje systemy AI. Egzamin zdałem w grudniu 2026 roku.", link: "Zobacz certyfikat" },
  },
  start: {
    title: "Od czego zaczynamy",
    lead: "Nie musisz od razu zamawiać całego systemu. Zaczynamy od małego kroku, po którym wiadomo, czy automatyzacja ma sens.",
    steps: [
      { title: "Rozmowa i audyt procesu", text: "Pierwsza rozmowa jest bezpłatna. Rozmawiamy o tym, jak dziś wygląda praca: kto co robi, w jakich programach i co zabiera najwięcej czasu. Oglądam dokumenty, na których pracujecie.", result: "Odpowiedź, co warto zautomatyzować i w jakiej kolejności." },
      { title: "Prototyp na przykładowych danych", text: "Powstaje prosta wersja, którą Twój zespół może wypróbować, zanim ruszy pełna budowa.", result: "Działający przykład, na podstawie którego decydujesz, czy idziemy dalej." },
      { title: "Wdrożenie i utrzymanie", text: "Łączę rozwiązanie z programami, których firma już używa, testuję je i uruchamiam. Potem pilnuję, żeby działało, i poprawiam je, gdy zmienią się Wasze narzędzia.", result: "System w codziennej pracy, z monitoringiem i powiadomieniami o błędach." },
    ],
    resultLabel: "Co dostajesz",
    cta: "Opisz swój proces",
  },
};

export type Offer = typeof pl;

const en: Offer = {
  proofs: [
    { value: "2,000+ leads", label: "Handled since August 2026 by a clinic's system I built and maintain", href: "/projekty/formularze-crm-powiadomienia/" },
    { value: "5,000+ calls", label: "Turned into text in 3 months for a renewable-energy call center", href: "/projekty/call-center-analiza-rozmow/" },
    { value: "227 shops, 14 routes", label: "A digital order flow for a dairy, in development", href: "/projekty/mleczarnia-automatyzacja-zamowien/" },
    { value: "ISO/IEC 42001", label: "Passed the internal auditor exam for AI management systems", href: "/#certyfikaty" },
  ],
  risk: {
    title: "How I limit the risk",
    lead: "An AI model shouldn't decide on its own about money, dates and promises made to customers. That is why we set the limits before the system starts working.",
    items: [
      { icon: "users", title: "A person approves important decisions", text: "The agent prepares a reply or a request, but your team confirms the discount, the appointment or the order change." },
      { icon: "document", title: "Facts come from the company's data", text: "The system takes prices, rules and dates from your policies, customer database and bookings. Amounts are calculated by ordinary code that can be tested." },
      { icon: "check", title: "Changes go to a test copy first", text: "I check new features in a separate environment. They reach daily work only after testing and my decision." },
      { icon: "pulse", title: "Monitoring shows failures", text: "The system checks whether every step worked. When something fails, it tries again and I get a notification, also outside working hours." },
    ],
    iso: { title: "ISO/IEC 42001 internal auditor", text: "It is an international standard on how a company should oversee its AI systems. I passed the exam in December 2026.", link: "View certificate" },
  },
  start: {
    title: "Where we start",
    lead: "You don't have to order a whole system right away. We begin with a small step that shows whether automation makes sense.",
    steps: [
      { title: "A talk and a process audit", text: "The first talk is free. We go through how the work looks today: who does what, in which programs and what takes the most time. I look at the documents you work with.", result: "An answer on what is worth automating and in what order." },
      { title: "A prototype on sample data", text: "I build a simple version your team can try before the full build starts.", result: "A working example you can use to decide whether we go on." },
      { title: "Launch and maintenance", text: "I connect the solution to the programs the company already uses, test it and put it to work. Then I keep it running and adjust it when your tools change.", result: "A system in daily use, with monitoring and error notifications." },
    ],
    resultLabel: "What you get",
    cta: "Describe your process",
  },
};

export const offer: Record<Lang, Offer> = { pl, en };
