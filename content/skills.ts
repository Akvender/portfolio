/**
 * Słownik umiejętności do interaktywnej mapy na stronie głównej (nazwy w obu językach).
 * Projekty wskazują umiejętności po `id`.
 */
export const skillGroups = [
  {
    title: { pl: "AI i modele językowe", en: "AI and language models" },
    icon: "brain",
    skills: [
      { id: "llm", label: { pl: "API OpenAI i Anthropic", en: "OpenAI and Anthropic APIs" } },
      { id: "agents", label: { pl: "Agenci AI", en: "AI agents" } },
      { id: "speech", label: { pl: "Transkrypcja rozmów", en: "Call transcription" } },
      { id: "imagegen", label: { pl: "Generowanie grafik", en: "Image generation" } },
    ],
  },
  {
    title: { pl: "Automatyzacje i integracje", en: "Automations and integrations" },
    icon: "cycle",
    skills: [
      { id: "n8n", label: { pl: "n8n", en: "n8n" } },
      { id: "make", label: { pl: "Make", en: "Make" } },
      { id: "airtable", label: { pl: "Airtable", en: "Airtable" } },
      { id: "crm", label: { pl: "Integracje CRM", en: "CRM integrations" } },
      { id: "erp", label: { pl: "Integracje ERP", en: "ERP integrations" } },
      { id: "api", label: { pl: "REST API", en: "REST APIs" } },
    ],
  },
  {
    title: { pl: "Komunikacja i płatności", en: "Messaging and payments" },
    icon: "chat",
    skills: [
      { id: "twilio", label: { pl: "Twilio", en: "Twilio" } },
      { id: "smsapi", label: { pl: "SMSAPI", en: "SMSAPI" } },
      { id: "whatsapp", label: { pl: "WhatsApp", en: "WhatsApp" } },
      { id: "mailerlite", label: { pl: "MailerLite", en: "MailerLite" } },
      { id: "email", label: { pl: "Integracje z pocztą (SMTP, IMAP)", en: "Email server integrations (SMTP, IMAP)" } },
      { id: "stripe", label: { pl: "Stripe", en: "Stripe" } },
    ],
  },
  {
    title: { pl: "Strony i marketing", en: "Web and marketing" },
    icon: "pulse",
    skills: [
      { id: "meta", label: { pl: "Meta (formularze, Pixel, Conversions API)", en: "Meta (lead forms, Pixel, Conversions API)" } },
      { id: "gtm", label: { pl: "Google Tag Manager", en: "Google Tag Manager" } },
      { id: "wordpress", label: { pl: "WordPress", en: "WordPress" } },
    ],
  },
  {
    title: { pl: "Administracja IT i bezpieczeństwo", en: "IT administration and security" },
    icon: "users",
    skills: [
      { id: "workspace", label: { pl: "Administracja Google Workspace", en: "Google Workspace administration" } },
      { id: "gam", label: { pl: "GAM (CLI do Workspace)", en: "GAM (Workspace CLI)" } },
      { id: "dns-mail", label: { pl: "DNS i poczta (SPF, DKIM, DMARC, MX)", en: "DNS and email (SPF, DKIM, DMARC, MX)" } },
      { id: "bitwarden", label: { pl: "Bitwarden", en: "Bitwarden" } },
      { id: "chrome-enterprise", label: { pl: "Chrome Enterprise", en: "Chrome Enterprise" } },
      { id: "security", label: { pl: "Bezpieczeństwo IT (wzorzec CISA SCuBA, 2FA)", en: "IT security (CISA SCuBA baseline, 2FA)" } },
      { id: "gcp", label: { pl: "Google Cloud (organizacja, IAM, polityki)", en: "Google Cloud (organization, IAM, policies)" } },
      { id: "oracle", label: { pl: "Oracle Cloud (instancja ARM)", en: "Oracle Cloud (ARM instance)" } },
    ],
  },
  {
    title: { pl: "Kod i infrastruktura", en: "Code and infrastructure" },
    icon: "code",
    skills: [
      { id: "python", label: { pl: "Python", en: "Python" } },
      { id: "node", label: { pl: "Node.js", en: "Node.js" } },
      { id: "typescript", label: { pl: "TypeScript", en: "TypeScript" } },
      { id: "docker", label: { pl: "Docker", en: "Docker" } },
      { id: "vps", label: { pl: "Konfiguracja serwerów VPS", en: "VPS server setup" } },
      { id: "linux", label: { pl: "Linux", en: "Linux" } },
      { id: "postgres", label: { pl: "PostgreSQL", en: "PostgreSQL" } },
      { id: "monitoring", label: { pl: "Monitoring: Prometheus i Grafana", en: "Monitoring: Prometheus and Grafana" } },
      { id: "backup", label: { pl: "Kopie zapasowe poza serwerem", en: "Off-site backups" } },
    ],
  },
] as const;

export type SkillId = (typeof skillGroups)[number]["skills"][number]["id"];
