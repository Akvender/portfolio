import type { Project } from "./types";

/** Kliniki dentystyczne: Meta → CRM → SMS i mailing, informacja o pacjentach wraca do Meta. Wdrożony i utrzymywany; 1000+ zgłoszeń w około miesiąc. */
export const projekt03: Project = {
  slug: "formularze-crm-powiadomienia",
  number: "01",
  title: "Zgłoszenia z Meta, CRM i powiadomienia dla klinik dentystycznych",
  description: "Wdrożony i utrzymywany system dla klinik dentystycznych: zgłoszenia z reklam Meta trafiają do CRM-u, pacjent od razu dostaje SMS, a informacja, czy kontakt został pacjentem, wraca do Meta.",
  lead: "System, który zbudowałem samodzielnie w około dwa miesiące i nadal utrzymuję. Zgłoszenia z reklam Meta i z formularza na stronie trafiają do CRM-u i systemu kliniki, a pacjent i zespół dostają automatyczne wiadomości. Informacja, czy kontakt został pacjentem, wraca do Meta jako sygnał do optymalizacji reklam.",
  year: "",
  tags: ["Integracje", "CRM"],
  skills: ["crm", "meta", "smsapi", "mailerlite", "email", "n8n", "make", "api", "gtm", "postgres", "docker", "vps", "linux", "monitoring", "backup"],
  flow: ["Formularz Meta / www", "n8n i CRM", "SMSAPI i mailing", "Monitoring i alerty"],
  flowIcons: ["form", "cycle", "mail", "pulse"],
  featured: true,
  meta: {
    client: "Kliniki dentystyczne",
    role: "Projekt, budowa, wdrożenie i utrzymanie, samodzielnie",
    period: "ok. 2 miesiące budowy, potem utrzymanie",
    status: "Wdrożony, utrzymywany",
    stack: "n8n · PostgreSQL · SMSAPI · CRM · VPS · Docker",
  },
  metrics: [{ value: 1000, suffix: "+", label: "zgłoszeń w CRM w około miesiąc" }],
  architecture: {
    columns: [
      { title: "Wejście", items: ["Formularze Meta", "Formularz na stronie"] },
      { title: "Automatyzacja", items: ["Workflowy n8n", "PostgreSQL: deduplikacja i rejestr wysyłek"] },
      { title: "Systemy", items: ["CRM", "System kliniki", "SMSAPI", "MailerLite / poczta", "Meta: informacja o pacjentach"] },
      { title: "Nadzór", items: ["Prometheus", "Grafana", "Alerty o błędach"] },
    ],
    infra: "VPS, Docker, Linux",
  },
  video: {
    src: "/media/kliniki/kliniki-pl",
    poster: "/media/kliniki/kliniki-pl-poster.webp",
    label: "Animacja, około 50 sekund: jak zgłoszenie z reklamy, strony albo telefonu przechodzi przez n8n do CRM-u, systemu kliniki i powiadomień, a informacja o pacjencie wraca do Meta.",
  },
  sections: [
    {
      type: "impact",
      title: "Cały cykl po mojej stronie.",
      text: "Klient przyszedł z procesem: od reklamy do wizyty pacjenta. Technologie i dostawców dobrałem sam. Projekt, budowa, konfiguracja serwera i wdrożenie zajęły mi około dwóch miesięcy, a od tego czasu utrzymuję cały system.",
    },
    {
      type: "solution",
      title: "Dane klienta pod kontrolą: każde zgłoszenie raz, każda kopia sprawdzona.",
      intro: "Obok samych integracji zbudowałem warstwę, która pilnuje porządku w danych i pozwala bezpiecznie rozwijać system u klienta.",
      modulesTitle: "Co to daje klientowi",
      modules: [
        { title: "Jedno zgłoszenie, jeden SMS", text: "Każda wysyłka (SMS, zdarzenie do Meta, wpis w CRM) ma w PostgreSQL unikalny klucz: kanał, obiekt, zdarzenie. Baza przyjmuje go tylko raz, więc zgłoszenie trafia do CRM-u jeden raz, a pacjent dostaje jeden SMS." },
        { title: "Bezpieczne wdrożenia", text: "Skrypt wdrożenia przenosi do nowej wersji workflowu stan z produkcji. Klient dostaje poprawki i nowe funkcje bez ryzyka, że system ponownie wyśle to, co już wysłał." },
        { title: "Sygnał dla reklam Meta", text: "Piksel działa przez Google Tag Manager, a zdarzenia z serwera idą przez Conversions API zgodnie z dokumentacją integracji CRM, z haszowanymi danymi kontaktowymi. Meta dostaje informację, które zgłoszenia zostały pacjentami, i może na tej podstawie optymalizować reklamy." },
        { title: "Kopia zapasowa poza serwerem", text: "Codzienny zrzut bazy jest kompresowany, szyfrowany i wysyłany do Backblaze B2, a na serwerze zostaje 7 dni kopii. Skrypt automatycznie sprawdza wiek ostatniej kopii w chmurze, więc dane klienta da się odtworzyć z aktualnej kopii." },
        { title: "Jasny podział odpowiedzialności", text: "Spisałem, za co odpowiada każdy dostawca (Meta, bramka SMS, CRM) i po czym w monitoringu widać, po czyjej stronie leży przyczyna przerwy. Klient dostał to jako krótki dokument i wie, kto odpowiada za awarię u dostawcy." },
      ],
    },
    {
      type: "impact",
      title: "Kolejne instancje odtwarzają agenci.",
      text: "Ten sam system wdrażam u kolejnych klientów. Instancje odtwarzają agenci AI w Claude Code na podstawie skryptów. Mają dostęp tylko do stagingu i tam robią testy, produkcję uruchamiam sam.",
    },
    {
      type: "results",
      title: "Co działa dziś.",
      intro: "Liczba zgłoszeń pokazuje skalę, w jakiej system pracuje. Nie jest miarą oszczędności ani sprzedaży.",
      metrics: [{ value: 1000, suffix: "+", label: "zgłoszeń w CRM w około miesiąc" }],
      proofs: [
        "Zgłoszenia z formularzy reklam Meta i ze strony trafiają do CRM-u bez ręcznego przepisywania.",
        "Zaraz po wysłaniu formularza klient dostaje SMS przez SMSAPI. Mailingi i powiadomienia dla zespołu wysyłają się automatycznie.",
        "Przy błędzie po drodze workflow ponawia próbę, a deduplikacja pilnuje, żeby to samo zgłoszenie nie trafiło do CRM-u dwa razy.",
        "Deduplikacja i rejestr wysyłek w PostgreSQL pilnują, żeby to samo zgłoszenie nie trafiło do CRM-u dwa razy, a pacjent nie dostał tego samego SMS-a ponownie.",
        "Prometheus i Grafana pokazują stan systemu, a alerty o błędach przychodzą także poza godzinami pracy.",
      ],
    },
  ],
  // Wersja angielska
  en: {
    title: "Meta leads, CRM and notifications for dental clinics",
    description: "A live, maintained system for dental clinics: leads from Meta ads land in the CRM, the patient gets a text right away, and whether a lead became a patient goes back to Meta.",
    lead: "A system I built on my own in about two months and still maintain. Leads from Meta ads and the website form land in the CRM and the clinic's system, and both the patient and the team get automatic messages. Whether a lead became a patient goes back to Meta as a signal for ad optimization.",
    tags: ["Integrations", "CRM"],
    flow: ["Meta / web form", "n8n and CRM", "SMSAPI and mailing", "Monitoring and alerts"],
    meta: {
      role: "Design, build, deployment and maintenance, solo",
      period: "about 2 months to build, then ongoing maintenance",
      status: "Live, maintained",
      stack: "n8n · PostgreSQL · SMSAPI · CRM · VPS · Docker",
    },
    architecture: {
      columns: [
        { title: "Input", items: ["Meta lead forms", "Website form"] },
        { title: "Automation", items: ["n8n workflows", "PostgreSQL: deduplication and send log"] },
        { title: "Systems", items: ["CRM", "Clinic system", "SMSAPI", "MailerLite / email", "Meta: pixel (GTM) and Conversions API"] },
        { title: "Monitoring", items: ["Prometheus", "Grafana", "Error alerts", "Off-site backup"] },
      ],
      infra: "VPS, Docker, Linux",
    },
    video: {
      src: "/media/kliniki/kliniki-en",
      poster: "/media/kliniki/kliniki-en-poster.webp",
      label: "About 50-second animation: how a lead from an ad, the website or a phone call goes through n8n to the CRM, the clinic's system and notifications, and how patient feedback goes back to Meta.",
    },
    sections: [
      {
        type: "impact",
        title: "The whole cycle on my side.",
        text: "The client came with a process: from the ad to the patient's visit. I picked the technologies and vendors myself. Design, build, server setup and deployment took me about two months, and I have maintained the whole system since.",
      },
      {
        type: "solution",
        title: "The client's data under control: every lead once, every backup checked.",
        intro: "Alongside the integrations themselves, I built a layer that keeps the data in order and lets the system grow safely for the client.",
        modulesTitle: "What the client gets",
        modules: [
          { title: "One lead, one text", text: "Every send (a text, an event to Meta, a CRM entry) has a unique key in PostgreSQL: channel, object, event. The database accepts it only once, so a lead lands in the CRM once and a patient gets one text." },
          { title: "Safe deployments", text: "The deploy script carries the production state into the new workflow version. The client gets fixes and new features with no risk of the system sending again what it has already sent." },
          { title: "A signal for Meta ads", text: "The pixel runs through Google Tag Manager, and server-side events go through the Conversions API following the CRM integration docs, with contact data hashed. Meta learns which leads became patients and can optimize ads on that basis." },
          { title: "Off-site backup", text: "A daily database dump is compressed, encrypted and sent to Backblaze B2, and seven days of copies stay on the server. A script automatically checks the age of the latest copy in the cloud, so the client's data can be restored from a current copy." },
          { title: "Clear responsibility", text: "I wrote down what each vendor (Meta, the SMS gateway, the CRM) is responsible for and what in the monitoring shows whose side an outage comes from. The client got it as a short document and knows who is responsible when a vendor has an outage." },
        ],
      },
      {
        type: "impact",
        title: "New instances are recreated by agents.",
        text: "I deploy the same system for further clients. AI agents in Claude Code recreate the instances from scripts. They only have access to staging and run their tests there; I launch production myself.",
      },
      {
        type: "results",
        title: "What runs today.",
        intro: "The number of leads shows the scale the system works at. It is not a measure of savings or sales.",
        metrics: [{ value: 1000, suffix: "+", label: "leads in the CRM in about a month" }],
        proofs: [
          "Leads from Meta ad forms and the website land in the CRM with no retyping.",
          "Right after submitting the form, the customer gets a text via SMSAPI. Mailings and team notifications go out automatically.",
          "If a step fails, the workflow retries it, and deduplication keeps the same lead from landing in the CRM twice.",
          "Deduplication and the send log in PostgreSQL make sure the same lead does not land in the CRM twice and a patient does not get the same text again.",
          "Prometheus and Grafana show the state of the system, and error alerts come in outside working hours too.",
        ],
      },
    ],
  },
};
