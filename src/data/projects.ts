import type { T } from "../i18n/ui";

export type TagKey = "brand" | "logo" | "system" | "type" | "print";

export const TAGS: Record<TagKey, T> = {
  brand: { en: "Brand Identity", fr: "Identité de marque" },
  logo: { en: "Logo Design", fr: "Logo" },
  system: { en: "Visual System", fr: "Système visuel" },
  type: { en: "Typography", fr: "Typographie" },
  print: { en: "Print", fr: "Imprimé" },
};

export interface Project {
  slug: string;
  name: string;
  /** Colour used for the project title and section labels. */
  accent: string;
  tags: TagKey[];
  tagline: T;
  scope: T;
  challenge: T;
  approach: T;
  made: T;
  /** First image is the cover (home grid, work hover preview, case-study hero). */
  images: string[];
  /** false = listed on /work as "coming soon" but no case-study page is built. */
  published: boolean;
}

const img = (slug: string, files: string[]) => files.map((f) => `/images/work/${slug}/${f}`);

export const projects: Project[] = [
  {
    slug: "izzo-beauty",
    name: "Izzo Beauty",
    accent: "#7C313D",
    tags: ["brand", "logo", "system", "type", "print"],
    tagline: {
      en: "An expressive mark for an expressive brand",
      fr: "Une signature expressive pour une marque expressive",
    },
    scope: {
      en: "Brand identity, logo design, print materials",
      fr: "Identité de marque, logo, imprimés",
    },
    challenge: {
      en: "An identity as confident as Izzo's practice, versatile enough for different brand applications. Nothing that looked like every other salon on the block. The brief called for a flexible system that could show up in many different ways while always feeling unmistakably the same. Modern enough to attract a crowd; personal enough to feel like a person, not just a business.",
      fr: "Une identité aussi assurée que la pratique d'Izzo, assez polyvalente pour toutes ses applications. Rien qui ressemble aux autres salons du coin. Le mandat demandait un système flexible, capable de se décliner de mille façons tout en restant immédiatement reconnaissable. Assez moderne pour attirer du monde; assez personnel pour avoir l'air d'une personne, pas juste d'une entreprise.",
    },
    approach: {
      en: "The brief called for something personal. We went bold and typographic, rooting the visual language in a monochrome palette that lets the personality come through in the copy rather than decoration. The business card is direct, a little cheeky, and confident with a nod to Toronto culture.",
      fr: "Le mandat appelait quelque chose de personnel. On a misé sur une approche typographique audacieuse, ancrée dans une palette monochrome qui laisse la personnalité passer par les mots plutôt que par la décoration. La carte d'affaires est directe, un peu effrontée et assurée, avec un clin d'œil à la culture torontoise.",
    },
    made: {
      en: "We designed the logo, brand identity, and business cards, building a typographic system bold enough to work as a stamp and refined enough for print. The result is an identity that feels like a person, not just a business.",
      fr: "On a conçu le logo, l'identité de marque et les cartes d'affaires, avec un système typographique assez fort pour servir d'étampe et assez raffiné pour l'imprimé. Le résultat : une identité qui a l'air d'une personne, pas juste d'une entreprise.",
    },
    images: img("izzo-beauty", ["01.jpg", "02.png", "03.jpg", "04.jpg", "05.jpg"]),
    published: true,
  },
  {
    slug: "ok-kollective",
    name: "ok kollective",
    accent: "#EF5A29",
    tags: ["brand", "logo", "system"],
    tagline: {
      en: "Designing your own brand is the hardest brief there is.",
      fr: "Concevoir sa propre marque, c'est le mandat le plus difficile qui soit.",
    },
    scope: {
      en: "Brand identity, logo design, typography, motion language, website",
      fr: "Identité de marque, logo, typographie, langage de mouvement, site web",
    },
    challenge: {
      en: "We needed to build the identity for our studio, one that could signal craft and personality.",
      fr: "On devait bâtir l'identité de notre propre studio, une identité qui affiche à la fois le métier et la personnalité.",
    },
    approach: {
      en: "We leaned into the name itself. The \"ok\" became the main concept: casual confidence, the kind of reassurance that comes from genuine capability. The identity and website copy were also created to revolve around this concept. The overlapping letterforms in the logo are a diagram of two ideas meeting.",
      fr: "On s'est appuyés sur le nom lui-même. Le « ok » est devenu le concept central : une confiance décontractée, le genre d'assurance qui vient d'une vraie compétence. L'identité et les textes du site tournent aussi autour de cette idée. Les lettres qui se chevauchent dans le logo illustrent deux idées qui se rencontrent.",
    },
    made: {
      en: "We developed the logo, color palette, typography, and motion language, creating a visual identity that reflects the agency's playful yet strategic approach. The result is a flexible, personality-driven identity that represents how the agency thinks, works, and collaborates.",
      fr: "On a développé le logo, la palette de couleurs, la typographie et le langage de mouvement, pour une identité visuelle qui reflète l'approche ludique mais stratégique du studio. Le résultat : une identité flexible, portée par la personnalité, qui représente notre façon de penser, de travailler et de collaborer.",
    },
    images: img("ok-kollective", ["01.jpg", "02.webp", "03.webp", "04.webp", "05.webp"]),
    published: true,
  },
  {
    slug: "le-saint-michel",
    name: "Le Saint Michel",
    accent: "#E4563F",
    tags: ["brand", "logo", "type", "print"],
    tagline: {
      en: "Earns its place in the room before a word is spoken.",
      fr: "Elle mérite sa place dans la salle avant qu'un mot soit prononcé.",
    },
    scope: {
      en: "Brand identity, typography system, print materials",
      fr: "Identité de marque, système typographique, imprimés",
    },
    challenge: {
      en: "Le Saint Michel needed to walk a fine line, refined enough to honour the cuisine, approachable enough not to feel intimidating. The restaurant needed an identity that felt rooted in French heritage without being stiff or dated.",
      fr: "Le Saint Michel devait trouver le juste équilibre : assez raffiné pour honorer la cuisine, assez accessible pour ne pas intimider. Le restaurant avait besoin d'une identité ancrée dans l'héritage français, sans être guindée ni datée.",
    },
    approach: {
      en: "We leaned into typography as the primary brand expression, the kind of considered, editorial type treatment you'd find in a classic brasserie, but with enough warmth to feel genuinely welcoming.",
      fr: "On a fait de la typographie l'expression principale de la marque : un traitement éditorial et réfléchi, comme dans une brasserie classique, avec assez de chaleur pour être vraiment accueillant.",
    },
    made: {
      en: "We developed the logo, typography system, and print materials, treating every touchpoint as an extension of the experience itself. The result is an identity that feels considered without being stiff, the kind of brand that earns its place in the room before a word is spoken.",
      fr: "On a développé le logo, le système typographique et les imprimés, en traitant chaque point de contact comme un prolongement de l'expérience. Le résultat : une identité soignée sans être rigide, le genre de marque qui mérite sa place dans la salle avant qu'un mot soit prononcé.",
    },
    images: img("le-saint-michel", ["01.jpg", "02.jpg", "03.png", "04.jpg", "05.jpg", "06.jpg", "07.jpg"]),
    published: true,
  },
  {
    slug: "formwerk-berlin",
    name: "Formwerk Berlin",
    accent: "#EF3E35",
    tags: ["brand", "logo", "system", "print"],
    tagline: {
      en: "Built the way Bauhaus built — every element justified by function.",
      fr: "Construit comme le Bauhaus construisait : chaque élément justifié par sa fonction.",
    },
    scope: {
      en: "Brand identity, visual system, signage, posters, business cards, tickets, print collateral",
      fr: "Identité de marque, système visuel, signalétique, affiches, cartes d'affaires, billets, imprimés",
    },
    challenge: {
      en: "A museum dedicated to Bauhaus design needs an identity that can hold its own next to the work it presents. Too reverent and it disappears into the archive. Too contemporary and it undermines the institution's credibility.",
      fr: "Un musée consacré au design du Bauhaus a besoin d'une identité qui tient sa place à côté des œuvres qu'il présente. Trop révérencieuse, elle disparaît dans l'archive. Trop contemporaine, elle mine la crédibilité de l'institution.",
    },
    approach: {
      en: "The visual system was built on the same principles the museum celebrates: grid, geometry, hierarchy, restraint. Rather than referencing Bauhaus aesthetically, we worked the way Bauhaus worked: every element justified by function, nothing added for decoration. The tagline Bauhaus Neustart, a new beginning, shaped how the system was designed to feel: historical roots, forward momentum.",
      fr: "Le système visuel repose sur les principes mêmes que le musée célèbre : grille, géométrie, hiérarchie, retenue. Plutôt que d'imiter l'esthétique du Bauhaus, on a travaillé comme le Bauhaus : chaque élément justifié par sa fonction, rien d'ajouté pour décorer. La signature Bauhaus Neustart, un nouveau départ, a guidé le ton du système : des racines historiques, un élan vers l'avant.",
    },
    made: {
      en: "Formwerk Berlin explores the development of a contemporary visual identity across signage, layout structures, and environmental design to ensure clarity, consistency, and adaptability at multiple scales. At its core, the brief was to create a brand that felt modern, functional, Bauhaus inspired. Built from geometric forms, bold typography, and modular grids, the identity balances structure with flexibility, reflecting both precision and creative movement.",
      fr: "Formwerk Berlin explore le développement d'une identité visuelle contemporaine à travers la signalétique, les structures de mise en page et le design environnemental, pour assurer clarté, cohérence et adaptabilité à toutes les échelles. Au fond, le mandat était de créer une marque moderne, fonctionnelle, inspirée du Bauhaus. Construite à partir de formes géométriques, d'une typographie forte et de grilles modulaires, l'identité équilibre structure et flexibilité, entre précision et mouvement créatif.",
    },
    images: img("formwerk-berlin", ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg"]),
    published: true,
  },
  {
    // The case-study page for Based Clothing returns a 404 on the live Framer site,
    // so it's listed as "coming soon" here. Fill in the copy + images and set published: true.
    slug: "based-clothing",
    name: "Based Clothing",
    accent: "#F15B29",
    tags: ["brand", "logo", "print"],
    tagline: { en: "", fr: "" },
    scope: { en: "Brand identity, logo design, print materials", fr: "Identité de marque, logo, imprimés" },
    challenge: { en: "", fr: "" },
    approach: { en: "", fr: "" },
    made: { en: "", fr: "" },
    images: [],
    published: false,
  },
];

export const featured = ["izzo-beauty", "ok-kollective", "le-saint-michel", "formwerk-berlin"]
  .map((s) => projects.find((p) => p.slug === s)!);

export const published = projects.filter((p) => p.published);
