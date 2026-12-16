import { l, type L } from "@/i18n/config";
import { getProject, type Project } from "@/data/projects";

/**
 * Captures réelles des projets. Un fichier n'est référencé ici que s'il existe dans public/work/<dossier>/
 * et qu'il a été vérifié (pas de donnée client, pas d'écran inventé).
 * `demo: true` : capture faite sur une démo ou une installation locale avec des données fictives.
 */
export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: L;
  /** Ce que l'écran montre, en une phrase. */
  caption: L;
  demo?: boolean;
  /** Format téléphone (portrait) : cadré différemment. */
  phone?: boolean;
};

export const shots: Record<string, Shot[]> = {
  "catalogue-ci": [
    {
      src: "/work/catalogue-ci/desktop-commandes.jpg",
      width: 1440,
      height: 900,
      alt: l("CatalogueCI : les commandes reçues par le commerçant", "CatalogueCI: orders received by the shop owner"),
      caption: l("Les commandes reçues par le commerçant", "Orders received by the shop owner"),
      demo: true,
    },
    {
      src: "/work/catalogue-ci/desktop-catalogue.jpg",
      width: 1440,
      height: 900,
      alt: l("CatalogueCI : le catalogue public de la boutique", "CatalogueCI: the shop’s public catalogue"),
      caption: l("Le catalogue public de la boutique", "The shop’s public catalogue"),
      demo: true,
    },
    {
      src: "/work/catalogue-ci/mobile-variante.jpg",
      width: 780,
      height: 1688,
      alt: l("CatalogueCI : le choix de la taille et de la couleur", "CatalogueCI: choosing the size and colour"),
      caption: l("Le choix de la taille et de la couleur", "Choosing the size and colour"),
      demo: true,
      phone: true,
    },
    {
      src: "/work/catalogue-ci/mobile-commande.jpg",
      width: 780,
      height: 1688,
      alt: l("CatalogueCI : la commande enregistrée, avant le message WhatsApp", "CatalogueCI: the saved order, before the WhatsApp message"),
      caption: l("La commande enregistrée, avant le message WhatsApp", "The saved order, before the WhatsApp message"),
      demo: true,
      phone: true,
    },
    {
      src: "/work/catalogue-ci/mobile-catalogue.jpg",
      width: 780,
      height: 1688,
      alt: l("CatalogueCI : le catalogue sur téléphone", "CatalogueCI: the catalogue on a phone"),
      caption: l("Le catalogue sur téléphone", "The catalogue on a phone"),
      demo: true,
      phone: true,
    },
    {
      src: "/work/catalogue-ci/desktop.jpg",
      width: 1600,
      height: 1000,
      alt: l("CatalogueCI : la page d’accueil en ligne", "CatalogueCI: the live home page"),
      caption: l("La page d’accueil en ligne", "The live home page"),
    },
  ],
  "alymero": [
    {
      src: "/work/alymero/desktop-devis.jpg",
      width: 1440,
      height: 900,
      alt: l("Alymero : le devis préparé pour le prospect", "Alymero: the quote prepared for the prospect"),
      caption: l("Le devis préparé pour le prospect", "The quote prepared for the prospect"),
      demo: true,
    },
    {
      src: "/work/alymero/desktop-prospect.jpg",
      width: 1440,
      height: 900,
      alt: l("Alymero : la fiche du prospect, point de départ du devis", "Alymero: the prospect record the quote starts from"),
      caption: l("La fiche du prospect, point de départ du devis", "The prospect record the quote starts from"),
      demo: true,
    },
    {
      src: "/work/alymero/desktop-dashboard.jpg",
      width: 1440,
      height: 900,
      alt: l("Alymero : le tableau de bord de l’agence", "Alymero: the agency dashboard"),
      caption: l("Le tableau de bord de l’agence", "The agency dashboard"),
      demo: true,
    },
    {
      src: "/work/alymero/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("Alymero : le tableau de bord sur téléphone", "Alymero: the dashboard on a phone"),
      caption: l("Le tableau de bord sur téléphone", "The dashboard on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "nova": [
    {
      src: "/work/nova/desktop-3.jpg",
      width: 1440,
      height: 900,
      alt: l("NOVA : la recherche d’un médecin", "NOVA: finding a doctor"),
      caption: l("La recherche d’un médecin", "Finding a doctor"),
      demo: true,
    },
    {
      src: "/work/nova/desktop-1.jpg",
      width: 1440,
      height: 900,
      alt: l("NOVA : la connexion par code à usage unique", "NOVA: one-time-code sign-in"),
      caption: l("La connexion par code à usage unique", "One-time-code sign-in"),
      demo: true,
    },
    {
      src: "/work/nova/desktop-4.jpg",
      width: 1440,
      height: 900,
      alt: l("NOVA : l’espace pharmacie", "NOVA: the pharmacy area"),
      caption: l("L’espace pharmacie", "The pharmacy area"),
      demo: true,
    },
    {
      src: "/work/nova/desktop-5.jpg",
      width: 1440,
      height: 900,
      alt: l("NOVA : l’espace administration", "NOVA: the admin area"),
      caption: l("L’espace administration", "The admin area"),
      demo: true,
    },
  ],
  "asbine": [
    {
      src: "/work/asbine/desktop-chat.jpg",
      width: 1440,
      height: 1100,
      alt: l("Asbine : le chat côté visiteur", "Asbine: the visitor’s chat"),
      caption: l("Le chat côté visiteur", "The visitor’s chat"),
      demo: true,
    },
    {
      src: "/work/asbine/desktop-reprise.jpg",
      width: 1440,
      height: 1386,
      alt: l("Asbine : la question transmise à l’équipe", "Asbine: the question handed to the team"),
      caption: l("La question transmise à l’équipe", "The question handed to the team"),
      demo: true,
    },
    {
      src: "/work/asbine/desktop-equipe.jpg",
      width: 1440,
      height: 1641,
      alt: l("Asbine : l’équipe retrouve le même fil et prend la main", "Asbine: the team opens the same thread and takes over"),
      caption: l("L’équipe retrouve le même fil et prend la main", "The team opens the same thread and takes over"),
      demo: true,
    },
    {
      src: "/work/asbine/mobile-chat.jpg",
      width: 780,
      height: 1688,
      alt: l("Asbine : le chat sur téléphone", "Asbine: the chat on a phone"),
      caption: l("Le chat sur téléphone", "The chat on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "festion-resto": [
    {
      src: "/work/festion-resto/desktop.jpg",
      width: 1600,
      height: 1000,
      alt: l("Festion Resto : l’accueil du restaurant de démonstration", "Festion Resto: the demo restaurant’s home page"),
      caption: l("L’accueil du restaurant de démonstration", "The demo restaurant’s home page"),
      demo: true,
    },
    {
      src: "/work/festion-resto/desktop-2.jpg",
      width: 1600,
      height: 1000,
      alt: l("Festion Resto : le menu du restaurant", "Festion Resto: the restaurant menu"),
      caption: l("Le menu du restaurant", "The restaurant menu"),
      demo: true,
    },
    {
      src: "/work/festion-resto/desktop-3.jpg",
      width: 1600,
      height: 1000,
      alt: l("Festion Resto : un plat et ses options", "Festion Resto: a dish and its options"),
      caption: l("Un plat et ses options", "A dish and its options"),
      demo: true,
    },
    {
      src: "/work/festion-resto/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("Festion Resto : l’accueil sur téléphone", "Festion Resto: the home page on a phone"),
      caption: l("L’accueil sur téléphone", "The home page on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "scmc": [
    {
      src: "/work/scmc/desktop.jpg",
      width: 1600,
      height: 1000,
      alt: l("SCMC : la page d’accueil de la boutique", "SCMC: the store’s home page"),
      caption: l("La page d’accueil de la boutique", "The store’s home page"),
    },
    {
      src: "/work/scmc/desktop-3.jpg",
      width: 1600,
      height: 1000,
      alt: l("SCMC : les produits et leurs filtres", "SCMC: the products and their filters"),
      caption: l("Les produits et leurs filtres", "The products and their filters"),
    },
    {
      src: "/work/scmc/desktop-2.jpg",
      width: 1600,
      height: 1000,
      alt: l("SCMC : les gammes de produits", "SCMC: the product ranges"),
      caption: l("Les gammes de produits", "The product ranges"),
    },
    {
      src: "/work/scmc/mobile-2.jpg",
      width: 780,
      height: 1688,
      alt: l("SCMC : la boutique sur téléphone", "SCMC: the store on a phone"),
      caption: l("La boutique sur téléphone", "The store on a phone"),
      phone: true,
    },
  ],
  "kic": [
    {
      src: "/work/kic/desktop.jpg",
      width: 1600,
      height: 1000,
      alt: l("KIC : la page d’accueil de la boutique", "KIC: the store’s home page"),
      caption: l("La page d’accueil de la boutique", "The store’s home page"),
    },
    {
      src: "/work/kic/desktop-2.jpg",
      width: 1600,
      height: 1000,
      alt: l("KIC : les produits et leurs prix", "KIC: the products and their prices"),
      caption: l("Les produits et leurs prix", "The products and their prices"),
    },
    {
      src: "/work/kic/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("KIC : la boutique sur téléphone", "KIC: the store on a phone"),
      caption: l("La boutique sur téléphone", "The store on a phone"),
      phone: true,
    },
  ],
  "leconomiste": [
    {
      src: "/work/leconomiste/desktop.jpg",
      width: 1600,
      height: 1000,
      alt: l("L’Économiste : la page d’accueil du journal", "L’Économiste: the newspaper’s home page"),
      caption: l("La page d’accueil du journal", "The newspaper’s home page"),
    },
    {
      src: "/work/leconomiste/desktop-2.jpg",
      width: 1600,
      height: 1000,
      alt: l("L’Économiste : les articles les plus lus", "L’Économiste: the most-read articles"),
      caption: l("Les articles les plus lus", "The most-read articles"),
    },
    {
      src: "/work/leconomiste/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("L’Économiste : le journal sur téléphone", "L’Économiste: the newspaper on a phone"),
      caption: l("Le journal sur téléphone", "The newspaper on a phone"),
      phone: true,
    },
  ],
  "mh-tech-consulting": [
    {
      src: "/work/mh-tech-consulting/desktop.jpg",
      width: 1600,
      height: 1000,
      alt: l("MH Tech Consulting : la page d’accueil du site", "MH Tech Consulting: the site’s home page"),
      caption: l("La page d’accueil du site", "The site’s home page"),
    },
    {
      src: "/work/mh-tech-consulting/desktop-3.jpg",
      width: 1600,
      height: 1000,
      alt: l("MH Tech Consulting : les domaines d’expertise", "MH Tech Consulting: the areas of expertise"),
      caption: l("Les domaines d’expertise", "The areas of expertise"),
    },
    {
      src: "/work/mh-tech-consulting/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("MH Tech Consulting : le site sur téléphone", "MH Tech Consulting: the site on a phone"),
      caption: l("Le site sur téléphone", "The site on a phone"),
      phone: true,
    },
  ],
  "qr-resto": [
    {
      src: "/work/qr-resto/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("QR Resto : les commandes en cours, côté restaurant", "QR Resto: orders in progress, on the restaurant side"),
      caption: l("Les commandes en cours, côté restaurant", "Orders in progress, on the restaurant side"),
      demo: true,
    },
    {
      src: "/work/qr-resto/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("QR Resto : le menu de la table 5, sur téléphone", "QR Resto: the menu for table 5, on a phone"),
      caption: l("Le menu de la table 5, sur téléphone", "The menu for table 5, on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "gbg": [
    {
      src: "/work/gbg/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("GBG : la page d’accueil du groupe", "GBG: the group’s home page"),
      caption: l("La page d’accueil du groupe", "The group’s home page"),
    },
    {
      src: "/work/gbg/desktop-2.jpg",
      width: 1440,
      height: 900,
      alt: l("GBG : les sociétés du groupe", "GBG: the group’s companies"),
      caption: l("Les sociétés du groupe", "The group’s companies"),
    },
    {
      src: "/work/gbg/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("GBG : l’accueil sur téléphone", "GBG: the home page on a phone"),
      caption: l("L’accueil sur téléphone", "The home page on a phone"),
      phone: true,
    },
  ],
  "noces": [
    {
      src: "/work/noces/desktop-2.jpg",
      width: 1440,
      height: 900,
      alt: l("Noces : le suivi des réponses des invités", "Noces: tracking guest replies"),
      caption: l("Le suivi des réponses des invités", "Tracking guest replies"),
      demo: true,
    },
    {
      src: "/work/noces/desktop-3.jpg",
      width: 1440,
      height: 900,
      alt: l("Noces : le plan de tables", "Noces: the seating plan"),
      caption: l("Le plan de tables", "The seating plan"),
      demo: true,
    },
    {
      src: "/work/noces/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("Noces : l’invitation personnalisée", "Noces: the personalised invitation"),
      caption: l("L’invitation personnalisée", "The personalised invitation"),
      demo: true,
    },
    {
      src: "/work/noces/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("Noces : l’invitation sur téléphone", "Noces: the invitation on a phone"),
      caption: l("L’invitation sur téléphone", "The invitation on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "gym-management": [
    {
      src: "/work/gym-management/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("Gym Management : le tableau de bord de la salle", "Gym Management: the gym dashboard"),
      caption: l("Le tableau de bord de la salle", "The gym dashboard"),
      demo: true,
    },
    {
      src: "/work/gym-management/desktop-2.jpg",
      width: 1440,
      height: 900,
      alt: l("Gym Management : la gestion des membres", "Gym Management: member management"),
      caption: l("La gestion des membres", "Member management"),
      demo: true,
    },
    {
      src: "/work/gym-management/desktop-3.jpg",
      width: 1440,
      height: 900,
      alt: l("Gym Management : les formules d’abonnement", "Gym Management: the subscription plans"),
      caption: l("Les formules d’abonnement", "The subscription plans"),
      demo: true,
    },
  ],
  "la-route-des-vins": [
    {
      src: "/work/la-route-des-vins/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("La Route des Vins : une bouteille mise en avant", "La Route des Vins: a featured bottle"),
      caption: l("Une bouteille mise en avant", "A featured bottle"),
      demo: true,
    },
    {
      src: "/work/la-route-des-vins/desktop-2.jpg",
      width: 1440,
      height: 900,
      alt: l("La Route des Vins : le catalogue de la cave", "La Route des Vins: the wine catalogue"),
      caption: l("Le catalogue de la cave", "The wine catalogue"),
      demo: true,
    },
    {
      src: "/work/la-route-des-vins/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("La Route des Vins : le catalogue sur téléphone", "La Route des Vins: the catalogue on a phone"),
      caption: l("Le catalogue sur téléphone", "The catalogue on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "berakah-events": [
    {
      src: "/work/berakah-events/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("Berakah Events : l’accueil de la proposition", "Berakah Events: the proposal’s home page"),
      caption: l("L’accueil de la proposition", "The proposal’s home page"),
      demo: true,
    },
    {
      src: "/work/berakah-events/desktop-2.jpg",
      width: 1440,
      height: 900,
      alt: l("Berakah Events : les formules par nombre d’invités", "Berakah Events: packages by number of guests"),
      caption: l("Les formules par nombre d’invités", "Packages by number of guests"),
      demo: true,
    },
    {
      src: "/work/berakah-events/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("Berakah Events : l’accueil sur téléphone", "Berakah Events: the home page on a phone"),
      caption: l("L’accueil sur téléphone", "The home page on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "polestar-3": [
    {
      src: "/work/polestar-3/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("Polestar 3 : l’ouverture de la démo non officielle", "Polestar 3: the opening of the unofficial demo"),
      caption: l("L’ouverture de la démo non officielle", "The opening of the unofficial demo"),
      demo: true,
    },
    {
      src: "/work/polestar-3/desktop-2.jpg",
      width: 1440,
      height: 900,
      alt: l("Polestar 3 : le choix de la couleur et des jantes", "Polestar 3: choosing the colour and wheels"),
      caption: l("Le choix de la couleur et des jantes", "Choosing the colour and wheels"),
      demo: true,
    },
    {
      src: "/work/polestar-3/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("Polestar 3 : l’ouverture sur téléphone", "Polestar 3: the opening on a phone"),
      caption: l("L’ouverture sur téléphone", "The opening on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "vellara": [
    {
      src: "/work/vellara/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("Vellara Pharma : l’accueil du prototype", "Vellara Pharma: the prototype’s home page"),
      caption: l("L’accueil du prototype", "The prototype’s home page"),
      demo: true,
    },
    {
      src: "/work/vellara/desktop-2.jpg",
      width: 1440,
      height: 900,
      alt: l("Vellara Pharma : le catalogue et ses filtres", "Vellara Pharma: the catalogue and its filters"),
      caption: l("Le catalogue et ses filtres", "The catalogue and its filters"),
      demo: true,
    },
    {
      src: "/work/vellara/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("Vellara Pharma : l’accueil sur téléphone", "Vellara Pharma: the home page on a phone"),
      caption: l("L’accueil sur téléphone", "The home page on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "akwaba": [
    {
      src: "/work/akwaba/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("Akwaba : la recherche d’une résidence", "Akwaba: searching for a residence"),
      caption: l("La recherche d’une résidence", "Searching for a residence"),
      demo: true,
    },
    {
      src: "/work/akwaba/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("Akwaba : la recherche sur téléphone", "Akwaba: the search on a phone"),
      caption: l("La recherche sur téléphone", "The search on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "ivora": [
    {
      src: "/work/ivora/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("IVORA : l’ouverture du site", "IVORA: the site’s opening"),
      caption: l("L’ouverture du site", "The site’s opening"),
      demo: true,
    },
    {
      src: "/work/ivora/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("IVORA : l’ouverture sur téléphone", "IVORA: the opening on a phone"),
      caption: l("L’ouverture sur téléphone", "The opening on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "volta": [
    {
      src: "/work/volta/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("VOLTA : l’ouverture du site", "VOLTA: the site’s opening"),
      caption: l("L’ouverture du site", "The site’s opening"),
      demo: true,
    },
    {
      src: "/work/volta/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("VOLTA : l’ouverture sur téléphone", "VOLTA: the opening on a phone"),
      caption: l("L’ouverture sur téléphone", "The opening on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "eburnea": [
    {
      src: "/work/eburnea/desktop.jpg",
      width: 1440,
      height: 900,
      alt: l("Eburnéa : l’accueil de l’agence fictive", "Eburnéa: the fictional agency’s home page"),
      caption: l("L’accueil de l’agence fictive", "The fictional agency’s home page"),
      demo: true,
    },
    {
      src: "/work/eburnea/mobile.jpg",
      width: 780,
      height: 1688,
      alt: l("Eburnéa : l’accueil sur téléphone", "Eburnéa: the home page on a phone"),
      caption: l("L’accueil sur téléphone", "The home page on a phone"),
      demo: true,
      phone: true,
    },
  ],
  "briar": [
    {
      src: "/work/briar/desktop.jpg",
      width: 1280,
      height: 720,
      alt: l("Briar : l’entrée de la page, centrée sur les équipes terrain", "Briar: the page opening, focused on field teams"),
      caption: l("L’entrée de la page, centrée sur les équipes terrain", "The page opening, focused on field teams"),
    },
    {
      src: "/work/briar/desktop-2.jpg",
      width: 1280,
      height: 720,
      alt: l("Briar : les métiers concernés", "Briar: the trades covered"),
      caption: l("Les métiers concernés", "The trades covered"),
    },
    {
      src: "/work/briar/desktop-3.jpg",
      width: 1280,
      height: 720,
      alt: l("Briar : les avantages présentés", "Briar: the benefits presented"),
      caption: l("Les avantages présentés", "The benefits presented"),
    },
    {
      src: "/work/briar/desktop-4.jpg",
      width: 1280,
      height: 720,
      alt: l("Briar : les usages envisagés", "Briar: the planned uses"),
      caption: l("Les usages envisagés", "The planned uses"),
    },
  ],
};

export const getShots = (slug: string): Shot[] => shots[slug] ?? [];
export const heroShot = (slug: string): Shot | undefined => getShots(slug).find((s) => !s.phone) ?? getShots(slug)[0];

/** Projets sans capture publiable : l'écran précis qu'il faudrait fournir. */
export const neededShot: Record<string, L> = {
  success: l("écran autorisé par OM Consulting Group, sans donnée interne", "screen cleared by OM Consulting Group, with no internal data"),
  delta: l("écran autorisé par OM Consulting Group, sans donnée interne", "screen cleared by OM Consulting Group, with no internal data"),
  work: l("page d’accueil avec des articles de démonstration", "home page with demo articles"),
};

/** Qui a fait quoi : une réalisation chez OM ou pour un client n'est pas un produit RORO DEV. */
export type Origin = "product" | "om" | "client" | "demo" | "other";

const OM = new Set(["success", "delta"]);
const OTHER = new Set(["leconomiste", "mh-tech-consulting", "work", "briar"]);

export function originOf(project: Project): Origin {
  if (project.status === "demo" || project.status === "proposal") return "demo";
  if (OM.has(project.slug) || project.tags?.includes("professionalProject")) return "om";
  if (project.tags?.includes("clientProject")) return "client";
  if (OTHER.has(project.slug)) return "other";
  return "product";
}

export const originLabel: Record<Origin, L> = {
  product: l("Produit RORO DEV", "RORO DEV product"),
  om: l("Travail chez OM Consulting Group", "Work at OM Consulting Group"),
  client: l("Réalisation professionnelle", "Professional work"),
  demo: l("Démonstration RORO DEV", "RORO DEV demo"),
  other: l("Autre réalisation", "Other work"),
};

/** Projets phares de l'accueil, dans l'ordre demandé. */
export const homePanels = ["catalogue-ci", "alymero", "nova", "asbine"] as const;

/** Captures de la mosaïque : [projet, fichier]. Festion Resto ouvre la galerie, distinct de QR Resto. */
export const mosaicTiles = [
  ["festion-resto", "desktop"],
  ["catalogue-ci", "desktop-catalogue"],
  ["catalogue-ci", "mobile-commande"],
  ["festion-resto", "mobile"],
  ["alymero", "desktop-dashboard"],
  ["nova", "desktop-3"],
  ["scmc", "desktop"],
  ["kic", "desktop"],
  ["asbine", "desktop-chat"],
  ["leconomiste", "desktop"],
  ["mh-tech-consulting", "desktop"],
] as const;


/** Panneaux qui racontent un parcours en plusieurs écrans de téléphone plutôt qu'un seul écran large. */
export const panelShots: Record<string, string[]> = {
  "catalogue-ci": ["mobile-catalogue", "mobile-variante", "mobile-commande"],
};

export const shotByFile = (slug: string, file: string): Shot | undefined => getShots(slug).find((s) => s.src.endsWith(`/${file}.jpg`));

export const getPanelProject = (slug: string) => getProject(slug);

export const heroTags = [l("Sites web", "Websites"), l("Applications métiers", "Business apps"), l("SaaS"), l("Maintenance", "Maintenance")];

export type HomeService = {
  key: string;
  title: L;
  text: L;
  points: L[];
  /** Projet dont une capture réelle illustre l'offre. */
  shotOf: string;
  shotIndex?: number;
};

export const homeServices: HomeService[] = [
  {
    key: "web",
    title: l("Sites web", "Websites"),
    text: l(
      "Un site clair qui présente votre activité, se lit bien sur téléphone et reçoit les messages de vos clients.",
      "A clear site that presents your business, reads well on a phone and receives your customers’ messages."
    ),
    points: [l("Site vitrine ou boutique", "Showcase site or shop"), l("Formulaire de contact", "Contact form"), l("Mise en ligne", "Launch")],
    shotOf: "scmc",
  },
  {
    key: "apps",
    title: l("Applications métiers", "Business applications"),
    text: l(
      "Des outils sur mesure pour suivre les commandes, les clients, les devis ou les rendez-vous, avec des rôles et des tableaux de bord.",
      "Tailor-made tools to track orders, customers, quotes or appointments, with roles and dashboards."
    ),
    points: [l("Commandes et clients", "Orders and customers"), l("Rôles et accès", "Roles and access"), l("Tableaux de bord", "Dashboards")],
    shotOf: "catalogue-ci",
  },
  {
    key: "saas",
    title: l("SaaS", "SaaS"),
    text: l(
      "Des produits utilisés par plusieurs entreprises, chacune avec ses données : comptes, abonnements, API et espace d’administration.",
      "Products used by several companies, each with its own data: accounts, subscriptions, API and an admin area."
    ),
    points: [l("Multi-entreprises", "Multi-company"), l("API", "API"), l("Administration", "Administration")],
    shotOf: "alymero",
  },
  {
    key: "maintenance",
    title: l("Maintenance et intégrations", "Maintenance and integrations"),
    text: l(
      "Évolutions, corrections d’anomalies et connexions entre outils sur des applications déjà en service.",
      "Feature work, bug fixes and connections between tools on applications already in service."
    ),
    points: [l("Évolutions", "New features"), l("Corrections", "Bug fixes"), l("Intégrations d’API", "API integrations")],
    shotOf: "asbine",
  },
];
