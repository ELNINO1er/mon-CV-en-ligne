import { siteUrl } from "@/lib/utils";
import { profile, socialLinks } from "@/data/profile";

export const entityIds = {
  person: siteUrl + "/#romaric",
  organization: siteUrl + "/#rorodev",
  website: siteUrl + "/#website",
};

export const identityGraph = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": entityIds.website, name: "RORO DEV", alternateName: "Portfolio de Romaric Bombade", url: siteUrl + "/", publisher: { "@id": entityIds.organization }, inLanguage: ["fr", "en"] },
    { "@type": "Organization", "@id": entityIds.organization, name: "RORO DEV", url: siteUrl + "/", logo: siteUrl + "/brand/rorodev.png", founder: { "@id": entityIds.person }, areaServed: { "@type": "Country", name: "Côte d’Ivoire" }, sameAs: socialLinks.filter((link) => link.brand).map((link) => link.url) },
    { "@type": "Person", "@id": entityIds.person, name: profile.name, jobTitle: "Développeur full stack", url: siteUrl + "/", image: siteUrl + "/img/romaric-profil.png", address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" }, sameAs: [profile.linkedin, profile.github] },
  ],
};

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
