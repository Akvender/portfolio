import type { Lang } from "./i18n";

/** Pytania przed pierwszym kontaktem. Bez kwot, dopóki cennik nie jest ustalony. */
type Faq = { title: string; items: { q: string; a: string }[] };

const pl: Faq = {
  title: "Częste pytania",
  items: [
    { q: "Ile to kosztuje?", a: "Cena zależy od liczby programów, które trzeba połączyć, od wyjątków i od tego, czy potrzebne jest AI. Pierwsza rozmowa jest bezpłatna, a zakres i cenę ustalamy przed rozpoczęciem prac." },
    { q: "Ile trwa wdrożenie?", a: "Pilot jednego procesu to zwykle 2–4 tygodnie. Budowa systemu dla kliniki, który łączy reklamy, stronę, bazę klientów i SMS-y, zajęła około dwóch miesięcy." },
    { q: "Gdzie są przechowywane dane?", a: "Na serwerach w Unii Europejskiej albo u klienta, zależnie od potrzeb. Jeśli rozwiązanie korzysta z modelu AI, przed startem ustalamy, jakie dane do niego trafiają i kto go dostarcza." },
    { q: "Czy trzeba wymieniać programy, których używamy?", a: "Zwykle nie. Zaczynam od połączenia tego, co już działa. Jeśli jakiegoś programu nie da się podłączyć, mówię o tym przed rozpoczęciem prac." },
    { q: "Co dzieje się po uruchomieniu?", a: "Mogę dalej opiekować się systemem: pilnować, czy działa, reagować na błędy i dostosowywać go, gdy zmienią się Wasze programy. Zakres opieki ustalamy osobno." },
  ],
};

const en: Faq = {
  title: "Common questions",
  items: [
    { q: "How much does it cost?", a: "The price depends on how many programs need connecting, how many exceptions there are and whether AI is needed. The first call is free, and we agree the scope and price before the work starts." },
    { q: "How long does it take?", a: "A single-process pilot usually takes 2–4 weeks. The clinic's system, which connects ads, the website, the customer database and texts, took about two months to build." },
    { q: "Where is the data stored?", a: "On servers in the European Union or at the client's, depending on what is needed. If the solution uses an AI model, we agree before launch which data it receives and who provides it." },
    { q: "Do we have to replace the programs we use?", a: "Usually not. I start by connecting what already works. If a program can't be connected, I say so before the work starts." },
    { q: "What happens after launch?", a: "I can keep looking after the system: check that it works, react to errors and adjust it when your programs change. We agree the scope of that care separately." },
  ],
};

export const faq: Record<Lang, Faq> = { pl, en };
