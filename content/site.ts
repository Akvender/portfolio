import type { Lang } from "./i18n";

/** Dane wspólne dla obu języków. */
export const site = {
  name: "Robert Świeboda",
  /** Pełny adres strony (sitemap, Open Graph). Ustaw NEXT_PUBLIC_SITE_URL przy buildzie. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://akvender.github.io",
  email: "robert.swieboda.dev@gmail.com",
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
      title: "Agenci AI i automatyzacje, nad którymi masz kontrolę.",
      lead: "Łączę systemy, z których firma już korzysta, i oddaję AI powtarzalną pracę: czytanie zgłoszeń, przepisywanie danych, przygotowanie odpowiedzi. Ważne decyzje zostają po stronie ludzi. Pracuję z Łodzi i zdalnie.",
      photo,
      photoAlt: "Robert Świeboda — portret na ciemnym tle",
    },
    about: {
      /** Zdjęcie przy pracy; pusty = sekcja w jednej kolumnie. */
      photo: "",
      photoAlt: "",
      title: "Zaczynam od procesu, nie od narzędzia.",
      paragraphs: [
        "Komercyjnie pracuję od 2025 roku. Przez ponad rok budowałem system transkrypcji i analizy rozmów dla call center, a od lipca 2026 roku pracuję w agencji marketingowej i prowadzę własne projekty. Studiuję informatykę na Politechnice Łódzkiej.",
        "Prowadzę wdrożenia od analizy procesu po utrzymanie: ustalam zakres z klientem, dobieram narzędzia, łączę systemy i odpowiadam za ich działanie po uruchomieniu. Od ponad roku koordynuję też obsługę techniczną zawodów pływackich.",
        "Kod powstaje z pomocą agentów AI. Ustalam wymagania i uprawnienia, wynik przechodzi testy i osobny przegląd, a o wdrożeniu na produkcję decyduję ja. Znam wymagania normy ISO/IEC 42001 dla systemów zarządzania AI: w grudniu 2026 roku zdałem egzamin na audytora wewnętrznego.",
      ],
      steps: [
        { title: "Analiza procesu", text: "Rozmawiam z osobami, które wykonują tę pracę, i oglądam ich dokumenty. Ustalamy, co zabiera najwięcej czasu i co warto zautomatyzować." },
        { title: "Prototyp", text: "Powstaje prosta wersja, którą można wypróbować na przykładowych danych. Widać, czy pomysł się sprawdza, zanim ruszy pełna budowa." },
        { title: "Wdrożenie", text: "Łączę rozwiązanie z programami, których firma już używa. Sprawdzam je na testach i dopiero potem uruchamiam w codziennej pracy." },
        { title: "Utrzymanie", text: "Pilnuję, żeby system działał. Gdy coś się zepsuje, dostaję powiadomienie i mogę szybko zareagować." },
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
      title: "AI agents and automations that stay under your control.",
      lead: "I connect the systems a company already uses and hand repetitive work over to AI: reading requests, copying data, preparing replies. The important decisions stay with people. Based in Łódź, Poland, working remotely.",
      photo,
      photoAlt: "Robert Świeboda — portrait on a dark background",
    },
    about: {
      photo: "",
      photoAlt: "",
      title: "I start with the process, not the tool.",
      paragraphs: [
        "I have worked commercially since 2025. I spent over a year building a call transcription and analysis system for a call center. Since July 2026 I have worked at a marketing agency and run my own projects. I study computer science at Lodz University of Technology.",
        "I run projects from process analysis to maintenance: I agree the scope with the client, choose the tools, connect the systems and stay responsible for them after launch. For over a year I have also coordinated technical support at swimming competitions.",
        "Code is written with the help of AI agents. I set the requirements and permissions, the result goes through tests and a separate review, and I decide what goes to production. I know the requirements of ISO/IEC 42001 for AI management systems: in December 2026 I passed the internal auditor exam.",
      ],
      steps: [
        { title: "Process analysis", text: "I talk to the people who do the work and look at their documents. Together we find what takes the most time and what is worth automating." },
        { title: "Prototype", text: "I build a simple version you can try on sample data. It shows whether the idea works before the full build starts." },
        { title: "Launch", text: "I connect the solution to the programs the company already uses. It goes through testing first and only then into daily work." },
        { title: "Maintenance", text: "I keep an eye on the system. When something breaks, I get a notification and can react quickly." },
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
