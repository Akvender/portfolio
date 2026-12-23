"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Arrow } from "@/components/site/Arrow";
import { Icon, type IconName } from "@/components/site/Icon";
import { type Lang, ui } from "@/content/i18n";
import { site } from "@/content/site";

const OPEN_EVENT = "contact-open";
const SEND_TIMEOUT_MS = 15000;
/** Formularz wysyła wiadomość sam tylko wtedy, gdy przy buildzie podano adres usługi. */
const canSend = site.contactEndpoint !== "";

/** Otwiera okno kontaktu. Zwraca false, gdy okna nie ma na stronie (wtedy link działa normalnie). */
export function openContact(topic?: number) {
  if (!document.getElementById("okno-kontaktu")) return false;
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: topic ?? null }));
  return true;
}

/** Profile w stałej kolejności: LinkedIn, GitHub, TryHackMe (puste adresy są pomijane). */
export const profiles: { name: string; href: string; icon?: IconName }[] = [
  { name: "LinkedIn", href: site.linkedin },
  { name: "GitHub", href: site.github, icon: "github" as IconName },
  { name: "TryHackMe", href: site.tryhackme },
].filter((p) => p.href);

const mailto = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/**
 * Okno „Napisz do mnie”: temat, kilka zdań i gotowy e-mail w programie pocztowym.
 * Z adresem usługi (`site.contactEndpoint`) wysyła wiadomość i potwierdza wysyłkę; bez niego otwiera
 * pocztę odwiedzającego. Gdy coś się nie uda, wiadomość można skopiować razem z adresem. Natywny <dialog> daje Esc, pułapkę fokusu i tło.
 */
export function ContactDialog({ lang }: { lang: Lang }) {
  const t = ui[lang].contact;
  const f = ui[lang].contactForm;
  const ref = useRef<HTMLDialogElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const replyRef = useRef<HTMLInputElement>(null);
  const readyRef = useRef<HTMLHeadingElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [topic, setTopic] = useState(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [programs, setPrograms] = useState("");
  const [reply, setReply] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState<"message" | "reply" | null>(null);
  const [status, setStatus] = useState<"form" | "sending" | "sent" | "failed" | "mail">("form");
  const ready = status === "sent" || status === "failed" || status === "mail";
  const [copied, setCopied] = useState<"message" | "email" | null>(null);
  const ids = { title: useId(), message: useId(), name: useId(), programs: useId(), reply: useId(), replyError: useId(), error: useId() };

  const subject = `${t.topics[topic].subject}${name.trim() ? ` · ${name.trim()}` : ""}`;
  // Pytanie o programy dotyczy tylko realizacji projektu (pierwszy temat).
  const isProject = topic === 0;
  const body = isProject && programs.trim() ? `${message.trim()}\n\n${f.programsLine}: ${programs.trim()}` : message.trim();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<number | null>).detail;
      if (detail !== null) setTopic(detail);
      setStatus("form");
      setError(null);
      // Zapamiętaj przycisk, który otworzył okno: po zamknięciu wraca na niego fokus.
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
      window.dispatchEvent(new CustomEvent("scroll-lock", { detail: true }));
      // Na telefonie nie wysuwaj od razu klawiatury.
      if (window.matchMedia("(min-width: 768px)").matches) messageRef.current?.focus();
    };
    const onClose = () => {
      window.dispatchEvent(new CustomEvent("scroll-lock", { detail: false }));
      const opener = openerRef.current;
      openerRef.current = null;
      // Przycisk z menu mobilnego znika razem z menu: wtedy fokus wraca na przełącznik menu.
      const target = opener?.isConnected && !opener.closest("#menu-mobilne") ? opener : document.querySelector<HTMLElement>('[aria-controls="menu-mobilne"]');
      target?.focus({ preventScroll: true });
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    dialog.addEventListener("close", onClose);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      dialog.removeEventListener("close", onClose);
    };
  }, []);

  const copy = async (what: "message" | "email") => {
    const text = what === "email" ? site.email : `${site.email}\n${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      setTimeout(() => setCopied(null), 2500);
    } catch {
      /* schowek niedostępny: adres i tak jest widoczny do zaznaczenia */
    }
  };

  const openMail = () => {
    window.location.href = mailto(subject, body);
    setStatus("mail");
  };

  const hasMessage = () => {
    if (message.trim()) return true;
    setError("message");
    messageRef.current?.focus();
    return false;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending" || !hasMessage()) return;
    if (!canSend) return openMail();
    if (!reply.trim()) {
      setError("reply");
      replyRef.current?.focus();
      return;
    }
    setStatus("sending");
    try {
      // Zwykły formularz (bez JSON), żeby przeglądarka nie wymagała zapytania wstępnego CORS.
      const data = new URLSearchParams({ subject, message: body, contact: reply.trim(), name: name.trim(), lang, website: trap });
      const res = await fetch(site.contactEndpoint, { method: "POST", body: data, signal: AbortSignal.timeout(SEND_TIMEOUT_MS) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
      setMessage("");
      setPrograms("");
    } catch (err) {
      console.error("Formularz kontaktowy: wysyłka nie powiodła się", err);
      setStatus("failed");
    }
  };

  // Po przygotowaniu wiadomości fokus na nagłówku stanu (przycisk wysyłki znika z widoku).
  useEffect(() => {
    if (ready) readyRef.current?.focus();
  }, [ready]);

  const field =
    "w-full rounded-xs border border-border-on-dark bg-ink-strong px-4 py-3 text-[16px] text-text-on-dark placeholder:text-text-muted-on-dark/70 transition-colors focus:border-accent focus:outline-2 focus:outline-offset-2 focus:outline-accent";

  return (
    <dialog
      ref={ref}
      id="okno-kontaktu"
      aria-labelledby={ids.title}
      data-lenis-prevent
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="contact-dialog m-0 ml-auto h-dvh max-h-dvh w-full max-w-[560px] overflow-y-auto overscroll-contain border-l border-border-on-dark bg-ink p-0 text-text-on-dark backdrop:bg-ink-strong/70"
    >
      <div className="flex min-h-full flex-col gap-8 px-6 py-6 sm:px-10 sm:py-8">
        <div className="flex items-start justify-between gap-6">
          <h2 id={ids.title} ref={readyRef} tabIndex={-1} className="focus:outline-none font-display text-[clamp(28px,4vw,40px)] font-extrabold leading-[1.05] tracking-[-0.025em]">
            {status === "sent" ? f.sentTitle : status === "failed" ? f.failedTitle : status === "mail" ? f.readyTitle : f.title}
          </h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label={f.close}
            className="-mr-2 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xs text-text-muted-on-dark transition-colors hover:text-accent"
          >
            <Icon name="close" className="size-6" />
          </button>
        </div>

        {status === "sent" ? (
          <p className="text-[17px] leading-[160%] text-text-muted-on-dark">{f.sentText}</p>
        ) : ready ? (
          <div className="flex flex-col gap-6">
            <p className="text-[17px] leading-[160%] text-text-muted-on-dark">{status === "failed" ? f.failedText : f.readyText}</p>
            <p className="font-mono text-[15px] text-text-on-dark select-all">{site.email}</p>
            <div className="rounded-xs border border-border-on-dark bg-ink-strong p-4 text-[15px] leading-[160%]">
              <p className="font-semibold">{subject}</p>
              <p className="mt-2 whitespace-pre-line text-text-muted-on-dark">{body}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => copy("message")}
                className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 rounded-xs bg-accent px-6 text-[16px] font-semibold text-on-accent transition-colors hover:bg-[#ff8a3d]"
              >
                <Icon name={copied === "message" ? "check" : "copy"} className="size-[18px]" />
                {copied === "message" ? t.copied : f.copyMessage}
              </button>
              <button
                type="button"
                onClick={() => {
                  setStatus("form");
                  requestAnimationFrame(() => messageRef.current?.focus());
                }}
                className="inline-flex min-h-[52px] cursor-pointer items-center rounded-xs border border-border-on-dark px-6 text-[16px] font-semibold transition-colors hover:border-text-muted-on-dark"
              >
                {f.edit}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-7">
            <p className="-mt-3 text-[17px] leading-[160%] text-text-muted-on-dark">{canSend ? f.leadSend : f.lead}</p>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 text-[14px] font-semibold">{f.topic}</legend>
              <div className="flex flex-wrap gap-2">
                {t.topics.map((tp, i) => (
                  <label
                    key={tp.subject}
                    className="cursor-pointer rounded-xs border border-border-on-dark px-4 py-2.5 text-[15px] font-semibold transition-colors hover:border-text-muted-on-dark has-[:checked]:border-accent has-[:checked]:bg-accent has-[:checked]:text-on-accent has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
                  >
                    <input type="radio" name="temat" className="sr-only" checked={topic === i} onChange={() => setTopic(i)} />
                    {tp.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col gap-2">
              <label htmlFor={ids.message} className="text-[14px] font-semibold">
                {isProject ? f.process : f.message}
              </label>
              <textarea
                ref={messageRef}
                id={ids.message}
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (error === "message") setError(null);
                }}
                placeholder={t.topics[topic].hint}
                aria-invalid={error === "message"}
                aria-describedby={error === "message" ? ids.error : undefined}
                className={`${field} min-h-[120px] resize-y leading-[150%]`}
              />
              {error === "message" && (
                <p id={ids.error} className="text-[14px] font-semibold text-accent">
                  {f.empty}
                </p>
              )}
            </div>

            {isProject && (
              <div className="flex flex-col gap-2">
                <label htmlFor={ids.programs} className="text-[14px] font-semibold">
                  {f.programs}
                </label>
                <input id={ids.programs} type="text" placeholder={f.programsHint} value={programs} onChange={(e) => setPrograms(e.target.value)} className={field} />
              </div>
            )}

            {canSend && (
              <div className="flex flex-col gap-2">
                <label htmlFor={ids.reply} className="text-[14px] font-semibold">
                  {f.contact}
                </label>
                <input
                  ref={replyRef}
                  id={ids.reply}
                  type="text"
                  autoComplete="email"
                  value={reply}
                  onChange={(e) => {
                    setReply(e.target.value);
                    if (error === "reply") setError(null);
                  }}
                  aria-required="true"
                  aria-invalid={error === "reply"}
                  aria-describedby={error === "reply" ? ids.replyError : undefined}
                  className={field}
                />
                {error === "reply" && (
                  <p id={ids.replyError} className="text-[14px] font-semibold text-accent">
                    {f.contactEmpty}
                  </p>
                )}
                {/* Pułapka na boty: człowiek tego pola nie widzi. */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} className="absolute -left-[9999px] size-px opacity-0" />
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label htmlFor={ids.name} className="text-[14px] font-semibold">
                {f.name}
              </label>
              <input id={ids.name} type="text" autoComplete="organization" value={name} onChange={(e) => setName(e.target.value)} className={field} />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group inline-flex min-h-[56px] cursor-pointer items-center justify-center gap-3 self-start rounded-xs bg-accent px-7 text-[16px] font-semibold text-on-accent transition-[background-color,transform] duration-200 hover:bg-[#ff8a3d] active:scale-[0.98] disabled:cursor-default disabled:opacity-60"
            >
              {status === "sending" ? f.sending : canSend ? f.send : f.submit}
              <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <p className="-mt-2 text-[14px] leading-[155%] text-text-muted-on-dark">
              {canSend ? `${f.privacySend} ${site.email}` : f.privacyMail}
            </p>
            {canSend && (
              <button type="button" onClick={() => hasMessage() && openMail()} className="-mt-4 inline-flex min-h-[44px] cursor-pointer items-center self-start text-[15px] font-semibold underline underline-offset-4 transition-colors hover:text-accent">
                {f.mailInstead}
              </button>
            )}
          </form>
        )}

        <div className="mt-auto flex flex-col gap-3 border-t border-border-on-dark pt-6">
          <p className="text-[14px] font-semibold text-text-muted-on-dark">{f.or}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-semibold">
            <button type="button" onClick={() => copy("email")} className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 transition-colors hover:text-accent">
              <Icon name={copied === "email" ? "check" : "copy"} className="size-[18px] text-text-muted-on-dark" />
              {copied === "email" ? t.copied : t.copy}
            </button>
            {profiles.map((p) => (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-accent">
                {p.icon && <Icon name={p.icon} className="size-[18px]" />}
                {p.name}
                <Arrow dir="up-right" />
              </a>
            ))}
          </div>
          <p aria-live="polite" className="sr-only">
            {copied ? t.copied : ""}
          </p>
        </div>
      </div>
    </dialog>
  );
}
