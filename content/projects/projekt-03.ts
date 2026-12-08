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
      type: "impact",
      title: "SMS-y, które nie wychodziły przez trzy miesiące.",
      text: "Przy poprawkach u tego klienta zauważyłem, że SMS-y follow-up od trzech miesięcy nie wychodziły i nikt tego nie widział. Potem dodałem obsługę błędów w każdym węźle oraz monitoring w Prometheusie i Grafanie z alertami o błędach.",
    },
    {
      type: "impact",
      title: "Incydent: 81 zdarzeń wysłanych do Meta drugi raz.",
      text: "Workflow, który przekazuje do Meta informację o pacjentach, zapamiętywał wysłane zdarzenia we własnej pamięci n8n. Wdrożenie nowej wersji z pliku w repozytorium podmieniło tę pamięć na starszą kopię. Wieczorem workflow uznał 81 zamkniętych sprzedaży za niewysłane i wysłał je ponownie. Takich zdarzeń nie da się usunąć po stronie Meta. Skrypt wdrożenia porównywał tylko węzły i połączenia, a agent sprawdzał to samo, więc różnicy w pamięci nikt nie zobaczył.",
    },
    {
      type: "solution",
      title: "Lekcja: stan trzymam w bazie, nie w workflowie.",
      intro: "Po incydencie przeniosłem informację o tym, co już wysłano, do PostgreSQL i zmieniłem sposób wdrażania. Przy okazji domknąłem kilka rzeczy, które decydują o tym, czy system da się bezpiecznie utrzymywać.",
      modulesTitle: "Co zmieniłem",
      modules: [
        { title: "Rejestr wysyłek w PostgreSQL", text: "Każda wysyłka (SMS, zdarzenie do Meta, wpis w CRM) ma w bazie unikalny klucz: kanał, obiekt, zdarzenie. Zanim workflow coś wyśle, rezerwuje ten klucz. Gdy klucz już istnieje, baza odrzuca drugi wpis, a workflow kończy bieg bez wysyłki. Rejestr zasiałem 580 kluczami z eksportu sprzed wdrożenia." },
        { title: "Bezpieczne wdrożenia", text: "Skrypt wdrożenia przenosi teraz do nowej wersji pamięć z produkcji, a nie z repozytorium. Nadpisanie jej plikiem wymaga osobnej, świadomej flagi." },
        { title: "Piksel Meta przez GTM i Conversions API", text: "Naprawiłem piksel przez Google Tag Manager, a zdarzenia z serwera wysyłam przez Conversions API zgodnie z dokumentacją integracji CRM. Dane kontaktowe są haszowane przed wysłaniem. Zmiany sprawdziłem zdarzeniami testowymi i odpiąłem stary scenariusz w Make." },
        { title: "Backup poza serwerem", text: "Codzienny zrzut bazy jest kompresowany, szyfrowany i wysyłany do Backblaze B2. Lokalnie zostaje 7 dni kopii, a osobny skrypt automatycznie sprawdza wiek ostatniej kopii w chmurze." },
        { title: "Kto odpowiada za błąd dostawcy", text: "Spisałem, za co odpowiada każdy dostawca (Meta, bramka SMS, CRM) i po czym w monitoringu widać, po czyjej stronie jest błąd. Klient dostał to jako krótki dokument." },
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
        type: "impact",
        title: "Texts that didn't go out for three months.",
        text: "While making fixes for this client, I noticed that follow-up texts hadn't been going out for three months and nobody had seen it. After that I added error handling to every node, plus Prometheus and Grafana monitoring with error alerts.",
      },
      {
        type: "impact",
        title: "Incident: 81 events sent to Meta a second time.",
        text: "The workflow that passes patient feedback to Meta kept track of sent events in n8n's own workflow memory. Deploying a new version from a file in the repository replaced that memory with an older copy. That evening the workflow treated 81 closed sales as unsent and sent them again. Such events cannot be deleted on Meta's side. The deploy script only compared nodes and connections, and the agent checked the same thing, so nobody saw the difference in memory.",
      },
      {
        type: "solution",
        title: "The lesson: state lives in the database, not in the workflow.",
        intro: "After the incident I moved the record of what had already been sent to PostgreSQL and changed how deployments work. Along the way I closed a few gaps that decide whether the system can be maintained safely.",
        modulesTitle: "What I changed",
        modules: [
          { title: "Send log in PostgreSQL", text: "Every send (a text, an event to Meta, a CRM entry) has a unique key in the database: channel, object, event. Before the workflow sends anything, it reserves that key. If the key already exists, the database rejects the second entry and the workflow stops without sending. I seeded the log with 580 keys from an export taken before the deployment." },
          { title: "Safe deployments", text: "The deploy script now carries the production memory into the new version, not the one from the repository. Overwriting it with the file needs a separate, deliberate flag." },
          { title: "Meta pixel via GTM and Conversions API", text: "I fixed the pixel through Google Tag Manager, and server-side events go through the Conversions API following the CRM integration docs. Contact data is hashed before sending. I checked the changes with test events and unhooked the old Make scenario." },
          { title: "Off-site backup", text: "A daily database dump is compressed, encrypted and sent to Backblaze B2. Seven days of copies stay on the server, and a separate script automatically checks the age of the latest copy in the cloud." },
          { title: "Who owns a vendor error", text: "I wrote down what each vendor (Meta, the SMS gateway, the CRM) is responsible for and what in the monitoring shows whose side an error is on. The client got it as a short document." },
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
