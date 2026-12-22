/**
 * Dwie wersje językowe. Polski jest pod głównymi adresami (/, /projekty/…),
 * angielski pod /en/. Tu są teksty interfejsu; treści (hero, o mnie, projekty) są w content/.
 */
export const langs = ["pl", "en"] as const;
export type Lang = (typeof langs)[number];

/** Ścieżka w danym języku: localePath("en", "/projekty/x/") → "/en/projekty/x/". */
export const localePath = (lang: Lang, path: string) => (lang === "pl" ? path : `/en${path}`);

/** Ta sama strona w drugim języku (do przełącznika PL / EN). */
export const switchPath = (pathname: string, to: Lang) => {
  const base = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  return localePath(to, base);
};

const pl = {
  htmlLang: "pl",
  ogLocale: "pl_PL",
  meta: {
    title: "Automatyzacje i agenci AI dla firm",
    description:
      "Automatyzuję zgłoszenia, zamówienia i powtarzalne pytania klientów, łącząc AI z programami, których firma już używa. Człowiek zatwierdza ważne decyzje. Łódź i zdalnie.",
  },
  skipToContent: "Przejdź do treści",
  nav: {
    label: "Nawigacja główna",
    home: "strona główna",
    help: "W czym pomagam",
    work: "Realizacje",
    process: "Jak pracuję",
    about: "O mnie",
    contact: "Opisz swój proces",
    contactShort: "Kontakt",
    menuOpen: "Otwórz menu",
    menuClose: "Zamknij menu",
    menu: "Menu",
    close: "Zamknij",
    switchTo: "English version",
  },
  rail: { label: "Kontakt i profile", contact: "Kontakt" },
  hero: {
    primary: "Opisz swój proces",
    secondary: "Zobacz realizacje",
    role: "Automatyzacje i integracje z AI",
  },
  about: { certs: "Certyfikaty i kursy" },
  cert: { open: "pokaż certyfikat i szczegóły", see: "Zobacz certyfikat", close: "Zamknij", full: "Otwórz w pełnej rozdzielczości" },
  contact: {
    title: "Porozmawiajmy o współpracy.",
    lead: "Opisz jedną rzecz, która zabiera w firmie za dużo czasu, i napisz, z jakich programów korzystacie. Odpowiem, czy mogę pomóc i od czego bym zaczął. Jeśli automatyzacja nie ma sensu, też to napiszę. Odpowiadam w ciągu 3 dni roboczych, a pierwsza rozmowa jest bezpłatna.",
    write: "Napisz wiadomość",
    copy: "Skopiuj adres",
    copied: "Skopiowano",
    team: [
      { label: "Jak zaczynamy", value: "Krótka, bezpłatna rozmowa o tym, jak dziś wygląda praca. Potem decyzja, czy i co warto automatyzować" },
      { label: "Współpraca", value: "Pojedynczy projekt albo budowa i dalsza opieka nad systemem" },
      { label: "Zakres", value: "Automatyzacje, łączenie systemów, agenci AI i proste aplikacje dla firm" },
      { label: "Czego nie robię", value: "Samych stron i landing page'y, za którymi nie stoi żaden system" },
    ],
    topicsLabel: "Albo wybierz, o co chodzi:",
    topics: [
      { label: "Realizacja projektu", subject: "Realizacja projektu", hint: "Na przykład: zamówienia przyjmujemy przez telefon, a potem ktoś przepisuje je do komputera." },
      { label: "Pytanie o jeden z projektów", subject: "Pytanie o projekt", hint: "Który projekt i co chcesz o nim wiedzieć?" },
      { label: "Dołączenie do zespołu", subject: "Dołączenie do zespołu", hint: "Jaka rola, jaki zespół i od kiedy?" },
    ],
  },
  contactForm: {
    title: "Napisz do mnie",
    lead: "Kilka zdań wystarczy. Strona przygotuje z nich e-mail do otwarcia w Twojej aplikacji pocztowej, a ja odpowiem w ciągu 3 dni roboczych.",
    topic: "O co chodzi?",
    message: "Wiadomość",
    process: "Co zabiera najwięcej czasu?",
    programs: "Jakich programów używacie? (opcjonalnie)",
    programsHint: "Na przykład: WordPress, poczta firmowa, arkusz kalkulacyjny",
    programsLine: "Programy",
    name: "Imię lub firma (opcjonalnie)",
    submit: "Otwórz w aplikacji pocztowej",
    readyTitle: "Wiadomość jest gotowa.",
    readyText: "Strona próbowała otworzyć ją w Twojej aplikacji pocztowej. Jeśli się otworzyła, sprawdź treść i wyślij ją stamtąd. Jeśli nie, skopiuj wiadomość i wyślij ją na adres:",
    copyMessage: "Skopiuj wiadomość",
    edit: "Wróć do edycji",
    or: "Wolisz inaczej?",
    close: "Zamknij",
    empty: "Napisz choć jedno zdanie.",
  },
  footer: { tech: "Technologie i integracje, z których korzystam", top: "Wróć na górę" },
  case: {
    back: "Wszystkie projekty",
    client: "Klient",
    role: "Rola",
    period: "Okres",
    status: "Status",
    stack: "Stack",
    orderCard: "Karta zamówień dla jednej trasy",
    sampleData: "Dane przykładowe",
    modules: "Moduły systemu",
    architecture: "Od strony technicznej",
    brief: ["Problem", "Rozwiązanie", "Efekt"],
    infra: "Infrastruktura",
    flowCaption: "Jak to działa",
    flowStart: "Start",
    flowEnd: "Efekt",
    next: "Następny projekt:",
    notTranslated: "",
    dash: "Sklep świadomie nie zamawia",
  },
  notFound: { title: "Tej strony nie ma.", back: "Wróć na stronę główną" },
};

export type UI = typeof pl;

const en: UI = {
  htmlLang: "en",
  ogLocale: "en_US",
  meta: {
    title: "Automation and AI agents for companies",
    description:
      "I automate leads, orders and repeated customer questions by connecting AI to the programs a company already uses. A person approves important decisions. Łódź, Poland and remote.",
  },
  skipToContent: "Skip to content",
  nav: {
    label: "Main navigation",
    home: "home page",
    help: "How I help",
    work: "Work",
    process: "How I work",
    about: "About",
    contact: "Describe your process",
    contactShort: "Contact",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    menu: "Menu",
    close: "Close",
    switchTo: "Wersja polska",
  },
  rail: { label: "Contact and profiles", contact: "Contact" },
  hero: {
    primary: "Describe your process",
    secondary: "See my work",
    role: "Automation and AI integrations",
  },
  about: { certs: "Certificates and courses" },
  cert: { open: "show certificate and details", see: "View certificate", close: "Close", full: "Open in full resolution" },
  contact: {
    title: "Let's talk about working together.",
    lead: "Describe one thing that takes too much time in your company and which programs you use. I'll tell you whether I can help and where I would start. If automation doesn't make sense, I'll say that too. I reply within 3 working days and the first talk is free.",
    write: "Write a message",
    copy: "Copy address",
    copied: "Copied",
    team: [
      { label: "How we start", value: "A short, free talk about how the work looks today. Then a decision on whether and what to automate" },
      { label: "Working together", value: "A single project, or building a system and looking after it" },
      { label: "Scope", value: "Automations, connected systems, AI agents and simple applications for companies" },
      { label: "What I don't take on", value: "Standalone websites or landing pages with no system behind them" },
    ],
    topicsLabel: "Or pick what it's about:",
    topics: [
      { label: "Project delivery", subject: "Project delivery", hint: "For example: we take orders by phone and then someone types them into the computer." },
      { label: "A question about one of the projects", subject: "Question about a project", hint: "Which project, and what would you like to know?" },
      { label: "Joining your team", subject: "Joining your team", hint: "What role, what team and from when?" },
    ],
  },
  contactForm: {
    title: "Get in touch",
    lead: "A few sentences are enough. The site turns them into an email you can open in your mail app, and I'll reply within 3 working days.",
    topic: "What is it about?",
    message: "Message",
    process: "What takes the most time?",
    programs: "Which programs do you use? (optional)",
    programsHint: "For example: WordPress, company email, a spreadsheet",
    programsLine: "Programs",
    name: "Name or company (optional)",
    submit: "Open in your mail app",
    readyTitle: "Your message is ready.",
    readyText: "The site tried to open it in your mail app. If it opened, review it and send it from there. If not, copy the message and send it to:",
    copyMessage: "Copy message",
    edit: "Back to editing",
    or: "Prefer another way?",
    close: "Close",
    empty: "Write at least one sentence.",
  },
  footer: { tech: "Technologies and integrations I work with", top: "Back to top" },
  case: {
    back: "All projects",
    client: "Client",
    role: "Role",
    period: "Period",
    status: "Status",
    stack: "Stack",
    orderCard: "Order card for one delivery route",
    sampleData: "Sample data",
    modules: "System modules",
    architecture: "The technical side",
    brief: ["Problem", "Solution", "Result"],
    infra: "Infrastructure",
    flowCaption: "How it works",
    flowStart: "Start",
    flowEnd: "Result",
    next: "Next project:",
    notTranslated: "The full case study is available in Polish for now; the English version is on its way.",
    dash: "The shop deliberately orders nothing",
  },
  notFound: { title: "This page doesn't exist.", back: "Back to the home page" },
};

export const ui: Record<Lang, UI> = { pl, en };
