export type Lang = "en" | "fr";
export const LANGS: Lang[] = ["en", "fr"];

/** Bilingual string. */
export type T = { en: string; fr: string };

/** Build a URL for a page in a given language. English has no prefix. */
export function href(lang: Lang, path: string): string {
  const clean = path === "/" ? "/" : "/" + path.replace(/^\/+|\/+$/g, "");
  if (lang === "en") return clean;
  return clean === "/" ? "/fr/" : "/fr" + clean;
}

/** Strip the /fr prefix so we can link to the same page in the other language. */
export function stripLang(pathname: string): string {
  const p = pathname.replace(/^\/fr(?=\/|$)/, "") || "/";
  return p;
}

export function langFromPath(pathname: string): Lang {
  return /^\/fr(\/|$)/.test(pathname) ? "fr" : "en";
}

export const ui = {
  nav: {
    home: { en: "home", fr: "accueil" },
    work: { en: "work", fr: "projets" },
    archive: { en: "visual archive", fr: "archive visuelle" },
    services: { en: "services", fr: "services" },
    about: { en: "about us", fr: "à propos" },
    contact: { en: "contact", fr: "contact" },
  },
  cta: {
    title: { en: "ok, let's build<br>something.", fr: "ok, on crée<br>quelque chose." },
    body: {
      en: "Tell us about your project.<br>We'll review everything and be in touch within 2 business days.",
      fr: "Parlez-nous de votre projet.<br>On regarde tout et on vous revient d'ici 2 jours ouvrables.",
    },
    bodyServices: {
      en: "Not sure what you need? That's a fine place to start. Tell us about your business and what you're trying to solve. We'll figure out the rest together.<br><br>We'll review everything and be in touch within 2 business days.",
      fr: "Pas certain de ce dont vous avez besoin? C'est un bon point de départ. Parlez-nous de votre entreprise et de ce que vous cherchez à régler. On trouvera le reste ensemble.<br><br>On regarde tout et on vous revient d'ici 2 jours ouvrables.",
    },
    button: { en: "start a project", fr: "démarrer un projet" },
  },
  footer: {
    rights: { en: "all rights reserved", fr: "tous droits réservés" },
  },
  clients: { en: "we've collaborated with", fr: "ils nous ont fait confiance" },
  langSwitch: { en: "FR", fr: "EN" },
  langSwitchLabel: { en: "Voir en français", fr: "View in English" },
  skip: { en: "Skip to content", fr: "Aller au contenu" },
} as const;
