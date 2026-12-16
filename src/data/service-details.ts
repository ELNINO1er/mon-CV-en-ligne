import { l, type L } from "@/i18n/config";

export type ServiceDetail = {
  slug: string;
  name: L;
  description: L;
  delivery: L[];
  question: L;
  answer: L;
  example: { slug: string; name: string; text: L };
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "creation-site-web",
    name: l("Création de site web à Abidjan", "Website design in Abidjan"),
    description: l("Un site vitrine pour présenter votre activité, vos services et vos coordonnées. Les visiteurs peuvent vous écrire depuis un téléphone sans chercher votre numéro.", "A business website that presents your services and contact information, with a clear way for mobile visitors to get in touch."),
    delivery: [
      l("Pages adaptées à votre métier : accueil, services, réalisations et contact.", "Pages tailored to your work: home, services, portfolio and contact."),
      l("Mise en page mobile, appels à l’action et formulaire ou bouton WhatsApp selon le projet.", "A mobile layout, clear calls to action, and a form or WhatsApp button as agreed."),
      l("Mise en ligne sur votre domaine et prise en main pour gérer les contenus prévus.", "Launch on your domain and a walkthrough for updating the agreed content."),
    ],
    question: l("J’ai déjà un site. Faut-il repartir de zéro ?", "Do I need to rebuild an existing site?"),
    answer: l("Pas forcément. On commence par vérifier ce qui gêne les visiteurs et ce que vous pouvez déjà modifier. Une refonte de quelques pages peut suffire.", "Not necessarily. We identify what is getting in visitors’ way and what you can already edit. Redesigning a few pages may be enough."),
    example: { slug: "gbg", name: "GBG Digital Platform", text: l("Présentation institutionnelle, entités et informations de contact.", "An institutional website presenting the group, its companies and contact information.") },
  },
  {
    slug: "boutique-en-ligne",
    name: l("Boutique en ligne et catalogue WhatsApp", "Online stores and WhatsApp catalogues"),
    description: l("Donnez à vos clients un lien où voir vos articles, les prix et les variantes. Choisissez un parcours de commande adapté à votre boutique, avec ou sans paiement en ligne.", "Give buyers one link for products, prices and variants, then choose a checkout flow with or without online payment."),
    delivery: [
      l("Catalogue mobile avec photos, prix et options comme la taille ou la couleur.", "A mobile catalogue with photos, prices and options such as size and colour."),
      l("Panier et suivi des commandes, selon vos besoins de vente.", "A cart and order tracking adapted to how you sell."),
      l("Récapitulatif WhatsApp ou intégration d’un moyen de paiement compatible, selon votre configuration.", "A WhatsApp order summary or integration with a compatible payment provider, as agreed."),
    ],
    question: l("Dois-je obliger mes clients à payer en ligne ?", "Do customers have to pay online?"),
    answer: l("Non. Avec un parcours comme CatalogueCI, le client peut enregistrer sa commande puis poursuivre l’échange sur WhatsApp. Le paiement en ligne est un choix distinct.", "No. In a flow like CatalogueCI, the buyer can save the order and then continue on WhatsApp. Online payment is a separate choice."),
    example: { slug: "catalogue-ci", name: "CatalogueCI", text: l("Sélection d’une variante, commande enregistrée puis récapitulatif WhatsApp.", "Variant selection, saved order and WhatsApp summary.") },
  },
  {
    slug: "application-metier",
    name: l("Développement d’application métier sur mesure", "Custom business application development"),
    description: l("Remplacez les informations dispersées entre tableurs et messages par une application pensée pour vos opérations : commandes, devis, rendez-vous ou suivi des dossiers.", "Replace scattered spreadsheets and messages with a tool built around your processes: orders, quotes, appointments or case tracking."),
    delivery: [
      l("Cartographie des tâches et définition d’un premier parcours à mettre en service.", "A map of your workflow and a first process to put into use."),
      l("Interfaces, accès par rôle, stockage des données et intégrations au périmètre convenu.", "Interfaces, role-based access, data storage and integrations within scope."),
      l("Recette avec l’équipe, documentation et options de maintenance.", "Acceptance testing with the team, documentation and maintenance options."),
    ],
    question: l("Par quel processus commencer ?", "Which workflow should we start with?"),
    answer: l("Choisissez une tâche fréquente dont les erreurs ou retards ont un coût : une commande qui s’égare ou un devis qu’on oublie de relancer, par exemple.", "Start with a frequent task where errors or delays matter, such as lost orders or quotes that go unchased."),
    example: { slug: "alymero", name: "Alymero", text: l("Un parcours commercial du prospect au devis, présenté dans une démo.", "A lead-to-quote workflow shown in a demo.") },
  },
  {
    slug: "developpement-saas",
    name: l("Création de SaaS et MVP", "SaaS and MVP development"),
    description: l("Transformez une idée en première version utilisable : un parcours principal, des comptes et un espace de gestion. Les intégrations et abonnements viennent selon le besoin réel.", "Turn an idea into a first usable version: a core workflow, accounts and an admin area. Add integrations and subscriptions when the product requires them."),
    delivery: [
      l("Cadrage du premier périmètre et validation des parcours prioritaires.", "Scope the first release and agree on its priority user flows."),
      l("Comptes, rôles et séparation des données entre entreprises si le produit le demande.", "Accounts, roles and separation of company data when the product requires it."),
      l("Démo testable et liste claire de ce qui reste à valider avant la production.", "A testable demo and a clear list of checks before production."),
    ],
    question: l("Est-ce que je dois définir toutes les fonctions avant de commencer ?", "Must every feature be defined before work starts?"),
    answer: l("Non. Définissons d’abord quel problème le premier client doit pouvoir résoudre, puis ce qu’il faut réellement pour tester ce parcours.", "No. Start with the problem a first customer must solve, then define what is needed to test that workflow."),
    example: { slug: "asbine", name: "Asbine", text: l("Démo d’un chat web configurable par entreprise, avec reprise par l’équipe.", "A demo of configurable business web chat with human handoff.") },
  },
  {
    slug: "maintenance-web",
    name: l("Maintenance et évolution de site web", "Website and application maintenance"),
    description: l("Corrigez un bug, remettez un formulaire en service, améliorez un parcours ou reliez votre application à un autre outil sans reconstruire tout le site.", "Fix a bug, restore a form, improve a user flow or connect an application to another tool without rebuilding everything."),
    delivery: [
      l("Diagnostic avec reproduction du problème, priorités et estimation avant modification.", "A diagnosis, reproduction steps, priorities and an estimate before changing anything."),
      l("Corrections ou intégrations testées sur un environnement séparé quand il existe.", "Fixes or integrations tested in a separate environment when available."),
      l("Sauvegarde, vérification des parcours concernés et procédure de retour arrière.", "Backup, checks of the affected flows, and a rollback plan."),
    ],
    question: l("Quels éléments faut-il pour une première estimation ?", "What do you need for a first estimate?"),
    answer: l("Le lien, le comportement attendu, ce que vous voyez à la place et les étapes pour le reproduire. N’envoyez pas de mot de passe dans le premier message.", "Send the link, the expected behaviour, what happens instead and the steps to reproduce it. Do not send a password in the first message."),
    example: { slug: "success", name: "SUCCESS", text: l("Exemple de maintenance et d’évolution Angular chez OM Consulting Group, sans données internes.", "An example of Angular maintenance and feature work at OM Consulting Group, with no internal data.") },
  },
];
