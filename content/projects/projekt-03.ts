import type { Project } from "./types";

/** Kliniki dentystyczne: Meta → CRM → SMS i mailing, informacja o pacjentach wraca do Meta. Wdrożony i utrzymywany. */
export const projekt03: Project = {
  slug: "formularze-crm-powiadomienia",
  number: "01",
  title: "Zgłoszenia z reklam dla kliniki dentystycznej",
  description: "Zgłoszenie z reklamy samo trafia do bazy klientów, pacjent od razu dostaje SMS, a system reklamowy wie, kto został pacjentem.",
  year: "",
  tags: ["Integracje", "CRM"],
  skills: ["crm", "wordpress", "meta", "sms", "email", "n8n", "make", "api", "docker", "linux", "monitoring"],
  featured: true,
  meta: {
    client: "Klinika dentystyczna",
    role: "Projekt, budowa, wdrożenie i utrzymanie, samodzielnie",
    period: "ok. 2 miesiące budowy, potem utrzymanie",
    status: "Wdrożony, utrzymywany",
    stack: "n8n · SMSAPI · CRM · VPS · Docker",
  },
  metrics: [{ value: 2000, suffix: "+", label: "zgłoszeń obsłużonych od sierpnia 2026" }],
  architecture: {
    columns: [
      { title: "Wejście", items: ["Formularze Meta", "Formularz na stronie (WordPress, PHP)"] },
      { title: "Automatyzacja", items: ["Workflowy n8n"] },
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
      title: "Awarię widać w monitoringu, a nie dopiero u pacjenta.",
      text: "System sam pilnuje, czy każdy krok się udał. Gdy coś nie zadziała, próbuje ponownie, a ja dostaję powiadomienie, także poza godzinami pracy.",
    },
    {
      type: "impact",
      title: "Zmiany najpierw na kopii testowej.",
      text: "Agenci AI odtwarzają system ze skryptów w osobnym środowisku i tam robią testy. O uruchomieniu na produkcji decyduję ja.",
    },
    {
      type: "results",
      title: "Co działa dziś.",
      metrics: [{ value: 2000, suffix: "+", label: "zgłoszeń obsłużonych od sierpnia 2026" }],
      proofs: [
        "Zgłoszenia z reklam i ze strony trafiają do bazy klientów bez ręcznego przepisywania.",
        "Zaraz po wysłaniu formularza pacjent dostaje SMS. Maile i powiadomienia dla zespołu też wysyłają się same.",
        "Gdy ktoś wyśle formularz dwa razy, system ogranicza powtórzone zgłoszenia.",
        "Informacja o tym, kto został pacjentem, wraca do systemu reklamowego i pomaga lepiej kierować reklamy.",
      ],
    },
  ],
  // Wersja angielska
  en: {
    title: "Ad leads for a dental clinic",
    description: "A lead from an ad lands in the customer database, the patient gets a text right away, and the ad platform learns who became a patient.",
    tags: ["Integrations", "CRM"],
    meta: {
      client: "Dental clinic",
      role: "Design, build, deployment and maintenance, solo",
      period: "about 2 months to build, then ongoing maintenance",
      status: "Live, maintained",
      stack: "n8n · SMSAPI · CRM · VPS · Docker",
    },
    architecture: {
      columns: [
        { title: "Input", items: ["Meta lead forms", "Website form (WordPress, PHP)"] },
        { title: "Automation", items: ["n8n workflows"] },
        { title: "Systems", items: ["CRM", "Clinic system", "SMSAPI", "MailerLite / email", "Meta: patient feedback"] },
        { title: "Monitoring", items: ["Prometheus", "Grafana", "Error alerts"] },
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
        title: "Failures show up in monitoring, not at the patient's end.",
        text: "The system checks that every step worked. When something fails, it tries again and I get a notification, outside working hours too.",
      },
      {
        type: "impact",
        title: "Changes go to a test copy first.",
        text: "AI agents recreate the system from scripts in a separate environment and run the tests there. I decide what goes to production.",
      },
      {
        type: "results",
        title: "What runs today.",
        metrics: [{ value: 2000, suffix: "+", label: "leads handled since August 2026" }],
        proofs: [
          "Leads from ads and the website land in the customer database with no retyping.",
          "Right after submitting the form, the patient gets a text. Emails and team notifications go out on their own too.",
          "When someone submits the form twice, the system limits repeated leads.",
          "Information about who became a patient goes back to the ad platform and helps target the ads better.",
        ],
      },
    ],
  },
};
