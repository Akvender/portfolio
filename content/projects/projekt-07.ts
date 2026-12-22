import type { Project } from "./types";

/** Agent obsługi klienta dla fikcyjnej wypożyczalni rowerów. Liczby z README, eval/results.md i SOLUTION.md w publicznym repo. */
export const projekt07: Project = {
  slug: "agent-obslugi-klienta",
  number: "04",
  title: "Agent AI, który odpowiada tylko na podstawie danych",
  description: "Asystent dla wypożyczalni rowerów: szuka w regulaminie, sprawdza rezerwacje i liczy zwroty. Czego nie wie, przekazuje obsłudze. Kod i wyniki testów są publiczne.",
  year: "2026",
  tags: ["Agent AI", "Obsługa klienta"],
  skills: ["agents", "llm", "python", "api"],
  featured: true,
  meta: {
    client: "Zadanie rekrutacyjne, fikcyjna firma",
    role: "Decyzje projektowe i kontrola wyników; kod i testy pisane z agentami AI",
    period: "Październik i listopad 2026",
    status: "Projekt demonstracyjny, kod publiczny",
    stack: "Python · API modeli językowych · pytest · GitHub Actions",
  },
  metrics: [],
  architecture: {
    columns: [
      { title: "Wejście", items: ["Pytanie klienta"] },
      { title: "Agent", items: ["Model językowy", "Limit 6 kroków"] },
      { title: "Narzędzia", items: ["Wyszukiwanie w regulaminie", "Podgląd rezerwacji", "Kalkulator zwrotów"] },
      { title: "Wynik", items: ["Odpowiedź z danych", "Kontakt do obsługi"] },
    ],
    infra: "Python, wiersz poleceń",
  },
  sections: [
    {
      type: "solution",
      title: "Co agent może, a czego nie.",
      modulesTitle: "Zasady",
      intro: "Agent tylko informuje. Nie tworzy, nie zmienia i nie anuluje rezerwacji.",
      modules: [
        { title: "Fakty z narzędzi", text: "Ceny i zasady bierze z regulaminu, a daty z rezerwacji. Nie opiera się na wiedzy modelu." },
        { title: "Pieniądze liczy kod", text: "Zwrot wylicza funkcja z testami, więc ta sama rezerwacja zawsze daje tę samą kwotę." },
        { title: "Zablokowane pola", text: "Model nie może podmienić daty ani danych rezerwacji, na których działa kalkulator." },
        { title: "Droga do człowieka", text: "Gdy brakuje danych albo klient chce coś zmienić, agent podaje kontakt do obsługi." },
      ],
    },
    {
      type: "impact",
      title: "Błędy AI, które wyłapał przegląd.",
      text: "Kod pisali agenci AI, a ja prowadziłem dziennik ich pomyłek. Jeden komunikat obiecywał klientowi zasady, których nie było w regulaminie. W innym miejscu model mógł nadpisać datę i zmienić kwotę zwrotu. Oba błędy znalazły się w przeglądzie i dostały poprawki.",
    },
    {
      type: "results",
      title: "Jak to sprawdziłem.",
      intro: "Pytania powstawały razem z projektem, więc wynik pokazuje jakość na znanych przypadkach, a nie na dowolnym pytaniu.",
      metrics: [
        { value: 217, label: "testów automatycznych" },
        { value: 59, suffix: "/60", label: "poprawnych odpowiedzi w ewaluacji" },
      ],
      proofs: [
        "20 pytań, każde zadane modelowi trzy razy.",
        "Jedyna niezaliczona odpowiedź była poprawna. Zawiódł skrypt sprawdzający, który potem poprawiłem.",
        "Testy uruchamiają się przy każdej zmianie w kodzie.",
        "Kod, wyniki i opis ograniczeń: github.com/Akvender/citywheels-help-desk-agent",
      ],
    },
  ],
  // Wersja angielska
  en: {
    title: "An AI agent that answers only from the data",
    description: "An assistant for a bike rental shop: it searches the policies, looks up bookings and calculates refunds. What it doesn't know goes to staff. The code and test results are public.",
    tags: ["AI agent", "Customer service"],
    meta: {
      client: "Recruitment task, fictional company",
      role: "Design decisions and quality control; code and tests written with AI agents",
      period: "October and November 2026",
      status: "Demo project, public code",
      stack: "Python · Language-model APIs · pytest · GitHub Actions",
    },
    architecture: {
      columns: [
        { title: "Input", items: ["Customer question"] },
        { title: "Agent", items: ["Language model", "6-step limit"] },
        { title: "Tools", items: ["Policy search", "Booking lookup", "Refund calculator"] },
        { title: "Output", items: ["Answer from the data", "Staff contact"] },
      ],
      infra: "Python, command line",
    },
    sections: [
      {
        type: "solution",
        title: "What the agent can and can't do.",
        modulesTitle: "Rules",
        intro: "The agent only provides information. It can't create, change or cancel bookings.",
        modules: [
          { title: "Facts from tools", text: "Prices and rules come from the policies, dates come from the bookings. It doesn't rely on what the model knows." },
          { title: "Code does the money", text: "A tested function calculates the refund, so the same booking always gives the same amount." },
          { title: "Locked fields", text: "The model can't swap the date or the booking data the calculator works on." },
          { title: "A way to a person", text: "When data is missing or the customer wants a change, the agent gives the staff contact." },
        ],
      },
      {
        type: "impact",
        title: "AI mistakes caught in review.",
        text: "AI agents wrote the code and I kept a log of their mistakes. One message promised customers rules that weren't in the policies. Elsewhere the model could override the date and change the refund amount. Both were found in review and fixed.",
      },
      {
        type: "results",
        title: "How I checked it.",
        intro: "The questions were written alongside the project, so the score shows quality on known cases, not on any possible question.",
        metrics: [
          { value: 217, label: "automated tests" },
          { value: 59, suffix: "/60", label: "correct answers in the evaluation" },
        ],
        proofs: [
          "20 questions, each put to the model three times.",
          "The only failed answer was correct. The checking script was at fault, and I fixed it afterwards.",
          "The tests run on every code change.",
          "Code, results and known limits: github.com/Akvender/citywheels-help-desk-agent",
        ],
      },
    ],
  },
};
