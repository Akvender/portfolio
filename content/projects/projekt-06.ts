import type { Project } from "./types";

/**
 * Agenci AI. Szczegółowo pokazany jeden przypadek: dokumentacja zmian w kodzie w czterech rolach.
 * Agenci to konfiguracja Claude Code (pliki definicji), nie własne środowisko uruchomieniowe.
 * Agent devops nie jest publikowany, bo czeka na konto bez sudo.
 */
export const projekt06: Project = {
  slug: "agenci-ai",
  number: "06",
  title: "Agenci AI w mojej pracy",
  description: "Zestaw agentów, którzy piszą i sprawdzają dokumentację, pilnują serwerów, robią research i układają plan tygodnia z nagrań głosowych.",
  lead: "Agentów AI buduję tam, gdzie powtarzalna praca polega na czytaniu, sprawdzaniu i porządkowaniu informacji. Każdy agent ma jedno zadanie i tylko takie uprawnienia, jakich do niego potrzebuje. W dokumentacji zmian agent, który pisze, nie ocenia własnej pracy: robi to osobny agent.",
  year: "",
  tags: ["Agenci AI", "Narzędzia wewnętrzne"],
  skills: ["agents", "llm", "speech", "python", "api", "linux", "monitoring", "workspace", "security"],
  flow: ["Zadanie lub zmiana w kodzie", "Agent z wąskimi uprawnieniami", "Raport, dokumentacja lub plan"],
  flowIcons: ["tasks", "brain", "note"],
  featured: false,
  meta: { client: "", role: "", period: "", status: "Używane w mojej pracy", stack: "Claude Code · API modeli językowych · Linux" },
  metrics: [],
  architecture: {
    columns: [
      { title: "Wejście", items: ["Zmiana w kodzie (pull request)"] },
      { title: "Agenci", items: ["Czytelnik", "Pisarz", "Weryfikator i skrypt sprawdzający", "Poprawki"] },
      { title: "Wynik", items: ["Dokumentacja sprawdzona z kodem"] },
    ],
    infra: "Claude Code: pliki definicji agentów, bez własnego środowiska uruchomieniowego",
  },
  sections: [
    {
      type: "solution",
      title: "Przykład z bliska: dokumentacja zmian w kodzie.",
      modulesTitle: "Role agentów",
      intro: "Zadanie: do zmiany w kodzie przygotować dokumentację, której twierdzenia zgadzają się z kodem. Pracę dzielę na cztery role, a każda dostaje tylko to, czego potrzebuje do swojego kroku. Agentów konfiguruję w Claude Code; nie piszę dla nich własnego środowiska uruchomieniowego.",
      modules: [
        { title: "Czytelnik", text: "Ustala, co w zmianie trzeba opisać." },
        { title: "Pisarz", text: "Pisze dokumentację na tej podstawie." },
        { title: "Weryfikator", text: "Uruchamia deterministyczny skrypt sprawdzający i porównuje każde twierdzenie z kodem." },
        { title: "Poprawki", text: "Poprawia tylko rozbieżności zgłoszone przez weryfikatora." },
      ],
    },
    {
      type: "impact",
      title: "Weryfikacja to kontrola, nie gwarancja.",
      text: "Autor tekstu nie ocenia własnej pracy. Rozbieżności między dokumentacją a kodem ma wychwycić osobny weryfikator razem ze skryptem. To dodatkowy mechanizm kontroli. Nie gwarantuje, że dokumentacja jest bezbłędna.",
    },
    {
      type: "solution",
      title: "Przykład z produkcji: administracja IT agencji z agentami.",
      modulesTitle: "Zasady pracy",
      intro: "Przy przejściu agencji marketingowej na Google Workspace pracowałem z agentami na żywym systemie firmy. Agenci przygotowywali i wykonywali zmiany, ale każdą zatwierdzałem ja.",
      modules: [
        { title: "Osobny agent na obszar", text: "Poczta i Workspace, menedżer haseł i chmura mają osobne sesje z własnym kontekstem i dokumentacją." },
        { title: "Research od dwóch dostawców", text: "Przed większą decyzją dwa modele różnych dostawców AI robią research niezależnie, każdy do swojego pliku. Potem porównuję wyniki: co się zgadza, gdzie się różnią i co jest faktem, a co założeniem." },
        { title: "Agent klika, człowiek zatwierdza", text: "Agent prowadzi zmianę w konsoli administratora przez przeglądarkę. Hasła wpisuję sam, a każdą zmianę zatwierdzam przed zapisaniem." },
        { title: "Dziennik zmian", text: "Każda zmiana trafia do dziennika: co zmieniono, jak to sprawdzono i jak to cofnąć. Zmiany na żywym systemie firmy są dzięki temu bezpieczne, a każdą da się cofnąć." },
      ],
    },
    {
      type: "results",
      title: "Pozostali agenci.",
      metrics: [],
      proofs: [
        "Strażnik serwerów sprawdza zasoby, usługi, kopie zapasowe i aktualizacje, a wynik podaje w tabeli. Ma dostęp tylko do odczytu.",
        "Agent research przegląda źródła w internecie i zapisuje raport ze źródłami, oceną ich wiarygodności i rekomendacją.",
        "Agent zakupowy porównuje oferty z wielu sklepów i liczy koszt całkowity. Nigdy nie kupuje i nie podaje danych płatniczych.",
        "Agent analizuje moje nagrania głosowe i układa z nich plan tygodnia.",
        "Poranny brief ma w kilku linijkach podsumowywać stan serwerów, zmiany w repozytoriach z ostatniej doby i nowe raporty. Czeka na wybór kanału powiadomień.",
        "Treści ze stron i logów agenci traktują jako dane, a nie polecenia. Ograniczone uprawnienia i oddzielenie treści od instrukcji zmniejszają ryzyko prompt injection.",
      ],
    },
  ],
  // Wersja angielska
  en: {
    title: "AI agents in my work",
    description: "A set of agents that write and verify documentation, watch over servers, do research and turn voice recordings into a weekly plan.",
    lead: "I build AI agents where repetitive work means reading, checking and organizing information. Each agent has one job and only the permissions it needs for it. In the documentation workflow, the agent that writes never reviews its own output: a separate agent does that.",
    tags: ["AI agents", "Internal tools"],
    flow: ["Task or code change", "Agent with narrow permissions", "Report, documentation or plan"],
    meta: { status: "Used in my work", stack: "Claude Code · Language-model APIs · Linux" },
    architecture: {
      columns: [
        { title: "Input", items: ["Code change (pull request)"] },
        { title: "Agents", items: ["Reader", "Writer", "Verifier and check script", "Fixer"] },
        { title: "Output", items: ["Documentation checked against the code"] },
      ],
      infra: "Claude Code: agent definition files, no custom runtime",
    },
    sections: [
      {
        type: "solution",
        title: "A closer look: documenting code changes.",
        modulesTitle: "Agent roles",
        intro: "The task: for a code change, produce documentation whose claims match the code. I split the work into four roles, and each one gets only what it needs for its step. I configure the agents in Claude Code; I don't write a custom runtime for them.",
        modules: [
          { title: "Reader", text: "Works out what in the change needs describing." },
          { title: "Writer", text: "Writes the documentation based on that." },
          { title: "Verifier", text: "Runs a deterministic check script and compares every claim with the code." },
          { title: "Fixer", text: "Fixes only the mismatches the verifier reported." },
        ],
      },
      {
        type: "impact",
        title: "Verification is a check, not a guarantee.",
        text: "The author of the text never reviews its own work. A separate verifier, together with a script, is there to catch mismatches between the documentation and the code. It is an extra control mechanism. It does not guarantee the documentation is error-free.",
      },
      {
        type: "solution",
        title: "A production example: an agency's IT administration with agents.",
        modulesTitle: "Working rules",
        intro: "When a marketing agency moved to Google Workspace, I worked with agents on the company's live system. The agents prepared and carried out changes, but I approved every one of them.",
        modules: [
          { title: "One agent per area", text: "Email and Workspace, the password manager and the cloud each have a separate session with their own context and documentation." },
          { title: "Research from two vendors", text: "Before a bigger decision, models from two different AI vendors research it independently, each into its own file. Then I compare the results: what matches, where they differ, and what is fact versus assumption." },
          { title: "The agent clicks, a human approves", text: "The agent carries out the change in the admin console through the browser. I type passwords myself and approve every change before it is saved." },
          { title: "Change log", text: "Every change goes into a log: what changed, how it was verified and how to roll it back. That makes changes on the company's live system safe, and every one of them can be rolled back." },
        ],
      },
      {
        type: "results",
        title: "The other agents.",
        metrics: [],
        proofs: [
          "A server watchdog checks resources, services, backups and updates and reports them in a table. It only has read access.",
          "A research agent goes through online sources and writes a report with sources, a reliability rating and a recommendation.",
          "A purchasing agent compares offers from many shops and calculates the total cost. It never buys anything or enters payment details.",
          "An agent that analyzes voice recordings and turns them into a weekly plan.",
          "A morning brief is meant to sum up server status, repository changes from the last 24 hours and new reports in a few lines. It is waiting for a notification channel to be chosen.",
          "Agents treat content from websites and logs as data, not instructions. Limited permissions and keeping content separate from instructions reduce the risk of prompt injection.",
        ],
      },
    ],
  },
};
