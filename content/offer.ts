import type { Lang } from "./i18n";

/** Pasek dowodów i „Jak ograniczam ryzyko”. Tylko fakty z opisanych projektów i certyfikatów. */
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
};

export const offer: Record<Lang, Offer> = { pl, en };
