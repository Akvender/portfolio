import type { Project } from "./types";

/**
 * Agencja marketingowa (ok. 8 osób) przechodzi na Google Workspace: migracja poczty, struktura, menedżer haseł,
 * Chrome Enterprise, GAM i kontrola według wzorca CISA SCuBA. Opis anonimowy. Google Cloud tylko jako „w toku”:
 * żadna produkcja klienta nie działa jeszcze na GCP, Terraform jest w planie nauki, nie w użyciu.
 */
export const workspaceAgencja: Project = {
  slug: "google-workspace-agencja",
  number: "02",
  title: "Agencja marketingowa przechodzi na Google Workspace",
  description: "Poczta z dotychczasowego hostingu przeniesiona z historią, uporządkowane konta, grupy i wspólne skrzynki, menedżer haseł i ustawienia sprawdzane według wzorca bezpieczeństwa CISA SCuBA.",
  lead: "Agencja marketingowa (ok. 8 osób) miała pocztę na dotychczasowym hostingu, pliki na prywatnych dyskach, hasła w arkuszach i nie miała osoby odpowiedzialnej za administrację kont. Przejąłem administrację: przeniosłem pocztę z historią do Google Workspace, ułożyłem konta i uprawnienia od nowa, wdrożyłem menedżer haseł i zarządzaną przeglądarkę, a ustawienia sprawdzam regularnie według wzorca bezpieczeństwa CISA SCuBA.",
  year: "2026",
  tags: ["Administracja IT", "Bezpieczeństwo"],
  skills: ["workspace", "gam", "dns-mail", "bitwarden", "chrome-enterprise", "security", "gcp", "email", "agents"],
  flow: ["Audyt stanu", "Migracja poczty i DNS", "Konta, grupy, hasła", "Standard CISA i kontrola"],
  flowIcons: ["tasks", "mail", "users", "check"],
  featured: true,
  meta: {
    client: "Agencja marketingowa (ok. 8 osób)",
    role: "Administracja IT: audyt, migracja, konfiguracja i bezpieczeństwo, z agentami AI pod moim nadzorem",
    period: "od listopada 2026",
    status: "Wdrożony, rozwijany",
    stack: "Google Workspace · GAM · Bitwarden · Chrome Enterprise · ScubaGoggles",
  },
  metrics: [
    { value: 2, label: "domeny przeniesione na Workspace" },
    { value: 10, label: "kont w nowej strukturze" },
    { value: 17, label: "grup i wspólnych skrzynek" },
  ],
  architecture: {
    columns: [
      { title: "Przed", items: ["Poczta na dotychczasowym hostingu", "Pliki na prywatnych dyskach", "Hasła w arkuszach"] },
      { title: "Migracja", items: ["Import poczty przez IMAP", "SPF, DKIM, DMARC", "Przełączenie MX"] },
      { title: "Po", items: ["Jednostki organizacyjne i grupy", "Dyski współdzielone", "Bitwarden", "Chrome Enterprise"] },
      { title: "Kontrola", items: ["GAM: audyt i zrzut ustawień", "Wzorzec CISA SCuBA (ScubaGoggles)", "Alerty bezpieczeństwa"] },
    ],
    infra: "Google Workspace Business Standard, GAM z komputera admina, w toku: fundament organizacji w Google Cloud",
  },
  sections: [
    {
      type: "problem",
      title: "Punkt wyjścia: narzędzia w kilku miejscach, bez jednego administratora.",
      intro: "Administracja kont nie miała stałego opiekuna. Zacząłem od audytu tylko do odczytu, a potem za zgodą właściciela ułożyłem wszystko od nowa.",
      steps: [
        { title: "Poczta na hostingu", text: "Skrzynki dwóch domen stały na dotychczasowym hostingu, osobno od reszty narzędzi." },
        { title: "Prywatne dyski", text: "Część plików firmowych była na prywatnych kontach, poza zasobami firmy." },
        { title: "Hasła w arkuszach", text: "Dostępy do narzędzi i kont klientów były zapisane w arkuszach." },
        { title: "Bez administratora", text: "Uprawnienia, konta osób odchodzących i ustawienia bezpieczeństwa nie miały jednego opiekuna." },
      ],
    },
    {
      type: "solution",
      title: "Migracja bez przerwy w pracy, potem porządek i zabezpieczenia.",
      intro: "Pocztę zaimportowałem z historią przez IMAP, ustawiłem rekordy DNS i przełączyłem MX przed poniedziałkiem, w którym zespół zaczynał pracę na nowej poczcie. Potem ułożyłem strukturę kont i zabezpieczenia.",
      modulesTitle: "Co wdrożyłem",
      modules: [
        { title: "Poczta i DNS", text: "Import historii przez IMAP, scalenie kont i aliasów, uporządkowany rekord SPF, DKIM, raporty DMARC i przełączenie MX." },
        { title: "Struktura", text: "5 jednostek organizacyjnych (zespół, admini, konta techniczne, zawieszeni, goście), grupy, wspólne skrzynki i dyski współdzielone z rolą menedżera treści." },
        { title: "Konta po odejściu", text: "Offboarding z przeniesieniem plików na konto firmowe i konta awaryjne administratora." },
        { title: "Menedżer haseł", text: "Bitwarden: organizacja, kolekcje ułożone jak dyski współdzielone, zasady i integracja z Workspace." },
        { title: "Chrome Enterprise", text: "Zarządzany profil służbowy: wymuszone rozszerzenie Bitwarden, wyłączony menedżer haseł Chrome, zakładki według ról i raporty zdarzeń bezpieczeństwa." },
        { title: "GAM", text: "Audyt całej domeny tylko do odczytu, przenoszenie filtrów i etykiet między kontami oraz cotygodniowy automatyczny zrzut ustawień." },
      ],
    },
    {
      type: "approach",
      title: "Bezpieczeństwo według wzorca CISA SCuBA.",
      quote: "Wzorzec CISA jest pisany dla administracji USA. Zalecenia dopasowuję do firmy z UE: część wdrażam, część świadomie odrzucam z uzasadnieniem.",
      cards: [
        { title: "Sprawdzalny standard", text: "Konfigurację środowiska sprawdzamy według wzorca bezpieczeństwa CISA SCuBA, narzędziem ScubaGoggles, tylko do odczytu. Każde wymaganie ma jasną ocenę, więc wiadomo, co jest spełnione, a co zostało do zrobienia." },
        { title: "Zalecenia dopasowane do firmy", text: "Wdrożone między innymi: alerty bezpieczeństwa, egzekwowanie zasad hasła przy logowaniu, ochrona przed podszywaniem, wyłączony Takeout, kalendarze widoczne na zewnątrz tylko jako wolny/zajęty, ustawienia Meet i Chat." },
        { title: "Świadome wyjątki", text: "Dane zostają w Europie zamiast w USA. Udostępnianie plików klientom zostaje z ostrzeżeniem, a klienci z prywatnym kontem Google mogą dołączać do spotkań." },
        { title: "Kontrola co tydzień", text: "Zmiany ustawień porównujemy co tydzień z zapisanym stanem w zrzucie GAM. Klient ma stały, sprawdzalny poziom bezpieczeństwa, a nie jednorazowy wynik." },
      ],
    },
    {
      type: "results",
      title: "Co firma ma dziś.",
      intro: "Zespół pracuje w jednym, uporządkowanym środowisku, a jego ustawienia są regularnie sprawdzane.",
      metrics: [],
      proofs: [
        "Poczta dwóch domen i pliki firmy są w jednym miejscu: w Workspace, na dyskach współdzielonych, z historią poczty przeniesioną z dotychczasowego hostingu.",
        "Wspólne skrzynki dla kontaktu, spraw technicznych i marketingu, z aliasami powiadomień zebranymi w jednej grupie.",
        "Menedżer haseł Bitwarden jest w przeglądarce każdej osoby z zespołu: zasady Chrome instalują go i przypinają automatycznie. Import haseł z arkuszy jest następnym krokiem.",
        "Pliki osób odchodzących zostają w firmie: offboarding przenosi je na konto firmowe.",
        "Regularna kontrola ustawień: cotygodniowy zrzut GAM, alerty bezpieczeństwa na wspólną skrzynkę administratorów i weryfikacja dwuetapowa wymuszana od 23 grudnia.",
        "W toku: fundament organizacji w Google Cloud (role i polityka ograniczająca lokalizację danych do UE) pod przyszłe zadania administracyjne.",
      ],
    },
  ],
  // Wersja angielska
  en: {
    title: "A marketing agency moves to Google Workspace",
    description: "Email moved from the old hosting with its history, accounts, groups and shared inboxes put in order, a password manager and settings checked against the CISA SCuBA security baseline.",
    lead: "A marketing agency (about 8 people) had its email on the old hosting, files on private drives, passwords in spreadsheets and no one in charge of account administration. I took over administration: moved email with its history to Google Workspace, rebuilt accounts and permissions from scratch, rolled out a password manager and a managed browser, and check the settings regularly against the CISA SCuBA security baseline.",
    tags: ["IT administration", "Security"],
    flow: ["Current-state audit", "Email migration and DNS", "Accounts, groups, passwords", "CISA standard and checks"],
    meta: {
      client: "Marketing agency (about 8 people)",
      role: "IT administration: audit, migration, configuration and security, with AI agents under my supervision",
      period: "since November 2026",
      status: "Live, being extended",
      stack: "Google Workspace · GAM · Bitwarden · Chrome Enterprise · ScubaGoggles",
    },
    architecture: {
      columns: [
        { title: "Before", items: ["Email on the old hosting", "Files on private drives", "Passwords in spreadsheets"] },
        { title: "Migration", items: ["Email import over IMAP", "SPF, DKIM, DMARC", "MX switch"] },
        { title: "After", items: ["Organizational units and groups", "Shared drives", "Bitwarden", "Chrome Enterprise"] },
        { title: "Oversight", items: ["GAM: audit and settings snapshot", "CISA SCuBA baseline (ScubaGoggles)", "Security alerts"] },
      ],
      infra: "Google Workspace Business Standard, GAM on the admin machine, in progress: Google Cloud organization foundation",
    },
    sections: [
      {
        type: "problem",
        title: "Starting point: tools in several places, no single administrator.",
        intro: "Account administration had no permanent owner. I started with a read-only audit, then, with the owner's approval, set everything up from scratch.",
        steps: [
          { title: "Email on hosting", text: "Mailboxes for two domains sat on the old hosting, separate from the other tools." },
          { title: "Private drives", text: "Some company files sat on private accounts, outside the company's own storage." },
          { title: "Passwords in spreadsheets", text: "Logins for tools and client accounts were kept in spreadsheets." },
          { title: "No administrator", text: "Permissions, accounts of people leaving and security settings had no single owner." },
        ],
      },
      {
        type: "solution",
        title: "Migration without downtime, then order and security.",
        intro: "I imported email with its history over IMAP, set up the DNS records and switched MX before the Monday the team started on the new email. Then I built the account structure and the security settings.",
        modulesTitle: "What I rolled out",
        modules: [
          { title: "Email and DNS", text: "History import over IMAP, merged accounts and aliases, a cleaned-up SPF record, DKIM, DMARC reports and the MX switch." },
          { title: "Structure", text: "5 organizational units (team, admins, technical accounts, suspended, guests), groups, shared inboxes and shared drives with the content manager role." },
          { title: "Leavers", text: "Offboarding that moves files to a company account, plus emergency admin accounts." },
          { title: "Password manager", text: "Bitwarden: organization, collections laid out like the shared drives, policies and Workspace integration." },
          { title: "Chrome Enterprise", text: "Managed work profile: Bitwarden extension forced, Chrome's password manager off, bookmarks by role and security event reporting." },
          { title: "GAM", text: "Read-only audit of the whole domain, moving filters and labels between accounts and an automatic weekly settings snapshot." },
        ],
      },
      {
        type: "approach",
        title: "Security against the CISA SCuBA baseline.",
        quote: "The CISA baseline is written for US government. I adapt its recommendations to a company in the EU: some I roll out, some I reject on purpose, with a reason.",
        cards: [
          { title: "A verifiable standard", text: "We check the environment's configuration against the CISA SCuBA security baseline with the ScubaGoggles tool, read-only. Every requirement gets a clear result, so it is clear what is met and what is still to do." },
          { title: "Recommendations that fit the company", text: "Rolled out, among others: security alerts, password rules enforced at sign-in, spoofing protection, Takeout off, external calendars shown as free/busy only, Meet and Chat settings." },
          { title: "Deliberate exceptions", text: "Data stays in Europe instead of the US. Sharing files with clients stays on, with a warning, and clients with private Google accounts can join meetings." },
          { title: "Weekly check", text: "Every week we compare settings against the saved state in a GAM snapshot. The client gets a steady, verifiable level of security, not a one-off result." },
        ],
      },
      {
        type: "results",
        title: "What the company has today.",
        intro: "The team works in one organized environment, and its settings are checked regularly.",
        metrics: [],
        proofs: [
          "Email for both domains and the company's files are in one place: in Workspace, on shared drives, with the email history moved from the old hosting.",
          "Shared inboxes for contact, technical matters and marketing, with notification aliases gathered in one group.",
          "The Bitwarden password manager is in every team member's browser: Chrome policies install and pin it automatically. Importing passwords from the spreadsheets is the next step.",
          "Files of people who leave stay with the company: offboarding moves them to a company account.",
          "Regular settings checks: a weekly GAM snapshot, security alerts to a shared admin inbox and two-step verification enforced from 23 December.",
          "In progress: a Google Cloud organization foundation (roles and a policy that keeps data locations in the EU) for future admin jobs.",
        ],
      },
    ],
  },
};
