import type { T } from "../i18n/ui";

/**
 * Client logos, in the order they scroll.
 * - hover: optional colour version that fades in on hover
 * - scale: optional optical correction. 1 = automatic size. Try 0.85 for a logo
 *   that looks too heavy/bold, 1.15 for one that looks too light/thin.
 */
export const clients: { src: string; hover?: string; scale?: number }[] = [
  { src: "/images/clients/01.svg", hover: "/images/clients/01-hover.svg" },              // AIDA
  { src: "/images/clients/02.svg", hover: "/images/clients/02-hover.svg", scale: 0.9 },  // CLF (very solid)
  { src: "/images/clients/03.svg", hover: "/images/clients/03-hover.svg" },
  { src: "/images/clients/04.svg", hover: "/images/clients/04-hover.svg" },              // destination
  { src: "/images/clients/05.svg", hover: "/images/clients/05-hover.svg", scale: 1.1 },  // Expansion Dieppe (thin lines)
  { src: "/images/clients/06.svg", hover: "/images/clients/06-hover.svg", scale: 0.7 },              // LAMTRAC
  { src: "/images/clients/07.svg", hover: "/images/clients/07-hover.svg", scale: 0.8 },  // ok mark (very solid)
  { src: "/images/clients/08.svg", hover: "/images/clients/08-hover.svg" },              // acadienne
  { src: "/images/clients/09.svg", hover: "/images/clients/09-hover.svg" },              // Shippagan
  { src: "/images/clients/10.svg", hover: "/images/clients/10-hover.svg", scale: 0.9 },  // star
  { src: "/images/clients/11.svg" },                                                     // Restigouche
  { src: "/images/clients/12.svg", hover: "/images/clients/12-hover.svg", scale: .8 },              // VIVIFY
  { src: "/images/clients/13.svg", hover: "/images/clients/13-hover.svg" },              // Tempo Music
];

export const archive = [
  "01.jpg", "02.png", "03.jpg", "04.png", "05.jpg",
  "06.png", "07.jpg", "08.png", "09.png", "10.jpg",
].map((f, i) => ({ src: `/images/archive/${f}`, alt: `Visual archive ${i + 1}` }));

export const services: { name: T; title: T; body: T[]; builtFor: T }[] = [
  {
    name: { en: "brand<br>identity", fr: "identité<br>de marque" },
    title: { en: "The foundation everything runs on", fr: "La fondation sur laquelle tout repose" },
    body: [
      {
        en: "We develop the visual system your business is built on — the mark, the colour system, the typography, the rules that make it hold together across every surface it'll ever touch.",
        fr: "On développe le système visuel sur lequel votre entreprise se bâtit — la signature, les couleurs, la typographie, les règles qui la gardent cohérente sur toutes les surfaces qu'elle touchera.",
      },
      {
        en: "A full identity might cover logo design, colour and type specifications, brand guidelines, and asset delivery. A focused engagement might be a mark and nothing else.",
        fr: "Une identité complète peut inclure le logo, les spécifications de couleurs et de typographie, un guide de marque et la livraison des fichiers. Un mandat ciblé peut se limiter à une signature, rien d'autre.",
      },
      { en: "We scope it to what you actually need.", fr: "On ajuste la portée à ce dont vous avez réellement besoin." },
    ],
    builtFor: {
      en: "founders launching something new, businesses that have outgrown their current brand, anyone who needs a system that scales.",
      fr: "les fondateurs qui lancent quelque chose de nouveau, les entreprises qui ont dépassé leur image actuelle, toute personne qui a besoin d'un système qui grandit avec elle.",
    },
  },
  {
    name: { en: "print &amp;<br>editorial", fr: "imprimé &amp;<br>éditorial" },
    title: { en: "For brands that live in the physical world", fr: "Pour les marques qui vivent dans le monde physique" },
    body: [
      {
        en: "Business cards, stationery, packaging, signage, publications, menus — anything that needs to hold up when you're holding it.",
        fr: "Cartes d'affaires, papeterie, emballages, signalétique, publications, menus — tout ce qui doit tenir la route une fois entre vos mains.",
      },
      {
        en: "We treat print as a design problem, not a production task. Every decision about paper, finish, size, and format is intentional.",
        fr: "On traite l'imprimé comme un problème de design, pas comme une tâche de production. Chaque choix de papier, de fini, de taille et de format est réfléchi.",
      },
    ],
    builtFor: {
      en: "brands with a physical presence, product companies, hospitality, retail, anyone where the tangible matters.",
      fr: "les marques avec une présence physique, les entreprises de produits, la restauration et l'hôtellerie, le commerce de détail, partout où le tangible compte.",
    },
  },
  {
    name: { en: "visual<br>storytelling", fr: "récit<br>visuel" },
    title: { en: "For when a brand needs to make people feel something", fr: "Quand une marque doit faire ressentir quelque chose" },
    body: [
      {
        en: "Campaign visuals, photography art direction, exhibition identity, environmental graphics, the work that gives a brand presence in the world beyond a screen or a business card.",
        fr: "Visuels de campagne, direction artistique photo, identité d'exposition, graphisme environnemental : le travail qui donne à une marque une présence au-delà d'un écran ou d'une carte d'affaires.",
      },
    ],
    builtFor: {
      en: "brands launching something, organizations with a story to tell, anyone who needs to communicate something bigger than a logo.",
      fr: "les marques qui lancent quelque chose, les organisations qui ont une histoire à raconter, toute personne qui doit communiquer quelque chose de plus grand qu'un logo.",
    },
  },
  {
    name: { en: "digital<br>&amp; UI", fr: "numérique<br>&amp; UI" },
    title: { en: "When your brand needs to work online", fr: "Quand votre marque doit fonctionner en ligne" },
    body: [
      {
        en: "Marketing sites, landing pages, UI systems for products — designed to the same standard as everything else we build.",
        fr: "Sites vitrines, pages d'atterrissage, systèmes d'interface pour produits — conçus avec la même exigence que tout ce qu'on crée.",
      },
      {
        en: "We don't do SEO, ads, or growth strategy. We design things that look like they were made on purpose.",
        fr: "On ne fait pas de SEO, de publicité ni de stratégie de croissance. On conçoit des choses qui ont l'air faites exprès.",
      },
    ],
    builtFor: {
      en: "startups building their first web presence, companies refreshing how they show up online, product teams that need design that fits the brand.",
      fr: "les startups qui bâtissent leur première présence web, les entreprises qui rafraîchissent leur image en ligne, les équipes produit qui ont besoin d'un design fidèle à la marque.",
    },
  },
];