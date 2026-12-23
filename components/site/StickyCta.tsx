"use client";

import { useEffect, useState } from "react";
import { ContactLink } from "@/components/site/ContactLink";
import { type Lang, localePath } from "@/content/i18n";
import { visuals } from "@/content/visuals";

/** Przycisk na dole ekranu telefonu: po przewinięciu hero, znika przy sekcji kontaktu. */
export function StickyCta({ lang }: { lang: Lang }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => {
      const contact = document.getElementById("kontakt");
      const contactTop = contact ? contact.getBoundingClientRect().top : Infinity;
      setShown(window.scrollY > window.innerHeight && contactTop > window.innerHeight);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div inert={!shown} className={`fixed inset-x-0 bottom-0 z-30 border-t border-border-on-dark bg-ink px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] transition-transform duration-300 motion-reduce:transition-none md:hidden ${shown ? "translate-y-0" : "translate-y-full"}`}>
      <ContactLink href={localePath(lang, "/#kontakt")} topic={0} className="flex min-h-[48px] items-center justify-center rounded-xs bg-accent px-6 text-[16px] font-semibold text-on-accent">
        {visuals[lang].sticky}
      </ContactLink>
    </div>
  );
}
