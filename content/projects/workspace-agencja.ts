import type { Project } from "./types";

/**
 * Agencja marketingowa (ok. 8 osób) przechodzi na Google Workspace: migracja poczty, struktura, menedżer haseł,
 * Chrome Enterprise, GAM i audyt CISA ScubaGoggles. Opis anonimowy. Google Cloud tylko jako „w toku”:
 * żadna produkcja klienta nie działa jeszcze na GCP, Terraform jest w planie nauki, nie w użyciu.
 */
export const workspaceAgencja: Project = {
  slug: "google-workspace-agencja",
  number: "02",
  title: "Agencja marketingowa przechodzi na Google Workspace",
  description: "Poczta z dotychczasowego hostingu przeniesiona z historią, uporządkowane konta, grupy i wspólne skrzynki, menedżer haseł i audyt bezpieczeństwa według wzorca CISA.",
  lead: "Agencja marketingowa (ok. 8 osób) miała pocztę na dotychczasowym hostingu, pliki na prywatnych dyskach, hasła w arkuszach i nikogo, kto pilnowałby kont po odejściu poprzedniego pracownika. Przejąłem administrację: przeniosłem pocztę z historią do Google Workspace, ułożyłem konta i uprawnienia od nowa, wdrożyłem menedżer haseł i zarządzaną przeglądarkę, a ustawienia sprawdziłem audytem bezpieczeństwa.",
  year: "2026",
  tags: ["Administracja IT", "Bezpieczeństwo"],
  skills: ["workspace", "gam", "dns-mail", "bitwarden", "chrome-enterprise", "security", "gcp", "email", "agents"],
  flow: ["Audyt stanu", "Migracja poczty i DNS", "Konta, grupy, hasła", "Audyt CISA i poprawki"],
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
      { title: "Kontrola", items: ["GAM: audyt i zrzut ustawień", "Audyt CISA ScubaGoggles", "Alerty bezpieczeństwa"] },
    ],
    infra: "Google Workspace Business Standard, GAM z komputera admina, w toku: fundament organizacji w Google Cloud",
  },
  sections: [
    {
      type: "problem",
      title: "Firma działała, ale nikt nie zarządzał kontami.",
      intro: "Po odejściu poprzedniego pracownika nie było osoby, która wie, kto ma dostęp do czego. Zacząłem od audytu tylko do odczytu i ustawiłem wszystko od nowa, za zgodą właściciela.",
      steps: [
        { title: "Poczta na hostingu", text: "Skrzynki dwóch domen stały na dotychczasowym hostingu, osobno od reszty narzędzi." },
        { title: "Prywatne dyski", text: "Część plików firmowych należała do prywatnych kont. Przy odejściu pracownika zostałyby u niego." },
        { title: "Hasła w arkuszach", text: "Dostępy do narzędzi i kont klientów były zapisane w arkuszach." },
        { title: "Brak admina", text: "Nikt nie pilnował uprawnień, kont po odejściu ani ustawień bezpieczeństwa." },
      ],
    },
    {
      type: "solution",
      title: "Migracja bez przerwy w pracy, potem porządek i zabezpieczenia.",
      intro: "Pocztę zaimportowałem z historią przez IMAP, poprawiłem rekordy DNS i przełączyłem MX przed poniedziałkiem, w którym zespół zaczynał pracę na nowej poczcie. Potem ułożyłem strukturę kont i zabezpieczenia.",
      modulesTitle: "Co wdrożyłem",
      modules: [
        { title: "Poczta i DNS", text: "Import historii przez IMAP, scalenie kont i aliasów, naprawa zdublowanego rekordu SPF, DKIM, raporty DMARC i przełączenie MX." },
        { title: "Struktura", text: "5 jednostek organizacyjnych (zespół, admini, konta techniczne, zawieszeni, goście), grupy, wspólne skrzynki i dyski współdzielone z rolą menedżera treści." },
        { title: "Konta po odejściu", text: "Offboarding z przeniesieniem plików na konto firmowe i konta awaryjne administratora." },
        { title: "Menedżer haseł", text: "Bitwarden: organizacja, kolekcje ułożone jak dyski współdzielone, zasady i integracja z Workspace." },
        { title: "Chrome Enterprise", text: "Zarządzany profil służbowy: wymuszone rozszerzenie Bitwarden, wyłączony menedżer haseł Chrome, zakładki według ról i raporty zdarzeń bezpieczeństwa." },
        { title: "GAM", text: "Audyt całej domeny tylko do odczytu, przenoszenie filtrów i etykiet między kontami oraz cotygodniowy automatyczny zrzut ustawień." },
      ],
    },
    {
      type: "approach",
      title: "Audyt według wzorca CISA, poprawki tego samego dnia.",
      quote: "Wzorzec CISA jest pisany dla administracji USA. Każde wymaganie oceniałem pod kątem agencji w UE: część wdrożyłem, część świadomie odrzuciłem.",
      cards: [
        { title: "Pomiar", text: "Audyt narzędziem CISA ScubaGoggles, tylko do odczytu. Na starcie 44 wymagania obowiązkowe były spełnione." },
        { title: "Szybkie poprawki", text: "Alerty bezpieczeństwa, egzekwowanie zasad hasła przy logowaniu, ochrona przed podszywaniem, Takeout wyłączony, kalendarze na zewnątrz tylko jako wolny/zajęty, ustawienia Meet i Chat." },
        { title: "Świadome wyjątki", text: "Dane zostają w Europie zamiast w USA. Udostępnianie plików klientom zostaje z ostrzeżeniem, a klienci z prywatnym kontem Google mogą dołączać do spotkań." },
        { title: "Następne kroki", text: "Wymuszenie weryfikacji dwuetapowej od 23 grudnia, kontrola dostępu aplikacji przez API i DMARC w trybie odrzucania po wygaszeniu starego hostingu." },
      ],
    },
    {
      type: "results",
      title: "Co działa dziś.",
      intro: "Liczby pochodzą z audytu GAM i dwóch audytów ScubaGoggles. Opisują stan konfiguracji, nie liczbę incydentów.",
      metrics: [
        { value: 44, label: "wymagań obowiązkowych CISA spełnionych w pierwszym audycie" },
        { value: 54, label: "w ponownym audycie po poprawkach, tego samego dnia" },
        { value: 10, label: "wymagań domkniętych bez pogorszeń" },
      ],
      proofs: [
        "Poczta dwóch domen działa w Workspace, z historią przeniesioną z dotychczasowego hostingu.",
        "Wspólne skrzynki dla kontaktu, spraw technicznych i marketingu, z aliasami powiadomień zebranymi w jednej grupie.",
        "Bitwarden jest instalowany i przypinany w przeglądarce automatycznie przez zasady Chrome. Import haseł z arkuszy jest następnym krokiem.",
        "Ustawienia domeny zapisują się co tydzień w zrzucie GAM, więc każdą zmianę da się porównać ze stanem sprzed tygodnia.",
        "W toku: fundament organizacji w Google Cloud (role i polityka ograniczająca lokalizację danych do UE) pod przyszłe zadania administracyjne.",
      ],
    },
  ],
  // Wersja angielska
  en: {
    title: "A marketing agency moves to Google Workspace",
    description: "Email moved from the old hosting with its history, accounts, groups and shared inboxes put in order, a password manager and a security audit against the CISA baseline.",
    lead: "A marketing agency (about 8 people) had its email on the old hosting, files on private drives, passwords in spreadsheets and nobody looking after accounts after the previous employee left. I took over administration: moved email with its history to Google Workspace, rebuilt accounts and permissions from scratch, rolled out a password manager and a managed browser, and checked the settings with a security audit.",
    tags: ["IT administration", "Security"],
    flow: ["Current-state audit", "Email migration and DNS", "Accounts, groups, passwords", "CISA audit and fixes"],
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
        { title: "Oversight", items: ["GAM: audit and settings snapshot", "CISA ScubaGoggles audit", "Security alerts"] },
      ],
      infra: "Google Workspace Business Standard, GAM on the admin machine, in progress: Google Cloud organization foundation",
    },
    sections: [
      {
        type: "problem",
        title: "The company worked, but nobody managed the accounts.",
        intro: "After the previous employee left, nobody knew who had access to what. I started with a read-only audit and set everything up from scratch, with the owner's approval.",
        steps: [
          { title: "Email on hosting", text: "Mailboxes for two domains sat on the old hosting, separate from the other tools." },
          { title: "Private drives", text: "Some company files belonged to private accounts. When an employee left, the files would leave with them." },
          { title: "Passwords in spreadsheets", text: "Logins for tools and client accounts were kept in spreadsheets." },
          { title: "No admin", text: "Nobody looked after permissions, accounts of people who left or security settings." },
        ],
      },
      {
        type: "solution",
        title: "Migration without downtime, then order and security.",
        intro: "I imported email with its history over IMAP, fixed the DNS records and switched MX before the Monday the team started on the new email. Then I built the account structure and the security settings.",
        modulesTitle: "What I rolled out",
        modules: [
          { title: "Email and DNS", text: "History import over IMAP, merged accounts and aliases, a fix for a duplicated SPF record, DKIM, DMARC reports and the MX switch." },
          { title: "Structure", text: "5 organizational units (team, admins, technical accounts, suspended, guests), groups, shared inboxes and shared drives with the content manager role." },
          { title: "Leavers", text: "Offboarding that moves files to a company account, plus emergency admin accounts." },
          { title: "Password manager", text: "Bitwarden: organization, collections laid out like the shared drives, policies and Workspace integration." },
          { title: "Chrome Enterprise", text: "Managed work profile: Bitwarden extension forced, Chrome's password manager off, bookmarks by role and security event reporting." },
          { title: "GAM", text: "Read-only audit of the whole domain, moving filters and labels between accounts and an automatic weekly settings snapshot." },
        ],
      },
      {
        type: "approach",
        title: "An audit against the CISA baseline, fixes the same day.",
        quote: "The CISA baseline is written for US government. I judged every requirement for an agency in the EU: some I rolled out, some I rejected on purpose.",
        cards: [
          { title: "Measure", text: "Audit with CISA's ScubaGoggles tool, read-only. At the start, 44 mandatory requirements were met." },
          { title: "Quick fixes", text: "Security alerts, password rules enforced at sign-in, spoofing protection, Takeout off, external calendars shown as free/busy only, Meet and Chat settings." },
          { title: "Deliberate exceptions", text: "Data stays in Europe instead of the US. Sharing files with clients stays on, with a warning, and clients with private Google accounts can join meetings." },
          { title: "Next steps", text: "Two-step verification enforced from 23 December, API access controls for apps, and DMARC set to reject once the old hosting is shut down." },
        ],
      },
      {
        type: "results",
        title: "What runs today.",
        intro: "The numbers come from the GAM audit and two ScubaGoggles audits. They describe the configuration, not a count of incidents.",
        metrics: [
          { value: 44, label: "mandatory CISA requirements met in the first audit" },
          { value: 54, label: "in the follow-up audit after fixes, the same day" },
          { value: 10, label: "requirements closed with no regressions" },
        ],
        proofs: [
          "Email for both domains runs in Workspace, with its history moved from the old hosting.",
          "Shared inboxes for contact, technical matters and marketing, with notification aliases gathered in one group.",
          "Chrome policies install and pin Bitwarden automatically. Importing passwords from the spreadsheets is the next step.",
          "Domain settings are saved every week in a GAM snapshot, so every change can be compared with the week before.",
          "In progress: a Google Cloud organization foundation (roles and a policy that keeps data locations in the EU) for future admin jobs.",
        ],
      },
    ],
  },
};
