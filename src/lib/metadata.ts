import type { Metadata } from "next";
import { dictionaries } from "@/i18n/dictionary";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { siteUrl } from "@/lib/utils";

/** Métadonnées d'une page : titre, description, canonique et hreflang FR/EN */
export function pageMetadata(locale: Locale, path: string, title?: string, description?: string): Metadata {
  const t = dictionaries[locale].meta;
  const canonical = siteUrl + localePath(locale, path);
  const fr = siteUrl + localePath("fr", path);
  const en = siteUrl + localePath("en", path);
  const socialTitle = title ? title + " | RORO DEV" : t.title;
  const image = siteUrl + "/og.jpg";
  return {
    ...(title ? { title } : {}),
    description: description ?? t.description,
    alternates: {
      canonical,
      languages: { fr, en, "x-default": fr },
    },
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      title: socialTitle,
      description: description ?? t.description,
      siteName: "RORO DEV",
      url: canonical,
      images: [{ url: image, width: 1200, height: 630, alt: "Portfolio RORO DEV" }],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description: description ?? t.description, images: [image] },
  };
}

/** Résout le paramètre de langue d'une page (les valeurs invalides sont filtrées par le layout) */
export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  return isLocale(locale) ? locale : "fr";
}
