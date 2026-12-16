"use client";

import Link from "next/link";
import { navItems, profile } from "@/data/profile";
import { useI18n } from "@/i18n/I18nProvider";
import { LocalTime } from "./LocalTime";
import { BackToTop } from "./BackToTop";

/** Pied de page clair : trois colonnes en capitales condensées, comme la référence. */
export function Footer() {
  const { t, tr, href, locale } = useI18n();
  const fr = locale === "fr";
  const cols = [
    {
      title: t.footer.navigate,
      links: [
        { label: t.nav.home, to: href("/") },
        ...navItems.filter((i) => i.key !== "contact").map((i) => ({ label: t.nav[i.key], to: href(i.href) })),
        { label: fr ? "Mon CV (PDF)" : "My CV (PDF)", to: "/docs/cv-romaric-bombade.pdf", file: true },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: profile.email, to: `mailto:${profile.email}` },
        { label: "WhatsApp", to: profile.whatsapp, ext: true },
        { label: profile.phone, to: `tel:${profile.phone.replaceAll(" ", "")}` },
        { label: tr(profile.location), to: href("/contact") },
      ],
    },
    {
      title: t.footer.connect,
      links: [
        { label: "LinkedIn", to: profile.linkedin, ext: true },
        { label: "GitHub", to: profile.github, ext: true },
      ],
    },
  ];

  return (
    <footer className="relative bg-bg px-[clamp(1.25rem,4vw,2.5rem)] pb-8 pt-20 md:pt-28">
      <div className="mx-auto grid max-w-[1320px] gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-4xl uppercase leading-none">
            Roro<span className="text-muted">Dev</span>
          </p>
          <p className="mt-4 max-w-[28ch] text-sm text-muted">{t.footer.built}</p>
          <p className="mt-6 text-xs text-muted">
            <LocalTime /> · {tr(profile.location)}
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <h2 className="font-display text-2xl uppercase leading-none">{col.title}</h2>
            <ul className="mt-5 space-y-1.5 text-[0.8rem] text-muted">
              {col.links.map((link) => (
                <li key={link.label + link.to}>
                  {link.to.startsWith("/") && !("file" in link && link.file) ? (
                    <Link href={link.to} className="inline-flex min-h-8 items-center transition-colors hover:text-fg">
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.to}
                      className="inline-flex min-h-8 items-center transition-colors hover:text-fg"
                      {...("ext" in link && link.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-20 flex max-w-[1320px] items-center justify-between border-t border-line pt-6 text-xs text-dim">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <BackToTop label={t.footer.top} />
      </div>
    </footer>
  );
}
