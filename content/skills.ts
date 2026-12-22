/**
 * Słownik umiejętności do interaktywnej mapy na stronie głównej (nazwy w obu językach).
 * Projekty wskazują umiejętności po `id`.
 */
export const skillGroups = [
  {
    title: { pl: "AI i modele językowe", en: "AI and language models" },
    icon: "brain",
    skills: [
      { id: "agents", label: { pl: "Agenci AI", en: "AI agents" } },
      { id: "llm", label: { pl: "API OpenAI i Anthropic", en: "OpenAI and Anthropic APIs" } },
      { id: "speech", label: { pl: "Transkrypcja rozmów", en: "Call transcription" } },
      { id: "imagegen", label: { pl: "Generowanie grafik", en: "Image generation" } },
    ],
  },
  {
    title: { pl: "Łączenie systemów", en: "Connecting systems" },
    icon: "cycle",
    skills: [
      { id: "n8n", label: { pl: "n8n", en: "n8n" } },
      { id: "make", label: { pl: "Make", en: "Make" } },
      { id: "crm", label: { pl: "Bazy klientów (CRM)", en: "Customer databases (CRM)" } },
      { id: "erp", label: { pl: "Systemy ERP", en: "ERP systems" } },
      { id: "wordpress", label: { pl: "WordPress: formularze i skrypty PHP", en: "WordPress: forms and PHP scripts" } },
      { id: "meta", label: { pl: "Reklamy Meta", en: "Meta ads" } },
      { id: "sms", label: { pl: "SMS i telefon", en: "Texts and phone" } },
      { id: "email", label: { pl: "Poczta i mailingi", en: "Email and mailings" } },
      { id: "api", label: { pl: "REST API", en: "REST APIs" } },
    ],
  },
  {
    title: { pl: "Kod i serwery", en: "Code and servers" },
    icon: "code",
    skills: [
      { id: "python", label: { pl: "Python", en: "Python" } },
      { id: "typescript", label: { pl: "TypeScript i Node.js", en: "TypeScript and Node.js" } },
      { id: "postgres", label: { pl: "PostgreSQL", en: "PostgreSQL" } },
      { id: "docker", label: { pl: "Docker", en: "Docker" } },
      { id: "linux", label: { pl: "Serwery Linux", en: "Linux servers" } },
      { id: "monitoring", label: { pl: "Monitoring", en: "Monitoring" } },
    ],
  },
] as const;

export type SkillId = (typeof skillGroups)[number]["skills"][number]["id"];
