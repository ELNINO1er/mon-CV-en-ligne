"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { shotByFile } from "@/data/showcase";
import { profile, socialLinks } from "@/data/profile";
import { useI18n } from "@/i18n/I18nProvider";
import { useEnhancedMotion } from "@/lib/use-enhanced-motion";

const thumbs = [
  ["festion-resto", "desktop-2"],
  ["catalogue-ci", "desktop"],
  ["asbine", "mobile-chat"],
  ["kic", "desktop-2"],
  ["alymero", "mobile"],
  ["scmc", "desktop-2"],
  ["catalogue-ci", "mobile-catalogue"],
  ["nova", "desktop-1"],
  ["festion-resto", "desktop-3"],
  ["mh-tech-consulting", "desktop-3"],
  ["scmc", "desktop-3"],
  ["leconomiste", "mobile"],
] as const;

const copy = {
  fr: {
    title: "Construisons quelque chose d’utile ensemble",
    text: "Un site, une application métier, un SaaS ou une mission de maintenance : décrivez votre besoin, je vous réponds par e-mail.",
    name: "Votre nom",
    email: "Votre e-mail",
    type: "Votre projet",
    message: "Votre message",
    send: "Me contacter",
    sending: "Envoi…",
    sent: "Message envoyé. Merci, je vous répondrai par e-mail.",
    error: "L’envoi a échoué. Écrivez-moi directement par e-mail ou sur WhatsApp.",
  },
  en: {
    title: "Let’s build something useful together",
    text: "A website, a business application, a SaaS or a maintenance mission: describe what you need and I will reply by email.",
    name: "Your name",
    email: "Your email",
    type: "Your project",
    message: "Your message",
    send: "Contact me",
    sending: "Sending…",
    sent: "Message sent. Thank you, I will reply by email.",
    error: "Sending failed. Please write to me directly by email or on WhatsApp.",
  },
} as const;

/** Colonne du damier : une case image, une case vide, en alternance. */
function Column({ images, shifted }: { images: string[]; shifted?: boolean }) {
  return (
    <ul className={shifted ? "pt-[100%]" : undefined}>
      {images.map((src) => (
        <li key={src} className="pb-[100%]">
          <span className="relative block aspect-square w-full overflow-hidden bg-[#303030]">
            <Image src={src} alt="" fill sizes="220px" className="object-cover object-left-top" />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** 24–31 s : bloc sombre, formulaire sobre à gauche, mosaïque en damier à droite. */
export function ContactChapter({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const { t, locale } = useI18n();
  const c = copy[locale];
  const Heading = headingAs;
  const ref = useRef<HTMLElement>(null);
  const enhanced = useEnhancedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], ["4%", "-10%"]);
  const yB = useTransform(scrollYProgress, [0, 1], ["-10%", "6%"]);
  const [type, setType] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // Vignettes issues des captures réelles, réparties sur les trois colonnes du damier.
  const pool = thumbs.flatMap(([slug, file]) => shotByFile(slug, file)?.src ?? []);
  const column = (n: number) => pool.filter((_, i) => i % 3 === n);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          type: t.contact.types[type],
          website: data.get("website"),
        }),
      });
      if (!response.ok) throw new Error("Send failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const field =
    "stone-focus w-full border border-ink-fg/35 bg-transparent px-3.5 py-3 text-[0.8rem] text-ink-fg placeholder:text-ink-fg/50 outline-none transition-colors focus:border-ink-fg";

  return (
    <section ref={ref} id="contact" aria-label="Contact" className="relative scroll-mt-16 overflow-hidden bg-ink text-ink-fg">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-[clamp(1.25rem,4vw,2.5rem)] py-24 md:grid-cols-[minmax(0,0.46fr)_minmax(0,0.54fr)] md:gap-20 md:py-40">
        <div className="md:pl-[10%]">
          <Heading className="max-w-[14ch] font-display text-[clamp(2.1rem,3.6vw,3.4rem)] uppercase leading-[1.08]">{c.title}</Heading>
          <p className="mt-5 max-w-[40ch] text-[0.7rem] leading-relaxed text-ink-fg/80">{c.text}</p>

          <form onSubmit={submit} className="mt-8 max-w-[28rem] space-y-3">
            <div hidden aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label className="block">
              <span className="sr-only">{c.name}</span>
              <input name="name" required maxLength={100} autoComplete="name" placeholder={c.name} className={field} />
            </label>
            <label className="block">
              <span className="sr-only">{c.email}</span>
              <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder={c.email} className={field} />
            </label>
            <label className="block">
              <span className="sr-only">{c.type}</span>
              <select value={type} onChange={(e) => setType(Number(e.target.value))} className={`${field} appearance-none`} aria-label={c.type}>
                {t.contact.types.map((label, i) => (
                  <option key={label} value={i} className="text-black">
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="sr-only">{c.message}</span>
              <textarea name="message" required minLength={10} maxLength={5000} rows={5} placeholder={c.message} className={`${field} resize-none`} />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p role="status" aria-live="polite" className="max-w-[18rem] text-[0.7rem] text-ink-fg/75">
                {status === "sent" ? c.sent : status === "error" ? c.error : ""}
              </p>
              <button
                type="submit"
                disabled={status === "sending"}
                className="stone-focus ed-link bg-ink-fg px-6 text-ink transition-opacity hover:opacity-85 disabled:opacity-50"
              >
                {status === "sending" ? c.sending : c.send}
                <span aria-hidden="true">›</span>
              </button>
            </div>
          </form>

          <p className="mt-10 flex flex-wrap gap-x-6 gap-y-1 text-[0.7rem] text-ink-fg/70">
            <a href={`mailto:${profile.email}`} className="stone-focus min-h-6 hover:text-ink-fg">
              {profile.email}
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="stone-focus min-h-6 hover:text-ink-fg">
              WhatsApp
            </a>
            {socialLinks.map(({ label, url }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="stone-focus min-h-8 hover:text-ink-fg">{label}</a>
            ))}
          </p>
        </div>

        {/* Damier de vignettes (décoratif) : il dépasse du bloc et dérive pendant le défilement */}
        <div aria-hidden="true" className="relative hidden md:block">
          <div className="absolute inset-x-0 -top-[22rem] grid grid-cols-3">
            <motion.div style={enhanced ? { y: yA } : undefined}>
              <Column images={column(0)} />
            </motion.div>
            <motion.div style={enhanced ? { y: yB } : undefined}>
              <Column images={column(1)} shifted />
            </motion.div>
            <motion.div style={enhanced ? { y: yA } : undefined}>
              <Column images={column(2)} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
