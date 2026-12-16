import { l, type L } from "@/i18n/config";

export type MockupKind = "dashboard" | "restaurant" | "wedding" | "site" | "store" | "news" | "blueprint";
export type Status = "completed" | "inDevelopment" | "optimization" | "active" | "live" | "demo" | "proposal" | "landing";
export type Tag = "clientProject" | "professionalProject" | "localInstall";
export type Kind = "saas" | "ecommerce" | "platform" | "web";

export type FeatureGroup = { label: L; items: L[] };

export type Project = {
  slug: string;
  name: string;
  kind: Kind;
  category: L;
  tagline: L;
  summary: L;
  accent: string;
  mockup: MockupKind;
  /** Libellés affichés dans le mockup (noms de produits, rubriques…) */
  mockupItems?: string[];
  status: Status;
  tags?: Tag[];
  url?: string;
  note?: L;
  workflow?: { label: L; steps: L[] };
  problem?: L;
  solution?: L;
  role: L[];
  stack?: string[];
  integrations?: { label: L; items: string[] };
  architecture?: { title: L; text: L }[];
  features: FeatureGroup[];
  value?: L;
};

const ROLE = {
  product: l("Conception produit", "Product design"),
  fullstack: l("Développement full-stack", "Full-stack development"),
  saas: l("Architecture SaaS", "SaaS architecture"),
  multitenant: l("Architecture multi-tenant", "Multi-tenant architecture"),
  api: l("Architecture API", "API architecture"),
  web: l("Design & développement web", "Web design & development"),
};

export const projects: Project[] = [
  {
    slug: "catalogue-ci",
    name: "CatalogueCI",
    kind: "ecommerce",
    category: l("Projet personnel · Commerce local", "Personal project · Local commerce"),
    tagline: l("Du choix de l’article à la commande WhatsApp, sans perdre le fil.", "From product selection to WhatsApp, without losing the order."),
    summary: l(
      "Un catalogue mobile pour les boutiques qui vendent sur les réseaux sociaux. Le client choisit ses articles et leurs variantes. La commande est enregistrée dans CatalogueCI avant d’ouvrir WhatsApp avec un récapitulatif.",
      "A mobile catalogue for shops that sell on social networks. The shopper selects products and variants. CatalogueCI saves the order before opening WhatsApp with a summary."
    ),
    accent: "#F5A524",
    mockup: "store",
    mockupItems: ["Catalogue", "Variantes", "Panier", "Commandes"],
    status: "live",
    url: "https://catalogue-ci.mhtechconsulting.com/",
    problem: l("Les prix, les tailles et la confirmation de commande se retrouvent dans plusieurs messages.", "Prices, sizes and order confirmations get scattered across several messages."),
    solution: l("Un lien pour présenter les produits, un panier pour préciser le choix, puis une commande enregistrée avant la reprise sur WhatsApp.", "A link displays products, a cart captures the selection, and the order is saved before the conversation moves to WhatsApp."),
    workflow: {
      label: l("Du catalogue au suivi", "From discovery to fulfilment"),
      steps: [l("Ouvrir le catalogue", "Open the catalogue"), l("Choisir une variante", "Choose a variant"), l("Créer la commande", "Create the order"), l("Continuer sur WhatsApp", "Continue on WhatsApp")],
    },
    role: [ROLE.product, ROLE.fullstack, l("Déploiement et maintenance", "Deployment and maintenance")],
    stack: ["React", "Node.js", "Express", "MySQL", "SQLite"],
    features: [
      { label: l("Côté client", "Shopper"), items: [l("Catalogue mobile", "Mobile catalogue"), l("Variantes et panier", "Variants and cart"), l("Récapitulatif WhatsApp", "WhatsApp summary")] },
      { label: l("Côté boutique", "Merchant"), items: [l("Gestion des articles", "Product management"), l("Tableau de bord des commandes", "Order dashboard")] },
    ],
    value: l("La boutique peut retrouver la commande même si le client n’envoie pas le message WhatsApp.", "The merchant can find the order even if the shopper does not send the WhatsApp message."),
  },
  {
    slug: "asbine",
    name: "Asbine",
    kind: "saas",
    category: l("Projet personnel · Chat web", "Personal project · Web chat"),
    tagline: l("Un chat sur le site, avec reprise par l’équipe.", "Website chat with a human handoff."),
    summary: l("Un chat web configurable par entreprise. Il utilise les réponses validées, transmet les questions qui demandent une personne et garde l’historique dans le même fil.", "A configurable chat for businesses. It uses approved answers, routes questions that require a person, and keeps the history in the same thread."),
    accent: "#527D6A",
    mockup: "dashboard",
    mockupItems: ["Conversations", "Équipe", "Réponses", "Historique"],
    status: "inDevelopment",
    note: l("Prototype testé en local. L’envoi réel d’e-mails et le déploiement HTTPS restent à valider pour un pilote client.", "Locally tested prototype. Real email delivery and an HTTPS deployment still need validation before a customer pilot."),
    problem: l("Quand une question sort des réponses prévues, le visiteur doit souvent se répéter en changeant de canal.", "When a question falls outside prepared answers, visitors often have to repeat themselves in another channel."),
    solution: l("Le visiteur demande à parler à l’équipe, qui répond dans le même fil avec le contexte sous les yeux.", "Visitors can ask for the team, which replies in the same thread with the context in view."),
    workflow: { label: l("Une même conversation", "One conversation"), steps: [l("Poser une question", "Ask a question"), l("Transférer à l’équipe", "Hand off to the team"), l("Répondre dans le chat", "Reply in the chat")] },
    role: [ROLE.product, ROLE.fullstack, l("Tests de parcours", "End-to-end flow testing")],
    stack: ["React", "TypeScript", "Node.js", "SQLite"],
    features: [
      { label: l("Visiteur", "Visitor"), items: [l("Réponses validées", "Approved answers"), l("Reprise par l’équipe", "Human handoff"), l("Lien de reprise privé", "Private conversation link")] },
      { label: l("Entreprise", "Business"), items: [l("Assistant renommable", "Custom assistant name"), l("Boîte de conversations", "Conversation inbox")] },
    ],
    value: l("Conserver le contexte quand une personne prend le relais, sans obliger le visiteur à recommencer.", "Keep the context when a person takes over, without making visitors start again."),
  },
  {
    slug: "festion-resto",
    name: "Festion Resto",
    kind: "saas",
    category: l("Projet personnel RORO DEV · Restauration", "RORO DEV personal project · Restaurants"),
    tagline: l("Un menu et un parcours de commande pour chaque restaurant.", "A menu and ordering flow for each restaurant."),
    summary: l("Une plateforme de démonstration avec trois espaces : le client consulte le menu et prépare sa commande, le gérant suit les commandes et met à jour le menu, et le studio RORO DEV configure chaque restaurant.", "A demo platform with three areas: customers browse the menu and prepare orders, managers follow orders and update menus, and RORO DEV configures each restaurant in a studio."),
    accent: "#E89245",
    mockup: "restaurant",
    mockupItems: ["Menu", "Commandes", "Studio"],
    status: "live",
    url: "https://mhtechconsultingroro.net/",
    note: l("Démonstration en ligne sur Hostinger. Le lien ouvre le parcours client, distinct du projet QR Resto.", "Online demo hosted on Hostinger. The link opens the customer flow, separate from the QR Resto project."),
    problem: l("Un menu numérique seul ne permet pas au gérant de mettre ses produits à jour et de suivre ses commandes au même endroit.", "A digital menu alone does not let managers update their products and track orders in one place."),
    solution: l("Un parcours public de commande par restaurant et un espace de gestion séparé pour le gérant.", "A public ordering flow for each restaurant, with a separate management area."),
    workflow: { label: l("Parcours de démonstration", "Demo flow"), steps: [l("Ouvrir le menu", "Open the menu"), l("Choisir ses plats", "Select dishes"), l("Voir sa commande", "Review the order")] },
    role: [ROLE.product, ROLE.fullstack, l("Déploiement sur Hostinger", "Hostinger deployment")],
    stack: ["PHP", "MySQL", "JavaScript"],
    features: [
      { label: l("Client"), items: [l("Menu et panier", "Menu and cart"), l("Lien ou QR de table", "Link or table QR")] },
      { label: l("Gérant et studio", "Manager and studio"), items: [l("Suivi des commandes", "Order tracking"), l("Gestion du menu", "Menu management"), l("Configuration des restaurants", "Restaurant configuration")] },
    ],
    value: l("Le restaurant peut présenter son menu et organiser ses commandes sans mélanger les espaces client et gestion.", "Restaurants can present menus and manage orders without mixing customer and management areas."),
  },
  {
    slug: "qr-resto",
    name: "QR Resto",
    kind: "saas",
    category: l("SaaS Restauration", "Restaurant SaaS"),
    tagline: l("Tout le parcours restaurant, du QR de table aux statistiques.", "The full restaurant journey, from table QR to analytics."),
    summary: l(
      "Une plateforme qui digitalise le parcours client des restaurants. Le client scanne, commande et paie ; la cuisine et la salle suivent chaque commande en temps réel ; le gérant pilote l'activité grâce aux statistiques.",
      "A platform that digitalises the restaurant customer journey. Guests scan, order and pay; the kitchen and the floor follow every order in real time; managers steer the business with statistics."
    ),
    accent: "#F5A524",
    mockup: "restaurant",
    status: "completed",
    tags: ["localInstall"],
    url: "https://qrcodemht.mhtechconsulting.com",
    workflow: {
      label: l("Parcours client", "Customer journey"),
      steps: [
        l("QR de table", "Table QR"),
        l("Menu"),
        l("Commande", "Order"),
        l("Cuisine", "Kitchen"),
        l("Serveur", "Waiter"),
        l("Paiement", "Payment"),
        l("Statistiques", "Analytics"),
      ],
    },
    problem: l(
      "Entre la commande, la cuisine, la salle et la caisse, chaque transmission crée de l'attente et des frictions pour les clients comme pour les équipes.",
      "Between the order, the kitchen, the floor and the till, every hand-off creates waiting time and friction for guests and staff."
    ),
    solution: l(
      "Une plateforme connectée : chaque table a son QR code, les commandes arrivent en cuisine en temps réel et les serveurs suivent chaque commande jusqu'au paiement et aux statistiques.",
      "One connected platform: every table gets its own QR code, orders reach the kitchen in real time, and waiters follow each order through to payment and statistics."
    ),
    role: [ROLE.product, ROLE.fullstack, ROLE.saas],
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MySQL", "JWT", "Socket.io"],
    architecture: [
      { title: l("Multi-restaurant"), text: l("Plusieurs restaurants sur la même plateforme.", "Several restaurants run on the same platform.") },
      {
        title: l("Cuisine temps réel", "Real-time kitchen"),
        text: l("Les commandes circulent de la table à la cuisine puis au serveur via WebSocket.", "Orders flow from the table to the kitchen and back to the waiter over WebSocket."),
      },
      {
        title: l("Installation locale", "Local deployment"),
        text: l("Déployé sur le réseau du restaurant, sans application à installer pour le client.", "Deployed on the restaurant's network, with no app for guests to install."),
      },
    ],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Menu digital", "Digital menu"),
          l("QR code par table", "QR code per table"),
          l("Commandes", "Ordering"),
          l("Cuisine en temps réel", "Real-time kitchen"),
          l("Gestion des tables", "Table management"),
          l("Espace serveur", "Waiter space"),
          l("Réservations", "Reservations"),
          l("Avis", "Reviews"),
          l("Tableau de bord", "Dashboard"),
          l("Statistiques", "Statistics"),
          l("Multi-restaurant"),
          l("Suivi des commandes", "Order tracking"),
        ],
      },
    ],
    value: l(
      "Réduire l'attente, améliorer l'expérience client et fluidifier les opérations du restaurant.",
      "Reduce waiting, improve the customer experience and streamline restaurant operations."
    ),
  },
  {
    slug: "alymero",
    name: "Alymero",
    kind: "saas",
    category: l("Projet personnel · CRM et suivi commercial", "Personal project · CRM and sales management"),
    tagline: l("Tout le cycle commercial et opérationnel d'une entreprise, sur une seule plateforme.", "The entire commercial and operational cycle of a company, in one platform."),
    summary: l(
      "Une plateforme multi-tenant qui centralise tout, du premier prospect à la dernière facture : CRM, rendez-vous, devis, contrats, paiements, projets et documents.",
      "A multi-tenant platform that centralises everything from the first prospect to the final invoice: CRM, appointments, quotes, contracts, payments, projects and documents."
    ),
    accent: "#5B8CFF",
    mockup: "dashboard",
    status: "inDevelopment",
    workflow: {
      label: l("Cycle commercial", "Business cycle"),
      steps: [
        l("Prospect"),
        l("Client"),
        l("Rendez-vous", "Appointment"),
        l("Devis", "Quote"),
        l("Contrat", "Contract"),
        l("Paiement", "Payment"),
        l("Projet", "Project"),
        l("Facture", "Invoice"),
      ],
    },
    problem: l(
      "Le cycle commercial et opérationnel d'une entreprise est souvent éclaté entre de nombreux outils déconnectés, de la prospection à la facturation.",
      "A company's commercial and operational cycle is usually split across many disconnected tools, from prospecting to invoicing."
    ),
    solution: l(
      "Une plateforme unique couvrant tout le cycle, bâtie sur une architecture multi-tenant pour que plusieurs entreprises l'utilisent avec des données isolées.",
      "A single platform covering the full cycle, built on a multi-tenant architecture so several companies can use it with isolated data."
    ),
    note: l("Alymero, anciennement KoraFlow, peut s’installer sur mobile comme application web.", "Alymero, formerly KoraFlow, can be installed on mobile as a web app."),
    role: [ROLE.product, ROLE.fullstack, ROLE.multitenant],
    stack: ["Next.js", "React", "TypeScript", "Prisma", "MySQL"],
    architecture: [
      { title: l("Multi-tenant"), text: l("Plusieurs entreprises partagent la plateforme avec isolation des données.", "Several companies share the platform with isolated data.") },
      { title: l("Rôles & permissions", "Roles & permissions"), text: l("Utilisateurs, rôles, permissions et journal d'audit.", "Users, roles, permissions and audit trail.") },
      { title: l("Portail client", "Client portal"), text: l("Un espace dédié aux clients de chaque entreprise.", "A dedicated space for each company's clients.") },
    ],
    features: [
      { label: l("Commercial"), items: [l("CRM"), l("Prospects"), l("Clients"), l("Entreprises", "Companies"), l("Services")] },
      {
        label: l("Opérations", "Operations"),
        items: [l("Rendez-vous", "Appointments"), l("Devis", "Quotes"), l("Contrats", "Contracts"), l("Signature"), l("Factures", "Invoices"), l("Paiements", "Payments")],
      },
      { label: l("Livraison", "Delivery"), items: [l("Projets", "Projects"), l("Tâches", "Tasks"), l("Documents"), l("Portail client", "Client portal")] },
      {
        label: l("Plateforme", "Platform"),
        items: [l("Tableau de bord", "Dashboard"), l("Utilisateurs", "Users"), l("Rôles", "Roles"), l("Permissions"), l("Audit")],
      },
    ],
    value: l(
      "Permettre à plusieurs entreprises de gérer tout leur cycle sur la même plateforme, avec isolation des données.",
      "Let multiple companies run their whole business cycle on the same platform, with data isolation."
    ),
  },
  {
    slug: "scmc",
    name: "SCMC E-commerce",
    kind: "ecommerce",
    category: l("E-commerce · Projet client", "E-commerce · Client project"),
    tagline: l("La boutique en ligne des produits cacao transformés en Côte d'Ivoire.", "The online store for cocoa products processed in Côte d'Ivoire."),
    summary: l(
      "Plateforme e-commerce de SCMC, entreprise ivoirienne de transformation du cacao du groupe Global Business Group : catalogue de produits cacao, fiches produits, panier et offre dédiée aux professionnels, avec des prix en FCFA.",
      "E-commerce platform for SCMC, an Ivorian cocoa-processing company within Global Business Group: cocoa product catalogue, product pages, cart and a dedicated offer for professionals, priced in FCFA."
    ),
    accent: "#C08A5B",
    mockup: "store",
    mockupItems: ["Masse de cacao", "Poudre de cacao", "Infusion de cacao"],
    status: "completed",
    tags: ["clientProject"],
    url: "https://scmc-ci.com",
    workflow: {
      label: l("Parcours d'achat", "Purchase flow"),
      steps: [l("Catalogue"), l("Produit", "Product"), l("Panier", "Cart"), l("Commande", "Checkout")],
    },
    role: [ROLE.product, ROLE.fullstack],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    integrations: { label: l("Paiements selon les besoins", "Payments as needed"), items: ["CinetPay", "Mobile Money"] },
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Catalogue produits", "Product catalogue"),
          l("Fiches produits", "Product pages"),
          l("Panier", "Cart"),
          l("Disponibilité en stock", "Stock availability"),
          l("Offre professionnels", "Professional offer"),
          l("Prix en FCFA", "FCFA pricing"),
          l("Bilingue FR / EN", "Bilingual FR / EN"),
        ],
      },
    ],
    value: l("Permettre à une marque ivoirienne de vendre ses produits cacao en ligne.", "Enable an Ivorian brand to sell its cocoa products online."),
  },
  {
    slug: "kic",
    name: "KIC E-commerce",
    kind: "ecommerce",
    category: l("E-commerce B2B · Projet client", "B2B E-commerce · Client project"),
    tagline: l("Cacao durable pour les professionnels européens.", "Sustainable cocoa for European professionals."),
    summary: l(
      "Boutique en ligne de KIC — Konan Industrie et Chocolaterie, société française qui commercialise des produits cacao semi-finis issus de filières durables auprès des artisans et transformateurs européens.",
      "Online store for KIC — Konan Industrie et Chocolaterie, a French company selling semi-finished cocoa products from sustainable supply chains to European artisans and processors."
    ),
    accent: "#D4A24C",
    mockup: "store",
    mockupItems: ["Beurre de cacao", "Poudre de cacao", "Masse de cacao"],
    status: "completed",
    tags: ["clientProject"],
    url: "https://kic-fr.com",
    workflow: {
      label: l("Parcours d'achat", "Purchase flow"),
      steps: [l("Catalogue"), l("Produit", "Product"), l("Conditionnement", "Packaging"), l("Panier", "Cart")],
    },
    role: [ROLE.product, ROLE.fullstack],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Boutique multi-pages", "Multi-page store"),
          l("Catalogue produits", "Product catalogue"),
          l("Fiches produits", "Product pages"),
          l("Plusieurs conditionnements", "Multiple pack sizes"),
          l("Panier", "Cart"),
          l("Favoris", "Favourites"),
          l("Prix en euros", "Euro pricing"),
          l("Récit « De la fève à l'excellence »", "“From bean to excellence” story"),
        ],
      },
    ],
    value: l("Rapprocher les filières cacao durables des professionnels européens.", "Connect sustainable cocoa supply chains with European professionals."),
  },
  {
    slug: "gbg",
    name: "GBG Digital Platform",
    kind: "web",
    category: l("Corporate · E-commerce · Projet client", "Corporate · E-commerce · Client project"),
    tagline: l("La présence digitale de Global Business Group.", "Global Business Group's digital presence."),
    summary: l(
      "Plateforme digitale de Global Business Group, le groupe dont font partie SCMC et KIC : présence institutionnelle, identité visuelle et transformation digitale du groupe.",
      "Digital platform for Global Business Group, the group behind SCMC and KIC: institutional presence, visual identity and the group's digital transformation."
    ),
    accent: "#34D399",
    mockup: "site",
    mockupItems: ["SCMC", "KIC", "Agriculture"],
    status: "completed",
    tags: ["clientProject"],
    role: [ROLE.web, l("Identité visuelle", "Visual identity")],
    features: [
      {
        label: l("Périmètre", "Scope"),
        items: [
          l("Site institutionnel", "Institutional website"),
          l("Identité visuelle", "Visual identity"),
          l("Applications métiers (agriculture)", "Business applications (agriculture)"),
          l("Transformation digitale", "Digital transformation"),
        ],
      },
    ],
  },
  {
    slug: "nova",
    name: "NOVA",
    kind: "platform",
    category: l("Santé numérique", "HealthTech"),
    tagline: l("Une plateforme de santé numérique avec quatre environnements connectés.", "A digital health platform with four connected environments."),
    summary: l(
      "NOVA centralise le parcours de santé à travers quatre espaces — Patient, Médecin, Pharmacie et Administration — chacun avec ses outils et ses permissions. Le produit existe et est en phase de corrections et d'optimisation.",
      "NOVA centralises the healthcare journey across four spaces — Patient, Doctor, Pharmacy and Administration — each with its own tools and permissions. The product exists and is in a fixes & optimisation phase."
    ),
    accent: "#2DD4BF",
    mockup: "dashboard",
    status: "optimization",
    problem: l(
      "Le parcours de santé est fragmenté entre patients, médecins, pharmacies et administration.",
      "The healthcare journey is fragmented between patients, doctors, pharmacies and administration."
    ),
    solution: l(
      "Une plateforme unique avec quatre environnements dédiés, connectés autour du dossier patient, des ordonnances et des rendez-vous.",
      "One platform with four dedicated environments, connected around the patient record, prescriptions and appointments."
    ),
    role: [ROLE.product, ROLE.fullstack, ROLE.api],
    stack: ["React 19", "Vite", "Tailwind CSS", "Express.js", "MySQL", "JWT", "Swagger", "Docker", "CI/CD"],
    architecture: [
      { title: l("4 environnements", "4 environments"), text: l("Espaces Patient, Médecin, Pharmacie et Administration.", "Patient, Doctor, Pharmacy and Administration spaces.") },
      { title: l("API sécurisée", "Secured API"), text: l("API REST Express avec authentification JWT, documentée avec Swagger.", "Express REST API with JWT authentication, documented with Swagger.") },
      { title: l("Livraison", "Delivery"), text: l("Conteneurisé avec Docker, livré via CI/CD.", "Containerised with Docker, shipped through CI/CD.") },
    ],
    features: [
      {
        label: l("Patient"),
        items: [
          l("Dossier médical", "Medical record"),
          l("Constantes", "Vital signs"),
          l("Traitements", "Treatments"),
          l("Pilulier", "Pill organiser"),
          l("Ordonnances", "Prescriptions"),
          l("Laboratoire", "Laboratory"),
          l("Rendez-vous", "Appointments"),
          l("Messagerie", "Messaging"),
          l("Vaccination"),
          l("Assurance", "Insurance"),
          l("SOS"),
        ],
      },
      {
        label: l("Médecin", "Doctor"),
        items: [
          l("Patients"),
          l("Consultations"),
          l("Prescriptions"),
          l("Agenda", "Calendar"),
          l("Maladies chroniques", "Chronic diseases"),
          l("Signature"),
          l("Statistiques", "Statistics"),
          l("Messagerie", "Messaging"),
        ],
      },
      { label: l("Pharmacie", "Pharmacy"), items: [l("Ordonnances", "Prescriptions"), l("Vérification", "Verification"), l("Délivrance", "Dispensing")] },
      {
        label: l("Administration"),
        items: [l("Utilisateurs", "Users"), l("Permissions"), l("Statistiques", "Statistics"), l("Supervision")],
      },
    ],
    value: l("Centraliser et digitaliser le parcours de santé.", "Centralise and digitalise the healthcare journey."),
  },
  {
    slug: "noces",
    name: "Noces",
    kind: "saas",
    category: l("SaaS Mariage", "Wedding SaaS"),
    tagline: l("La gestion digitale du mariage, de l'invitation au livre d'or.", "Digital wedding management, from invitation to guestbook."),
    summary: l(
      "Une plateforme pour digitaliser la préparation et l'expérience d'un mariage : invitations personnalisées, RSVP, mini-site, plan de tables, check-in QR, galerie et livre d'or.",
      "A platform to digitalise the preparation and the experience of a wedding: personalised invitations, RSVP, a mini-site, seating plan, QR check-in, gallery and guestbook."
    ),
    accent: "#F472B6",
    mockup: "wedding",
    status: "completed",
    workflow: {
      label: l("Parcours invité", "Guest journey"),
      steps: [
        l("Invitation"),
        l("RSVP"),
        l("Mini-site"),
        l("Plan de tables", "Seating plan"),
        l("Check-in QR", "QR check-in"),
        l("Galerie", "Gallery"),
        l("Livre d'or", "Guestbook"),
      ],
    },
    solution: l(
      "Une plateforme pour les mariés et leur équipe : invitations, gestion des invités, plan de tables et check-in le jour J, puis les souvenirs avec galerie et livre d'or.",
      "One platform for the couple and their team: invitations, guest management, seating and day-of check-in, then memories with a gallery and guestbook."
    ),
    role: [ROLE.product, ROLE.fullstack],
    stack: ["Next.js", "TypeScript", "React", "MySQL", "Prisma", "Tailwind CSS", "NextAuth", "Zod"],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Invitations digitales", "Digital invitations"),
          l("Invitations personnalisées", "Personalised invitations"),
          l("RSVP"),
          l("Mini-site du mariage", "Wedding mini-site"),
          l("Gestion des invités", "Guest management"),
          l("Plan de tables", "Seating plan"),
          l("QR codes"),
          l("Check-in"),
          l("Galerie", "Gallery"),
          l("Livre d'or", "Guestbook"),
          l("Statistiques", "Statistics"),
          l("Équipe", "Team"),
        ],
      },
    ],
    value: l("Digitaliser la préparation et l'expérience d'un mariage.", "Digitalise the preparation and the experience of a wedding."),
  },
  {
    slug: "success",
    name: "SUCCESS",
    kind: "platform",
    category: l("Projet professionnel · OM Consulting Group", "Professional project · OM Consulting Group"),
    tagline: l("Les fonctions stratégiques d'une entreprise, centralisées.", "A company's strategic functions, centralised."),
    summary: l(
      "Plateforme professionnelle qui centralise plusieurs fonctions stratégiques d'une entreprise : finance, comptabilité, ressources humaines, gestion administrative, gestion de projets et autres processus métiers.",
      "A professional platform that centralises several strategic functions of a company: finance, accounting, human resources, administration, project management and other business processes."
    ),
    accent: "#8B7CFF",
    mockup: "dashboard",
    status: "active",
    tags: ["professionalProject"],
    note: l(
      "Projet de mon employeur. Aucun écran interne n’est montré ici.",
      "Employer project. No internal screen is shown here."
    ),
    problem: l("Des interfaces de gestion doivent évoluer sans perturber les usages des équipes.", "Business management interfaces need to evolve without disrupting everyday use."),
    solution: l("Au sein d’OM Consulting Group, j’ai fait évoluer les interfaces Angular de SUCCESS et corrigé des anomalies dans les parcours existants.", "At OM Consulting Group, I maintained and extended SUCCESS’s Angular interfaces and fixed issues in existing workflows."),
    role: [l("Développement Angular chez OM Consulting Group", "Angular development at OM Consulting Group"), l("Évolutions et maintenance applicative", "Feature improvements and application maintenance")],
    stack: ["Angular", "TypeScript"],
    features: [
      {
        label: l("Domaines", "Domains"),
        items: [
          l("Finance"),
          l("Comptabilité", "Accounting"),
          l("Ressources humaines", "Human resources"),
          l("Gestion administrative", "Administration"),
          l("Gestion de projets", "Project management"),
          l("Processus métiers", "Business processes"),
        ],
      },
    ],
    value: l("Centraliser la gestion d'une entreprise dans une seule plateforme.", "Centralise a company's management in a single platform."),
  },
  {
    slug: "delta",
    name: "DELTA",
    kind: "platform",
    category: l("Projet professionnel · OM Consulting Group", "Professional project · OM Consulting Group"),
    tagline: l("Évolution et maintenance d’une application de gestion financière.", "Feature development and maintenance for a financial management application."),
    summary: l("DELTA est une application d’OM Consulting Group. J’y travaille sur les interfaces Angular, les évolutions fonctionnelles et la correction d’anomalies.", "DELTA is an OM Consulting Group application. I work on Angular interfaces, feature improvements and bug fixes."),
    accent: "#6792C8",
    mockup: "dashboard",
    status: "active",
    tags: ["professionalProject"],
    note: l("Projet de mon employeur. Aucun écran interne n’est montré ici.", "Employer project. No internal screen is shown here."),
    role: [l("Développement Angular chez OM Consulting Group", "Angular development at OM Consulting Group"), l("Maintenance et correction d’anomalies", "Maintenance and bug fixes")],
    stack: ["Angular", "TypeScript"],
    features: [{ label: l("Mes contributions", "My contributions"), items: [l("Évolutions fonctionnelles", "Feature improvements"), l("Maintenance des interfaces", "Interface maintenance"), l("Correction d’anomalies", "Bug fixing")] }],
    value: l("Faire évoluer les parcours de gestion tout en maintenant les fonctionnalités existantes.", "Improve financial management workflows while maintaining existing features."),
  },
  {
    slug: "work",
    name: "Work",
    kind: "platform",
    category: l("Plateforme d'actualité en ligne", "Online News Platform"),
    tagline: l("Une plateforme moderne d'information et de publication en ligne.", "A modern online news & publishing platform."),
    summary: l(
      "Work est un journal en ligne en cours de développement : une plateforme moderne d'information et de publication. Cette page évoluera avec le produit.",
      "Work is an online newspaper in development: a modern news and publishing platform. This page will evolve with the product."
    ),
    accent: "#A1A1AA",
    mockup: "blueprint",
    status: "inDevelopment",
    note: l("La stack et les fonctionnalités seront publiées une fois confirmées.", "Stack and features will be published once confirmed."),
    role: [ROLE.product, ROLE.fullstack],
    features: [],
  },
  {
    slug: "leconomiste",
    name: "L'Économiste",
    kind: "web",
    category: l("Média · Plateforme d'information", "Media · News platform"),
    tagline: l("« Le quotidien des décideurs » — l'actualité économique ivoirienne en ligne.", "“Le quotidien des décideurs” — Ivorian business news online."),
    summary: l(
      "Plateforme média de L'Économiste de la Côte d'Ivoire : fil d'actualité en direct et rubriques économiques (Finance & BRVM, Économie, UEMOA…), pensée pour un lectorat de décideurs.",
      "Media platform for L'Économiste de la Côte d'Ivoire: a live news feed and business sections (Finance & BRVM, Economy, WAEMU…), designed for a readership of decision-makers."
    ),
    accent: "#E5484D",
    mockup: "news",
    mockupItems: ["Finance & BRVM", "Économie", "UEMOA"],
    status: "live",
    url: "https://leconomistedelacotedivoire.com",
    role: [ROLE.web, ROLE.fullstack],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "next-intl"],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Fil d'actualité en direct", "Live news feed"),
          l("Rubriques thématiques", "Topic sections"),
          l("Articles"),
          l("Bilingue FR / EN", "Bilingual FR / EN"),
          l("Tableau de bord d'administration", "Admin dashboard"),
        ],
      },
    ],
  },
  {
    slug: "gym-management",
    name: "Gym Management",
    kind: "saas",
    category: l("SaaS Fitness", "Fitness SaaS"),
    tagline: l("Membres, abonnements, check-in, coaching et progression.", "Members, subscriptions, check-in, coaching and progress."),
    summary: l(
      "Une plateforme de gestion de salle de sport couvrant le parcours membre, de l'abonnement et du paiement au check-in QR, aux programmes, au coaching et au suivi de progression.",
      "A gym management platform covering the member journey from subscription and payment to QR check-in, programmes, coaching and progress tracking."
    ),
    accent: "#FB7A68",
    mockup: "dashboard",
    status: "completed",
    note: l("Nom du produit non définitif. Stack publiée après confirmation.", "Product name not final. Stack published once confirmed."),
    workflow: {
      label: l("Parcours membre", "Member journey"),
      steps: [
        l("Membre", "Member"),
        l("Abonnement", "Subscription"),
        l("Paiement", "Payment"),
        l("Check-in"),
        l("Programme"),
        l("Coach"),
        l("Progression", "Progress"),
      ],
    },
    solution: l(
      "Une plateforme pour l'équipe de la salle et ses membres : abonnements, paiements, check-in QR, programmes de coaching, planning et statistiques de fréquentation.",
      "One platform for the gym team and its members: subscriptions, payments, QR check-in, coaching programmes, planning and attendance statistics."
    ),
    role: [ROLE.product, ROLE.fullstack],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Membres", "Members"),
          l("Abonnements", "Subscriptions"),
          l("Paiements", "Payments"),
          l("QR membre", "Member QR"),
          l("Check-in"),
          l("Coachs", "Coaches"),
          l("Programmes", "Programmes"),
          l("Exercices", "Exercises"),
          l("Planning"),
          l("Statistiques", "Statistics"),
          l("Fréquentation", "Attendance"),
          l("Suivi de progression", "Progress tracking"),
          l("Tableau de bord", "Dashboard"),
        ],
      },
    ],
    value: l(
      "Gérer une salle de sport — membres, fréquentation, coaching et progression — depuis une seule plateforme.",
      "Manage a gym — members, attendance, coaching and progress — from one platform."
    ),
  },
  {
    slug: "mh-tech-consulting",
    name: "MH Tech Consulting",
    kind: "web",
    category: l("Corporate · Produits digitaux", "Corporate · Digital products"),
    tagline: l("Le site de mon entreprise — et la vitrine de ses produits.", "My company's website — and the showcase for its products."),
    summary: l(
      "Site de MH Tech Consulting : conseil IT, cybersécurité, cloud, DevOps, design digital et staffing technologique, ainsi que les produits et solutions développés par l'entreprise.",
      "Website of MH Tech Consulting: IT consulting, cybersecurity, cloud, DevOps, digital design and tech staffing, plus the products and solutions built by the company."
    ),
    accent: "#3DD9F0",
    mockup: "site",
    mockupItems: ["Alymero", "QR Resto", "Noces", "NOVA", "E-commerce", "Gym"],
    status: "active",
    url: "https://mhtechconsulting.com",
    role: [ROLE.web, l("Co-fondateur", "Co-founder")],
    architecture: [
      {
        title: l("Hub produits", "Product hub"),
        text: l("Porte d'entrée vers Alymero, QR Resto, Noces, NOVA, E-commerce et Gym Management.", "Gateway to Alymero, QR Resto, Noces, NOVA, E-commerce and Gym Management."),
      },
      {
        title: l("Services IT", "IT services"),
        text: l("Conseil IT, cybersécurité, cloud, DevOps et staffing technologique.", "IT consulting, cybersecurity, cloud, DevOps and tech staffing."),
      },
    ],
    features: [
      {
        label: l("Site"),
        items: [
          l("Services"),
          l("Équipe", "Team"),
          l("Expertise"),
          l("Réalisations", "Work"),
          l("Technologies"),
          l("Produits", "Products"),
          l("Contact"),
          l("Prise de rendez-vous", "Appointment booking"),
          l("Demande de devis", "Quote request"),
        ],
      },
    ],
    value: l("Devenir le hub central des produits et services de l'entreprise.", "Become the central hub of the company's products and services."),
  },
  {
    slug: "la-route-des-vins",
    name: "La Route des Vins",
    kind: "web",
    category: l("Mini-site · Restaurant, cave et bar à vins", "Mini-site · Restaurant, wine shop and bar"),
    tagline: l("Une cave et un bar à vins d’Abidjan, présentés bouteille par bouteille.", "An Abidjan wine shop and bar, presented bottle by bottle."),
    summary: l("Maquette de mini-site pour La Route des Vins, cave et bar à vins en Zone 4 : catalogue de bouteilles, domaines, carte, accords, réservation et accès.", "Mini-site mockup for La Route des Vins, a wine shop and bar in Zone 4: bottle catalogue, estates, menu, pairings, booking and directions."),
    accent: "#7A1F33",
    mockup: "site",
    status: "demo",
    url: "https://elnino1er.github.io/La-route-des-vins/",
    note: l("Maquette de démonstration préparée par RORO DEV. Les bouteilles et les prix affichés sont des exemples.", "Demo mockup prepared by RORO DEV. The bottles and prices shown are examples."),
    role: [ROLE.web],
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Catalogue filtrable", "Filterable catalogue"),
          l("Carte et accords", "Menu and pairings"),
          l("Réservation", "Booking"),
          l("Accès", "Directions"),
        ],
      },
    ],
  },
  {
    slug: "berakah-events",
    name: "Berakah Events",
    kind: "web",
    category: l("Site vitrine · Événementiel", "Showcase site · Events"),
    tagline: l("Une proposition de refonte pour un organisateur de réceptions.", "A redesign proposal for a reception organiser."),
    summary: l("Proposition de refonte pour Berakah Events, location de mobilier et organisation de réceptions à Abidjan : prestations, ambiances, formules et demande de devis.", "Redesign proposal for Berakah Events, furniture hire and reception planning in Abidjan: services, moods, packages and quote request."),
    accent: "#B98A4B",
    mockup: "site",
    status: "proposal",
    note: l("Proposition de refonte préparée par RORO DEV : ce n’est pas un contrat client. Démo locale, non publiée. Les photos sont des illustrations.", "Redesign proposal prepared by RORO DEV: this is not a client contract. Local demo, not published. Photos are illustrations."),
    role: [ROLE.web],
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Prestations et ambiances", "Services and moods"),
          l("Formules 50, 100 et 150 places", "50, 100 and 150-seat packages"),
          l("Récapitulatif de devis à copier", "Copyable quote summary"),
        ],
      },
    ],
  },
  {
    slug: "polestar-3",
    name: "Polestar 3",
    kind: "ecommerce",
    category: l("Démo e-commerce automobile", "Car e-commerce demo"),
    tagline: l("Une page produit automobile racontée au défilement.", "A car product page told through scrolling."),
    summary: l("Démonstration non officielle d’une page de vente automobile : couleurs et jantes qui changent au défilement, intérieur, sécurité, performances et fiche technique.", "Unofficial demo of a car sales page: colours and wheels that change on scroll, interior, safety, performance and specifications."),
    accent: "#8A9099",
    mockup: "store",
    status: "demo",
    note: l("Démo non officielle, sans lien avec la marque Polestar. Démo locale, non publiée. Photos et vidéos Pexels : les véhicules visibles sont des illustrations.", "Unofficial demo, not affiliated with the Polestar brand. Local demo, not published. Pexels photos and videos: the vehicles shown are illustrations."),
    role: [ROLE.web],
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Choix de la couleur et des jantes", "Colour and wheel selection"),
          l("Séquences animées au défilement", "Scroll-driven sequences"),
          l("Fiche technique", "Specifications"),
        ],
      },
    ],
  },
  {
    slug: "vellara",
    name: "Vellara Pharma",
    kind: "platform",
    category: l("Catalogue professionnel · Santé", "Professional catalogue · Healthcare"),
    tagline: l("Un catalogue de médicaments pensé pour les professionnels de santé.", "A medicines catalogue designed for healthcare professionals."),
    summary: l("Prototype de plateforme pour présenter et gérer des fiches de médicaments : recherche, filtres par catégorie et espace d’administration.", "Prototype platform to present and manage medicine records: search, category filters and an admin area."),
    accent: "#7A0C12",
    mockup: "dashboard",
    status: "demo",
    url: "https://vellara-flame.vercel.app/",
    note: l("Prototype de démonstration : nom provisoire, produits fictifs, données du catalogue stockées dans le navigateur.", "Demo prototype: provisional name, fictional products, catalogue data stored in the browser."),
    role: [ROLE.product, ROLE.fullstack],
    stack: ["React", "TypeScript", "Tailwind CSS", "React Router", "Vite", "Vitest"],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Recherche et filtres", "Search and filters"),
          l("Fiches médicaments", "Medicine records"),
          l("Espace d’administration", "Admin area"),
        ],
      },
    ],
  },
  {
    slug: "akwaba",
    name: "Akwaba",
    kind: "platform",
    category: l("Maquette interactive · Réservation", "Interactive mockup · Booking"),
    tagline: l("Trouver et réserver une résidence en Côte d’Ivoire.", "Find and book a residence in Côte d’Ivoire."),
    summary: l("Maquette interactive d’une plateforme de réservation de résidences : destination, calendrier, voyageurs, résultats, fiche du logement et réservation.", "Interactive mockup of a residence booking platform: destination, calendar, guests, results, property page and booking."),
    accent: "#3E6BF7",
    mockup: "site",
    status: "demo",
    url: "https://elnino1er.github.io/Residences/",
    note: l("Maquette UI/UX de démonstration : aucune réservation réelle n’est enregistrée.", "Demo UI/UX mockup: no real booking is recorded."),
    role: [ROLE.web],
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Recherche par destination", "Search by destination"),
          l("Calendrier et voyageurs", "Calendar and guests"),
          l("Fiche du logement", "Property page"),
          l("Parcours de réservation", "Booking flow"),
        ],
      },
    ],
  },
  {
    slug: "ivora",
    name: "IVORA Immobilier",
    kind: "web",
    category: l("Site vitrine · Immobilier", "Showcase site · Real estate"),
    tagline: l("Abidjan à vivre et à investir, en une page animée.", "Living and investing in Abidjan, in one animated page."),
    summary: l("Site de démonstration consacré à l’immobilier à Abidjan : portefeuille de biens, carte interactive, vidéo au défilement et questions fréquentes.", "Demo site about real estate in Abidjan: property portfolio, interactive map, scroll-driven video and FAQ."),
    accent: "#2F7CA8",
    mockup: "site",
    status: "demo",
    url: "https://elnino1er.github.io/presentation-de-la-ville/",
    note: l("Démonstration : la marque, les partenaires, les contacts et les prix sont fictifs.", "Demo: the brand, partners, contacts and prices are fictional."),
    role: [ROLE.web],
    stack: ["HTML", "CSS", "JavaScript", "GSAP", "Lenis", "Leaflet"],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Portefeuille de biens", "Property portfolio"),
          l("Carte interactive", "Interactive map"),
          l("Vidéo au défilement", "Scroll-driven video"),
        ],
      },
    ],
  },
  {
    slug: "volta",
    name: "VOLTA",
    kind: "web",
    category: l("Site vitrine · Sport", "Showcase site · Sport"),
    tagline: l("La page d’accueil d’un club de sport fictif à Abidjan.", "The home page of a fictional sports club in Abidjan."),
    summary: l("Démonstration pour un club de force et de conditionnement : vidéo détourée, coachs, installations, planning des cours et tarifs.", "Demo for a strength and conditioning club: cut-out video, coaches, facilities, class schedule and pricing."),
    accent: "#1D3FD1",
    mockup: "site",
    status: "demo",
    url: "https://elnino1er.github.io/sport/",
    note: l("Club fictif : les chiffres, les coachs et les tarifs affichés sont des exemples.", "Fictional club: the figures, coaches and prices shown are examples."),
    role: [ROLE.web],
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Vidéo détourée", "Cut-out video"),
          l("Planning des cours", "Class schedule"),
          l("Tarifs mensuels et annuels", "Monthly and yearly pricing"),
        ],
      },
    ],
  },
  {
    slug: "eburnea",
    name: "Eburnéa",
    kind: "web",
    category: l("Site vitrine · Agence digitale", "Showcase site · Digital agency"),
    tagline: l("Le site animé d’une agence digitale fictive.", "The animated website of a fictional digital agency."),
    summary: l("Démonstration d’un site d’agence : réalisations en cartes inclinées, mosaïque de vidéos, carrousel horizontal piloté par le défilement.", "Demo of an agency website: tilted project cards, video mosaic and a scroll-driven horizontal carousel."),
    accent: "#1F62E0",
    mockup: "site",
    status: "demo",
    url: "https://elnino1er.github.io/Entreprise/",
    note: l("Agence fictive : l’équipe, les récompenses et les réalisations affichées sont des exemples.", "Fictional agency: the team, awards and projects shown are examples."),
    role: [ROLE.web],
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      {
        label: l("Fonctionnalités", "Features"),
        items: [
          l("Animations au défilement", "Scroll animations"),
          l("Mosaïque de vidéos", "Video mosaic"),
          l("Carrousel horizontal", "Horizontal carousel"),
        ],
      },
    ],
  },
  {
    slug: "briar",
    name: "Briar",
    kind: "web",
    category: l("Page de présentation · Services sur le terrain", "Landing page · Field services"),
    tagline: l("La page qui présente une application aux entreprises de services sur le terrain.", "The page that introduces an application to field service companies."),
    summary: l(
      "J’ai travaillé sur la page de présentation de Briar, une application destinée aux entreprises d’installation, de maintenance et de services sur le terrain. La page explique le projet, montre les métiers concernés et guide le visiteur jusqu’à la découverte de la solution.",
      "I worked on the landing page for Briar, an application for installation, maintenance and field service companies. The page explains the project, shows the trades it is meant for and guides visitors towards the solution."
    ),
    accent: "#D6006C",
    mockup: "site",
    status: "landing",
    note: l(
      "Ma contribution présentée ici porte sur la page de présentation, pas sur l’application entière. Les visuels sont des arrêts sur image de ma vidéo publiée sur LinkedIn ; ils ne démontrent pas les fonctionnalités de l’application.",
      "The contribution shown here covers the landing page, not the whole application. The visuals are stills from my video published on LinkedIn; they do not demonstrate the application’s features."
    ),
    role: [l("Design et intégration de la page de présentation", "Landing page design and build")],
    features: [
      {
        label: l("Contenu de la page", "Page content"),
        items: [
          l("Entrée visuelle sur les équipes terrain", "Visual opening on field teams"),
          l("Métiers concernés", "Trades covered"),
          l("Avantages et usages envisagés", "Planned benefits and uses"),
          l("Questions fréquentes", "Frequently asked questions"),
          l("Appels à l’action", "Calls to action"),
          l("Parcours animé", "Animated journey"),
        ],
      },
    ],
  },
];

export const featuredSlugs = ["catalogue-ci", "alymero", "nova", "asbine"];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const projectIndex = (slug: string) => String(projects.findIndex((p) => p.slug === slug) + 1).padStart(2, "0");

export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

export const statusColor: Record<Status, string> = {
  completed: "var(--color-emerald)",
  inDevelopment: "var(--color-amber)",
  optimization: "var(--color-cyan)",
  active: "var(--color-brand)",
  live: "var(--color-emerald)",
  demo: "var(--color-amber)",
  proposal: "var(--color-cyan)",
  landing: "var(--color-brand)",
};
