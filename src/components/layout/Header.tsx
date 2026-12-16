"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navItems } from "@/data/profile";
import { localePath, locales, stripLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { getLenis } from "@/components/providers/SmoothScroll";
import { cn, EASE } from "@/lib/utils";

/** Sections de l'accueil qui allument le lien correspondant de la navigation. */
const sectionToHref: Record<string, string> = { projets: "/projects", services: "/services", experience: "/experience" };
/** Même ordre que les sections de l'accueil. */
const mainNav = (["work", "services", "experience", "about"] as const).map((key) => navItems.find((i) => i.key === key)!);

/** Navigation fine, fixe, sur fond pierre translucide — dans l'esprit de la référence. */
export function Header() {
  const { t, href, locale } = useI18n();
  const pathname = usePathname();
  const path = stripLocale(pathname);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Sur l'accueil, la section visible allume son lien (comme « SERVICE » dans la référence).
  useEffect(() => {
    if (path !== "/") return;
    const ids = Object.keys(sectionToHref);
    const nodes = ids.map((id) => document.getElementById(id)).filter((n): n is HTMLElement => !!n);
    if (!nodes.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setSection(e.target.id);
          else setSection((cur) => (cur === e.target.id ? null : cur));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (p: string) =>
    p === "/"
      ? path === "/" && !section
      : path === p || path.startsWith(`${p}/`) || (path === "/" && !!section && sectionToHref[section] === p);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60]">
        <div className="flex h-[var(--head-h)] items-center justify-between gap-4 border-b border-fg/[0.07] bg-[color-mix(in_srgb,var(--bg)_72%,white)]/80 px-[clamp(1.25rem,4vw,2.5rem)] backdrop-blur-md">
          <Link href={href("/")} aria-label={`Romaric Bombade — ${t.nav.home}`} className="stone-focus font-display text-[1.35rem] uppercase leading-none tracking-[0.01em]">
            Roro<span className="text-muted">Dev</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {[{ href: "/", key: "home" as const }, ...mainNav].map((item) => (
              <Link
                key={item.href}
                href={href(item.href)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "stone-focus ed-small transition-colors duration-300",
                  isActive(item.href) ? "font-bold text-fg" : "text-fg/55 hover:text-fg"
                )}
              >
                {t.nav[item.key]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <nav aria-label={t.ui.language} className="hidden items-center gap-2 sm:flex">
              {locales.map((l) => (
                <Link
                  key={l}
                  href={localePath(l, path)}
                  hrefLang={l}
                  lang={l}
                  aria-current={l === locale ? "true" : undefined}
                  className={cn("stone-focus ed-small tracking-[0.18em]", l === locale ? "font-bold text-fg" : "text-fg/45 hover:text-fg")}
                >
                  {l}
                </Link>
              ))}
            </nav>
            <Link href={href("/contact")} className="stone-focus hidden text-[0.6875rem] font-semibold uppercase tracking-[0.42em] md:block">
              {t.nav.contact}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
              className="stone-focus relative grid h-11 w-11 place-items-center md:hidden"
            >
              <span className={cn("absolute h-px w-5 bg-fg transition-transform duration-500 ease-out-expo", open ? "rotate-45" : "-translate-y-[4px]")} />
              <span className={cn("absolute h-px w-5 bg-fg transition-transform duration-500 ease-out-expo", open ? "-rotate-45" : "translate-y-[4px]")} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="fixed inset-0 z-[55] flex flex-col bg-bg px-6 pb-10 pt-24 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[{ href: "/", key: "home" as const }, ...navItems].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ y: 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.12 + i * 0.05, duration: 0.6, ease: EASE }}
                  className="border-b border-line"
                >
                  <Link href={href(item.href)} className="flex min-h-14 items-baseline justify-between py-3 font-display text-4xl uppercase">
                    {t.nav[item.key]}
                    <span className="font-mono text-xs text-dim">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto flex items-center justify-between text-sm">
              <a href="mailto:dromaric58@gmail.com" className="text-fg">
                dromaric58@gmail.com
              </a>
              <nav aria-label={t.ui.language} className="flex gap-4">
                {locales.map((l) => (
                  <Link key={l} href={localePath(l, path)} hrefLang={l} lang={l} className={cn("ed-small tracking-[0.18em]", l === locale ? "font-bold" : "text-muted")}>
                    {l}
                  </Link>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
