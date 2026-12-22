import type { Lang } from "./i18n";

/** Otwarcie podstron realizacji: nagłówek, trzy zdania „w skrócie” i scena pokazująca działanie. Język zwykły, bez nazw narzędzi. */
type SceneBase = { caption: string };
export type Scene = SceneBase & (
  | { kind: "sms"; formTitle: string; fields: string[][]; smsTitle: string; sms: string; after: string[] }
  | { kind: "chat"; question: string; steps: string[]; answer: string }
  | { kind: "compare"; beforeTitle: string; before: string[]; afterTitle: string; after: string[] }
  | { kind: "transcript"; lines: { who: string; text: string }[]; resultTitle: string; result: string[] }
  | { kind: "review"; steps: { who: string; text: string; alert?: boolean }[] }
  | { kind: "tiles"; inputTitle: string; fields: string[][]; tilesLabel: string }
);

export type CaseIntro = {
  headline: string;
  lead: string;
  /** Kolejno: problem, rozwiązanie, efekt. */
  brief: [string, string, string];
  scene: Scene;
};

const pl: Record<string, CaseIntro> = {
  "formularze-crm-powiadomienia": {
    headline: "Pacjent zostawia numer i od razu dostaje SMS",
    lead: "System dla kliniki dentystycznej, który sam przyjmuje zgłoszenia z reklam i ze strony. Działa od sierpnia 2026 i obsłużył już ponad 2000 zgłoszeń. Zbudowałem go w około dwa miesiące i nadal utrzymuję.",
    brief: [
      "Zgłoszenia przychodzą z reklam i ze strony. Każde trzeba zapisać, przekazać zespołowi i szybko na nie odpowiedzieć.",
      "Formularze, baza klientów, SMS-y i poczta są połączone. Zgłoszenie samo trafia tam, gdzie trzeba.",
      "Pacjent dostaje wiadomość od razu, zespół widzi zgłoszenie, a system reklamowy wie, które kontakty zostały pacjentami.",
    ],
    scene: {
      kind: "sms", caption: "Przykładowe dane i treść wiadomości.",
      formTitle: "Formularz z reklamy", fields: [["Imię", "Anna"], ["Telefon", "600 000 000"], ["Temat", "Konsultacja"]],
      smsTitle: "SMS do pacjentki", sms: "Dziękujemy za zgłoszenie. Zadzwonimy, żeby ustalić termin wizyty.",
      after: ["Zgłoszenie zapisane w bazie klientów", "Zespół kliniki dostał powiadomienie"],
    },
  },
  "agent-obslugi-klienta": {
    headline: "Agent, który sprawdza dane, zanim odpowie klientowi",
    lead: "Asystent AI dla fikcyjnej wypożyczalni rowerów, zbudowany jako zadanie rekrutacyjne. Odpowiada na podstawie regulaminu i rezerwacji.",
    brief: [
      "Model językowy potrafi podać zmyśloną cenę albo zasadę tak samo pewnie jak prawdziwą.",
      "Agent najpierw szuka w regulaminie i rezerwacjach. Kwoty zwrotów liczy zwykły kod, nie AI.",
      "W teście 59 z 60 odpowiedzi przeszło kontrolę. Gdy agent nie zna odpowiedzi, odsyła do człowieka.",
    ],
    scene: {
      kind: "chat", caption: "Rozmowa z testów agenta, odpowiedź skrócona.",
      question: "Chcę anulować rezerwację CW‑1002. Ile pieniędzy dostanę z powrotem?",
      steps: ["Sprawdza rezerwację CW‑1002", "Liczy zwrot: 40 € za wypożyczenie i 300 € kaucji"],
      answer: "Zwrot wyniesie 340 €. Nie mogę sam anulować rezerwacji, w tej sprawie skontaktuj się z obsługą.",
    },
  },
  "mleczarnia-automatyzacja-zamowien": {
    headline: "Karta zamówień, której nie trzeba przepisywać",
    lead: "Lokalna mleczarnia przyjmuje zamówienia przez telefon i zapisuje je na kartkach. We dwóch budujemy system, który zastąpi to jednym cyfrowym obiegiem.",
    brief: [
      "Jedno zamówienie przechodzi przez sześć etapów, a te same dane są po drodze przepisywane kilka razy.",
      "Na ekranie jest ta sama karta, którą pracownicy znają z papieru. Zmienia się obieg, nie przyzwyczajenia.",
      "Docelowo zamówienie wpisuje się raz: produkcja widzi je od razu, a dokumenty trafiają do programu księgowego.",
    ],
    scene: {
      kind: "compare", caption: "System jest w budowie, przed testami w mleczarni.",
      beforeTitle: "Dziś", before: ["Telefon", "Kartka", "Skan", "Wydruk", "Telefon z wagami", "Ręczny wpis"],
      afterTitle: "Docelowo", after: ["Biuro wpisuje zamówienie", "Produkcja widzi je od razu", "Plik trafia do programu księgowego"],
    },
  },
  "call-center-analiza-rozmow": {
    headline: "Ponad 5000 rozmów zamienionych w tekst i wnioski",
    lead: "Narzędzie dla call center firmy z branży odnawialnych źródeł energii. Zapisuje rozmowy jako tekst, a AI wyciąga z nich najważniejsze informacje.",
    brief: [
      "Przy tysiącach rozmów trudno ręcznie sprawdzić, o czym mówili klienci.",
      "Każda rozmowa zamienia się w tekst, a model językowy analizuje jej treść.",
      "W 3 miesiące przez narzędzie przeszło ponad 5000 rozmów, a wyniki trafiały do jednej bazy.",
    ],
    scene: {
      kind: "transcript", caption: "Rozmowa wymyślona na potrzeby przykładu.",
      lines: [
        { who: "Konsultant", text: "Czy rozważają Państwo instalację w tym roku?" },
        { who: "Klient", text: "Tak, ale najpierw chcę poznać koszt. Proszę zadzwonić po piętnastym." },
      ],
      resultTitle: "Wnioski z rozmowy", result: ["Klient zainteresowany", "Pyta o koszt", "Oddzwonić po 15."],
    },
  },
  "agenci-ai": {
    headline: "Jeden agent pisze, a drugi sprawdza",
    lead: "Agenci AI czytają, porządkują i pilnują za mnie powtarzalnych rzeczy. Każdy ma jedno zadanie i tylko takie uprawnienia, jakich potrzebuje.",
    brief: [
      "AI pisze szybko, ale potrafi się pomylić i sama tego nie zauważyć.",
      "Pracę dzielę na role. Agent, który pisze, nie ocenia własnego tekstu: robi to osobny agent.",
      "Rozbieżności wychodzą przed publikacją, a do poprawki trafia tylko to, co się nie zgadza.",
    ],
    scene: {
      kind: "review", caption: "Uproszczony przykład.",
      steps: [
        { who: "Agent, który pisze", text: "„Raport wysyła się co godzinę.”" },
        { who: "Agent, który sprawdza", text: "Nie zgadza się. W kodzie jest raz na dobę.", alert: true },
        { who: "Po poprawce", text: "„Raport wysyła się raz na dobę.”" },
      ],
    },
  },
  "generator-grafik-produktowych": {
    headline: "400 grafik z danych produktu",
    lead: "Narzędzie dla sklepu internetowego z wąskiej, specjalistycznej branży. Tworzy grafiki do sklepu i reklam na podstawie informacji o produkcie.",
    brief: [
      "Sklep potrzebował dużej liczby grafik w jednym, spójnym stylu.",
      "Program pobiera dane produktu i na ich podstawie zleca grafikę modelowi AI.",
      "Powstało 400 grafik do sklepu i reklam. Projekt jest zakończony.",
    ],
    scene: {
      kind: "tiles", caption: "Przykładowe dane. Samych grafik nie pokazuję, bo należą do klienta.",
      inputTitle: "Dane produktu", fields: [["Nazwa", "Produkt A"], ["Kolor", "Czarny"], ["Format", "Sklep i reklama"]],
      tilesLabel: "Każdy kwadrat to jedna z 400 grafik",
    },
  },
};

const en: Record<string, CaseIntro> = {
  "formularze-crm-powiadomienia": {
    headline: "A patient leaves a number and gets a text right away",
    lead: "A system for a dental clinic that takes in leads from ads and the website on its own. It has run since August 2026 and handled over 2,000 leads. I built it in about two months and still maintain it.",
    brief: [
      "Leads come from ads and the website. Each one has to be saved, passed to the team and answered quickly.",
      "The forms, customer database, texts and email are connected. A lead goes where it should on its own.",
      "The patient gets a message right away, the team sees the lead, and the ad platform learns which leads became patients.",
    ],
    scene: {
      kind: "sms", caption: "Sample data and message text.",
      formTitle: "Ad form", fields: [["Name", "Anna"], ["Phone", "600 000 000"], ["Topic", "Consultation"]],
      smsTitle: "Text to the patient", sms: "Thank you for getting in touch. We will call you to arrange a visit.",
      after: ["Lead saved in the customer database", "Clinic team notified"],
    },
  },
  "agent-obslugi-klienta": {
    headline: "An agent that checks the data before it answers",
    lead: "An AI assistant for a fictional bike rental shop, built as a recruitment task. It answers from the shop's policies and bookings.",
    brief: [
      "A language model can state a made-up price or rule just as confidently as a real one.",
      "The agent searches the policies and bookings first. Refunds are calculated by ordinary code, not AI.",
      "In testing, 59 of 60 answers passed the checks. When the agent doesn't know, it points to a person.",
    ],
    scene: {
      kind: "chat", caption: "A conversation from the agent's tests, translated and shortened.",
      question: "I want to cancel booking CW‑1002. How much money will I get back?",
      steps: ["Looks up booking CW‑1002", "Calculates the refund: €40 rental and €300 deposit"],
      answer: "Your refund will be €340. I can't cancel the booking myself, so please contact our staff.",
    },
  },
  "mleczarnia-automatyzacja-zamowien": {
    headline: "An order card nobody has to copy out",
    lead: "A local dairy takes orders by phone and writes them on paper. Two of us are building a system that replaces this with one digital flow.",
    brief: [
      "One order goes through six stages, and the same data is copied out several times on the way.",
      "The screen shows the same card people know from paper. The flow changes, their habits don't.",
      "In the target setup an order is entered once: production sees it right away and the documents reach the accounting program.",
    ],
    scene: {
      kind: "compare", caption: "The system is in development, before tests at the dairy.",
      beforeTitle: "Today", before: ["Phone call", "Paper card", "Scan", "Printout", "Weights by phone", "Manual entry"],
      afterTitle: "Target", after: ["The office enters the order", "Production sees it right away", "A file goes to the accounting program"],
    },
  },
  "call-center-analiza-rozmow": {
    headline: "Over 5,000 calls turned into text and insights",
    lead: "A tool for a renewable-energy company's call center. It turns calls into text, and AI picks out the most important information.",
    brief: [
      "With thousands of calls, it is hard to check by hand what customers talked about.",
      "Each call becomes text, and a language model analyzes what was said.",
      "Over 5,000 calls went through the tool in 3 months, with the results stored in one database.",
    ],
    scene: {
      kind: "transcript", caption: "A made-up call, shown as an example.",
      lines: [
        { who: "Agent", text: "Are you considering an installation this year?" },
        { who: "Customer", text: "Yes, but I want to know the cost first. Please call after the fifteenth." },
      ],
      resultTitle: "Call insights", result: ["Customer is interested", "Asks about the cost", "Call back after the 15th"],
    },
  },
  "agenci-ai": {
    headline: "One agent writes and another one checks",
    lead: "AI agents read, organize and watch over repetitive things for me. Each has one job and only the permissions it needs.",
    brief: [
      "AI writes fast, but it can be wrong and not notice.",
      "I split the work into roles. The agent that writes doesn't review its own text: a separate agent does.",
      "Mismatches surface before publishing, and only what doesn't match goes back for a fix.",
    ],
    scene: {
      kind: "review", caption: "A simplified example.",
      steps: [
        { who: "The agent that writes", text: "“The report is sent every hour.”" },
        { who: "The agent that checks", text: "Doesn't match. The code says once a day.", alert: true },
        { who: "After the fix", text: "“The report is sent once a day.”" },
      ],
    },
  },
  "generator-grafik-produktowych": {
    headline: "400 images made from product data",
    lead: "A tool for an online store in a narrow, specialized niche. It creates store and ad images from product information.",
    brief: [
      "The store needed a large number of images in one consistent style.",
      "The program takes the product data and uses it to request an image from an AI model.",
      "It produced 400 images for the store and ads. The project is complete.",
    ],
    scene: {
      kind: "tiles", caption: "Sample data. I don't show the images because they belong to the client.",
      inputTitle: "Product data", fields: [["Name", "Product A"], ["Color", "Black"], ["Format", "Store and ad"]],
      tilesLabel: "Each square is one of the 400 images",
    },
  },
};

export const getCaseIntro = (lang: Lang, slug: string): CaseIntro | undefined => ({ pl, en })[lang][slug];
