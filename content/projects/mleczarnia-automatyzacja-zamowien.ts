import type { Project } from "./types";

/**
 * Cyfrowa karta zamówień dla mleczarni. Projekt we dwóch, system w budowie, przed testami u klienta.
 * Liczby i fakty z dokumentacji projektu.
 * Nazwy sklepów i ilości w tabeli są przykładowe.
 */
export const mleczarnia: Project = {
  slug: "mleczarnia-automatyzacja-zamowien",
  number: "03",
  title: "Cyfrowa karta zamówień dla mleczarni",
  description: "We dwóch budujemy cyfrowy obieg zamówień: od karty w biurze po dokumenty w programie księgowym, bez przepisywania.",
  year: "2026",
  tags: ["Produkcja spożywcza", "Integracja ERP", "Aplikacja webowa"],
  skills: ["erp", "node", "typescript", "postgres", "docker", "linux"],
  featured: true,
  meta: {
    client: "Mleczarnia, woj. łódzkie",
    role: "Analiza procesu i projekt systemu (we dwóch)",
    period: "2025–2026",
    status: "W budowie, przed testami u klienta",
    stack: "Node.js · TypeScript · Comarch Optima",
  },
  metrics: [
    { value: 41, label: "dokumentów WZ przeanalizowanych" },
    { value: 227, label: "sklepów w danych" },
    { value: 14, label: "tras dostaw" },
  ],
  architecture: {
    columns: [
      { title: "Wejście", items: ["Zamówienia telefoniczne", "Karta trasy"] },
      { title: "Aplikacja", items: ["Aplikacja webowa (Node.js, TypeScript)", "Moduły: biuro, produkcja, dystrybucja"] },
      { title: "Wynik", items: ["Plik importu WZ do Comarch Optima"] },
    ],
    infra: "serwer, Docker, Linux",
  },
  sections: [
    {
      type: "problem",
      title: "Jedno zamówienie, przepisywane kilka razy.",
      intro: "Zamówienie przechodzi przez sześć etapów, zanim trafi do Comarch Optima. Te same dane są po drodze ręcznie przepisywane kilka razy.",
      steps: [
        { title: "Telefon", text: "Sklep dyktuje zamówienie do biura." },
        { title: "Kartka", text: "Biuro zapisuje je na papierowej karcie trasy." },
        { title: "Skan", text: "Karta jest skanowana." },
        { title: "Wydruk na produkcji", text: "Produkcja dostaje wydruk." },
        { title: "Telefon z wagami do biura", text: "Produkcja podaje biuru wagi produktów przez telefon." },
        { title: "Ręczny wpis do Comarch Optima", text: "Biuro ręcznie wystawia dokumenty WZ." },
      ],
    },
    {
      type: "solution",
      title: "Jeden cyfrowy obieg. Na ekranie ta sama karta, którą pracownicy znają z papieru.",
      intro: "Docelowo biuro wpisuje zamówienie na tablecie, produkcja widzi je od razu, a dokumenty WZ trafiają do Comarch Optima w pliku importu, bez przepisywania. Wiersze to sklepy jednej trasy, kolumny to produkty. Dane w tabeli są przykładowe.",
      table: {
        columns: ["Sklep / Produkt", "Mleko 2%", "Śmietana 18%", "Twaróg", "Jogurt nat."],
        rows: [
          ["Sklep Kowalski", "12", "6", "4", "8"],
          ["Delikatesy Zosia", "8", "4", "—", "6"],
          ["Sklep ABC", "20", "10", "8", "12"],
          ["Piekarnia Must", "6", "3", "2", "4"],
        ],
      },
      modulesTitle: "Moduły systemu (docelowo)",
      modules: [
        { title: "Biuro", text: "Wpisuje zamówienia, widzi status realizacji. Pierwsza wersja działa testowo." },
        { title: "Laboratorium", text: "Bilans masy. Wstrzymany do walidacji z laborantką." },
        { title: "Produkcja i magazyn", text: "Widzi zamówienia od razu, bez telefonów z wagą." },
        { title: "Zamówienia od dystrybutorów", text: "Osobny kanał wejścia danych do tego samego rdzenia." },
        { title: "Administrator", text: "Nadzoruje reguły, produkty, trasy i uprawnienia." },
      ],
    },
    {
      type: "results",
      title: "Co już sprawdziliśmy na realnym procesie.",
      intro: "Drugi programista w projekcie na co dzień uczestniczy w zbieraniu i przetwarzaniu zamówień, więc słabe punkty obiegu wskazaliśmy z obserwacji i udziału w nim. Liczby opisują dane, na których pracujemy, a nie efekty wdrożenia.",
      metrics: [
        { value: 41, label: "realnych dokumentów WZ" },
        { value: 22, suffix: "%", label: "dokumentów WZ z różnym płatnikiem i odbiorcą (w przybliżeniu)" },
        { value: 14, label: "tras dostaw" },
        { value: 227, label: "sklepów" },
        { value: 34, label: "produkty, w tym 4 na wagę" },
      ],
      proofs: [
        "Import plikowy WZ do Comarch Optima przetestowany na prawdziwych plikach, aż zadziałał bez błędów. To import pliku, nie bezpośrednia integracja przez API.",
        "Ustaliliśmy, że ceny tego samego produktu różnią się między klientami, i system musi to uwzględniać.",
        "Działają karta zamówień, portal dla sklepów i eksport dokumentów WZ, a zmiany w kodzie przechodzą automatyczne testy.",
        "Zarząd chce zmiany, a pracownicy przyjęli pomysł z zaciekawieniem i chcą testować.",
      ],
    },
    {
      type: "impact",
      title: "Co jest jeszcze w budowie.",
      text: "Przed nami prawdziwe logowanie, docelowy model danych i testy w mleczarni. Moduł laboratorium świadomie wstrzymaliśmy, dopóki laborantka nie potwierdzi założeń bilansu masy. Prototyp nie korzysta jeszcze z AI.",
    },
    {
      type: "approach",
      title: "Co znaczy kreska na karcie.",
      quote: "Kreska w polu karty zamówień znaczy „ten sklep świadomie nie zamawia”.",
      quoteAuthor: "Dla pracowników kreska i puste pole znaczą co innego, więc system nie może tej różnicy zgubić.",
    },
    {
      type: "roadmap",
      title: "Plany na kolejne etapy",
      items: [
        { title: "Etap 1 w mleczarni", text: "Karta zamówień, wysyłka na produkcję, plik importu WZ do Comarch Optima, zestawienia sprzedaży." },
        { title: "Planowanie produkcji", text: "Moduł laboratorium i bilansu masy, po potwierdzeniu założeń przez laborantkę." },
        { title: "Krótkie szkolenia z AI", text: "Dla pracowników, na przykładach z ich własnej pracy. Tak, żeby pracownik nadzorował system, który przejmuje od niego powtarzalną część pracy." },
      ],
    },
  ],
  // Wersja angielska
  en: {
    title: "Digital order card for a dairy",
    description: "Two of us are building a digital order flow: from the card in the office to documents in the accounting program, with no retyping.",
    tags: ["Food production", "ERP integration", "Web app"],
    meta: {
      client: "Dairy, Łódź region",
      role: "Process analysis and system design (team of two)",
      status: "In development, before client testing",
    },
    architecture: {
      columns: [
        { title: "Input", items: ["Phone orders", "Route card"] },
        { title: "Application", items: ["Web app (Node.js, TypeScript)", "Modules: office, production, distribution"] },
        { title: "Output", items: ["WZ import file for Comarch Optima"] },
      ],
      infra: "server, Docker, Linux",
    },
    sections: [
      {
        type: "problem",
        title: "One order, copied out several times.",
        intro: "An order goes through six stages before it reaches Comarch Optima. The same data is copied by hand several times along the way.",
        steps: [
          { title: "Phone call", text: "The shop dictates its order to the office." },
          { title: "Paper card", text: "The office writes it on a paper route card." },
          { title: "Scan", text: "The card is scanned." },
          { title: "Printout for production", text: "Production receives a printout." },
          { title: "Weights phoned back to the office", text: "Production gives the office the product weights by phone." },
          { title: "Manual entry in Comarch Optima", text: "The office creates the WZ delivery notes by hand." },
        ],
      },
      {
        type: "solution",
        title: "One digital flow. The screen shows the same card people know from paper.",
        intro: "In the target setup the office enters an order on a tablet, production sees it right away, and WZ delivery notes reach Comarch Optima in an import file with no retyping. Rows are the shops on one route, columns are products. The table uses sample data.",
        table: {
          columns: ["Shop / Product", "Milk 2%", "Cream 18%", "Curd cheese", "Plain yogurt"],
          rows: [
            ["Sklep Kowalski", "12", "6", "4", "8"],
            ["Delikatesy Zosia", "8", "4", "—", "6"],
            ["Sklep ABC", "20", "10", "8", "12"],
            ["Piekarnia Must", "6", "3", "2", "4"],
          ],
        },
        modulesTitle: "System modules (target)",
        modules: [
          { title: "Office", text: "Enters orders and sees their status. A first version runs in testing." },
          { title: "Laboratory", text: "Mass balance. On hold until it is validated with the lab technician." },
          { title: "Production and warehouse", text: "Sees orders right away, with no phone calls about weights." },
          { title: "Distributor orders", text: "A separate input channel feeding the same core." },
          { title: "Administrator", text: "Manages rules, products, routes and permissions." },
        ],
      },
      {
        type: "results",
        title: "What we have already checked on the real process.",
        intro: "The other developer on the project takes part in collecting and processing orders every day, so we found the weak points by observing and doing the work. The numbers describe the data we work with, not the results of a rollout.",
        metrics: [
          { value: 41, label: "real WZ delivery notes" },
          { value: 22, suffix: "%", label: "delivery notes with a different payer and recipient (approx.)" },
          { value: 14, label: "delivery routes" },
          { value: 227, label: "shops" },
          { value: 34, label: "products, 4 of them sold by weight" },
        ],
        proofs: [
          "The WZ file import into Comarch Optima was tested on real files until it worked without errors. It is a file import, not a direct API integration.",
          "We found that prices for the same product differ between customers, and the system has to handle that.",
          "The order card, the shop portal and the WZ export work, and code changes go through automated tests.",
          "Management wants the change, and the staff took to the idea with curiosity and want to test it.",
        ],
      },
      {
        type: "impact",
        title: "What is still in development.",
        text: "Still ahead: proper login, the final data model and tests at the dairy. We put the laboratory module on hold on purpose until the lab technician confirms the mass balance assumptions. The prototype does not use AI yet.",
      },
      {
        type: "approach",
        title: "What a dash on the card means.",
        quote: "A dash on the order card means “this shop is deliberately not ordering”.",
        quoteAuthor: "To the staff, a dash and an empty field mean different things, so the system must not lose that difference.",
      },
      {
        type: "roadmap",
        title: "Plans for the next stages",
        items: [
          { title: "Stage 1 at the dairy", text: "Order card, sending to production, WZ import file for Comarch Optima, sales summaries." },
          { title: "Production planning", text: "The laboratory and mass balance module, once the lab technician confirms the assumptions." },
          { title: "Short AI training", text: "For staff, using examples from their own work, so that people supervise the system that takes over the repetitive part." },
        ],
      },
    ],
  },
};
