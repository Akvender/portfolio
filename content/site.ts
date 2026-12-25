import type { Lang } from "./i18n";

/** Dane wspólne dla obu języków. */
export const site = {
  name: "Robert Świeboda",
  /** Pełny adres strony (sitemap, Open Graph). Ustaw NEXT_PUBLIC_SITE_URL przy buildzie. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://akvender.github.io",
  email: "robert.swieboda.dev@gmail.com",
  /** Adres, na który formularz wysyła wiadomość (np. webhook). Pusty = formularz otwiera pocztę odwiedzającego. */
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "",
  github: "https://github.com/Akvender",
  /** Kod konta GoatCounter (np. „robertswieboda” z robertswieboda.goatcounter.com); pusty = licznik wyłączony. */
  goatcounter: "",
  /** Adres profilu LinkedIn; pusty = przycisk ukryty. */
  linkedin: "https://www.linkedin.com/in/robertswieboda/",
  /** Publiczny profil TryHackMe; pusty = link ukryty. */
  tryhackme: "https://tryhackme.com/p/akvenderyt",
} as const;

const photo = "/images/portrait-robert.webp";
const cert = { src: "/images/cert-aidevs4.webp", width: 1600, height: 1131, badge: "/images/badge-aidevs4.webp" };
const certIso = { src: "/images/cert-iso42001.webp", width: 1600, height: 2263, badge: "/images/badge-pcc-cert.webp" };

/** Treści strony głównej w obu językach. Ton: pokazuję, co umiem i co zbudowałem — bez sprzedawania. */
const content = {
  pl: {
    hero: {
      eyebrow: "Automatyzacje i agenci AI dla firm · Łódź i zdalnie",
      note: "Pierwsza rozmowa jest bezpłatna. Odpowiadam w ciągu 3 dni roboczych.",
      title: "Powtarzalną pracę oddaj systemowi. Decyzje zostaw ludziom.",
      lead: "Automatyzuję zgłoszenia, zamówienia i powtarzalne pytania klientów, łącząc programy, których Twoja firma już używa. Ważne decyzje nadal zatwierdza człowiek.",
      photo,
      photoAlt: "Robert Świeboda — portret na ciemnym tle",
    },
    about: {
      /** Zdjęcie obok tekstu; pusty = sekcja w jednej kolumnie. */
      photo: "/images/robert-o-mnie.webp",
      photoAlt: "Robert Świeboda w czarnej koszuli na ciemnym tle",
      title: "Kto za tym stoi",
      paragraphs: [
        "Prowadzę wdrożenie od pierwszej rozmowy po opiekę nad działającym systemem: ustalam zakres, łączę programy i odpowiadam za to, żeby całość działała po uruchomieniu. Działam z Łodzi i zdalnie.",
        "Od maja 2025 do lipca 2026 współpracowałem z call center S8lls, dla którego w ciągu 4–5 miesięcy zbudowałem system transkrypcji i analizy rozmów; w kampanii dla firmy z branży OZE obsłużył on ponad 5 000 rozmów w trzy miesiące. Od lipca 2026 łączę współpracę z agencją marketingową z projektami freelance, a równolegle studiuję informatykę na Politechnice Łódzkiej.",
        "Kod powstaje z pomocą agentów AI. Wymagania, testy i decyzje o tym, co trafia do użytku, należą do mnie.",
      ],
    },
    proofs: [
      {
        ...certIso,
        alt: "Certyfikat audytora wewnętrznego systemu zarządzania sztuczną inteligencją według ISO/IEC 42001:2023, wystawiony przez PCC-CERT dla Roberta Świebody 18 grudnia 2026",
        title: "Audytor wewnętrzny ISO/IEC 42001",
        meta: "PCC-CERT · kurs i zdany egzamin · 2026",
        text: "ISO/IEC 42001 to międzynarodowa norma dla systemów zarządzania sztuczną inteligencją. Kurs przygotował mnie do audytów wewnętrznych w firmach, które korzystają z AI: od planu i oceny ryzyka, przez sprawdzenie dowodów, po raport z niezgodnościami.",
      },
      {
        ...cert,
        alt: "Certyfikat ukończenia kursu AI_devs 4: Builders wystawiony dla Roberta Świebody, 1 października 2026",
        title: "AI_devs 4: Builders",
        meta: "Certyfikat ukończenia · 2026",
        text: "5-tygodniowy kurs budowania produkcyjnych rozwiązań AI: LLM w kodzie, context engineering, ewaluacje i systemy wieloagentowe. W trakcie kursu wykonałem ponad 25 praktycznych zadań.",
      },
    ],
    courses: [
      {
        title: "Wyróżnienie w konkursie „Dziś Uczeń – Jutro Student”",
        meta: "Politechnika Świętokrzyska · 2024",
        text: "Kategoria Informatyka.",
      },
      {
        title: "Zero2Junior — kurs Daniela Rozieckiego",
        meta: "Kurs · 2022",
        text: "Kurs wprowadzający do programowania z osobnym modułem o automatyzacjach: Integromat (dziś Make), Airtable i formularze w Tally.",
      },
      {
        title: "TryHackMe",
        meta: "Nauka bezpieczeństwa · od 2024",
        text: "Ćwiczenia z bezpieczeństwa sieci, Linuksa i aplikacji webowych. Pomagają mi lepiej zabezpieczać serwery i integracje, które stawiam.",
        more: "Szczegóły",
        details: ["Ukończona ścieżka Pre Security", "Odznaki: OWASP Top 10, Wireshark, Networking Nerd, World Wide Web, Webbed, cat linux.txt"],
        link: { label: "Profil na TryHackMe", href: "https://tryhackme.com/p/akvenderyt" },
      },
    ],
  },
  en: {
    hero: {
      eyebrow: "Automation and AI agents for companies · Łódź, Poland and remote",
      note: "The first call is free. I reply within 3 working days.",
      title: "Let the system handle repetitive work. Leave decisions to people.",
      lead: "I automate enquiries, orders and repetitive customer questions by connecting the software your company already uses. People still approve the decisions that matter.",
      photo,
      photoAlt: "Robert Świeboda — portrait on a dark background",
    },
    about: {
      photo: "/images/robert-o-mnie.webp",
      photoAlt: "Robert Świeboda in a black shirt on a dark background",
      title: "Who is behind this",
      paragraphs: [
        "I lead each implementation from the first conversation to ongoing care: I define the scope, connect the systems and take responsibility for keeping everything running after launch. I am based in Łódź and work remotely.",
        "From May 2025 to July 2026, I worked with the S8lls call centre, where I built a call transcription and analysis system over four to five months; during a campaign for a renewable-energy company, it processed more than 5,000 calls in three months. Since July 2026, I have combined work with a marketing agency with freelance projects, while studying computer science at Lodz University of Technology.",
        "The code is developed with the help of AI agents. Requirements, testing and decisions about what goes into production are mine.",
      ],
    },
    proofs: [
      {
        ...certIso,
        alt: "Internal auditor certificate for artificial intelligence management systems according to ISO/IEC 42001:2023, issued by PCC-CERT to Robert Świeboda on 18 December 2026",
        title: "ISO/IEC 42001 Internal Auditor",
        meta: "PCC-CERT · course and exam passed · 2026",
        text: "ISO/IEC 42001 is the international standard for AI management systems. The course prepared me to run internal audits at companies that use AI: from planning and risk assessment, through reviewing evidence, to a report on nonconformities.",
      },
      {
        ...cert,
        alt: "AI_devs 4: Builders course completion certificate issued to Robert Świeboda, 1 October 2026",
        title: "AI_devs 4: Builders",
        meta: "Certificate of completion · 2026",
        text: "A 5-week course on building production-ready AI solutions: LLMs in code, context engineering, evaluations and multi-agent systems. I completed over 25 hands-on assignments during the course.",
      },
    ],
    courses: [
      {
        title: "Honorable mention in the “Dziś Uczeń – Jutro Student” competition",
        meta: "Kielce University of Technology · 2024",
        text: "Computer science category.",
      },
      {
        title: "Zero2Junior — Daniel Roziecki's course",
        meta: "Course · 2022",
        text: "An introductory programming course with a dedicated automation module: Integromat (now Make), Airtable and Tally forms.",
      },
      {
        title: "TryHackMe",
        meta: "Security training · since 2024",
        text: "Hands-on exercises in network, Linux and web application security. They help me secure the servers and integrations I set up.",
        more: "Details",
        details: ["Completed the Pre Security path", "Badges: OWASP Top 10, Wireshark, Networking Nerd, World Wide Web, Webbed, cat linux.txt"],
        link: { label: "TryHackMe profile", href: "https://tryhackme.com/p/akvenderyt" },
      },
    ],
  },
} satisfies Record<Lang, unknown>;

export const getContent = (lang: Lang) => content[lang];
export type Proof = (typeof content)["pl"]["proofs"][number];
