import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { serviceDetails } from "@/data/service-details";
import { locales, localePath } from "@/i18n/config";
import { siteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/services", "/projects", "/about", "/experience", "/skills", "/contact",
    ...serviceDetails.map(({ slug }) => "/services/" + slug),
    ...projects.map(({ slug }) => "/projects/" + slug),
  ];
  return paths.flatMap((path) => {
    const fr = siteUrl + localePath("fr", path);
    const en = siteUrl + localePath("en", path);
    return locales.map((locale) => ({
      url: locale === "fr" ? fr : en,
      alternates: { languages: { fr, en, "x-default": fr } },
    }));
  });
}
