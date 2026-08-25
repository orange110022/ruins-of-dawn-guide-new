export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
};

export const localeFlags: Record<Locale, string> = {
  en: "EN",
  es: "ES",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type Dict = {
  nav: {
    home: string;
    guide: string;
    builds: string;
    gear: string;
    resources: string;
    review: string;
    steam: string;
    menu: string;
    close: string;
  };
  dropdown: {
    beginner: string;
    forging: string;
    runes: string;
    riftBosses: string;
    bestBuilds: string;
    warriorEndgame: string;
    legendaryGear: string;
    ruinGems: string;
  };
  ui: {
    language: string;
    lastUpdated: string;
    onThisPage: string;
    backToHub: string;
    backToTop: string;
    viewOnSteam: string;
    quickFacts: string;
    sources: string;
    sourcesNote: string;
    disclaimer: string;
    breadcrumbHome: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundCta: string;
    switchTo: string;
  };
  home: {
    heroTag: string;
    heroSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    metaLabel: string;
  };
  categories: Record<string, string>;
};

const en: Dict = {
  nav: {
    home: "Home",
    guide: "Guide",
    builds: "Builds",
    gear: "Gear",
    resources: "Resources",
    review: "Review",
    steam: "Steam",
    menu: "Menu",
    close: "Close",
  },
  dropdown: {
    beginner: "Beginner Tips",
    forging: "Forging Guide",
    runes: "Rune Crafting",
    riftBosses: "Rift Invasion Bosses",
    bestBuilds: "Best Builds (Tier List)",
    warriorEndgame: "Warrior Endgame Build",
    legendaryGear: "Legendary Gear Farming",
    ruinGems: "Ruin Gems Fast Farm",
  },
  ui: {
    language: "Language",
    lastUpdated: "Updated",
    onThisPage: "On this page",
    backToHub: "Back to hub",
    backToTop: "Back to top",
    viewOnSteam: "View on Steam",
    quickFacts: "Quick facts",
    sources: "Sources & references",
    sourcesNote:
      "This guide is a community effort. Mechanics are verified against in-game behavior and the sources below.",
    disclaimer:
      "Unofficial fan site. Ruins of Dawn is a trademark of its respective owner. Not affiliated with the developer or Steam.",
    breadcrumbHome: "Home",
    notFoundTitle: "SIGNAL LOST — 404",
    notFoundBody:
      "The page you are looking for was consumed by the rifts. Return to the beacon before the demons find you.",
    notFoundCta: "Return to home",
    switchTo: "Switch language",
  },
  home: {
    heroTag: "// UNOFFICIAL COMMUNITY GUIDE & WIKI",
    heroSubtitle:
      "Loot-driven isometric ARPG by a solo developer. Switch classes anytime, forge god-tier gear, conquer rifts, ruins and trials — alone or in co-op.",
    ctaPrimary: "Open the Guide",
    ctaSecondary: "Read the Review",
    metaLabel: "SYSTEM ONLINE",
  },
  categories: {
    "Game Basics": "Game Basics",
    Guide: "Guide",
    "Gear & Forging": "Gear & Forging",
    "Class Builds": "Class Builds",
    "Dungeon & Challenges": "Dungeon & Challenges",
    Resources: "Resources",
  },
};

const es: Dict = {
  nav: {
    home: "Inicio",
    guide: "Guías",
    builds: "Builds",
    gear: "Equipo",
    resources: "Recursos",
    review: "Análisis",
    steam: "Steam",
    menu: "Menú",
    close: "Cerrar",
  },
  dropdown: {
    beginner: "Consejos para principiantes",
    forging: "Guía de forja",
    runes: "Fabricación de runas",
    riftBosses: "Jefes de invasión del RIFT",
    bestBuilds: "Mejores builds (tier list)",
    warriorEndgame: "Build final de Guerrero",
    legendaryGear: "Farmeo de equipo legendario",
    ruinGems: "Farmeo rápido de gemas",
  },
  ui: {
    language: "Idioma",
    lastUpdated: "Actualizado",
    onThisPage: "En esta página",
    backToHub: "Volver al índice",
    backToTop: "Volver arriba",
    viewOnSteam: "Ver en Steam",
    quickFacts: "Datos rápidos",
    sources: "Fuentes y referencias",
    sourcesNote:
      "Esta guía es un esfuerzo comunitario. Las mecánicas se verifican con el comportamiento del juego y las fuentes siguientes.",
    disclaimer:
      "Sitio de fans no oficial. Ruins of Dawn es una marca de su respectivo propietario. Sin afiliación con el desarrollador ni Steam.",
    breadcrumbHome: "Inicio",
    notFoundTitle: "SEÑAL PERDIDA — 404",
    notFoundBody:
      "La página que buscas fue consumida por los rifts. Vuelve al baluarte antes de que los demonios te encuentren.",
    notFoundCta: "Volver al inicio",
    switchTo: "Cambiar idioma",
  },
  home: {
    heroTag: "// GUÍA Y WIKI COMUNITARIA NO OFICIAL",
    heroSubtitle:
      "ARPG isométrico centrado en el loot, creado por un desarrollador en solitario. Cambia de clase en cualquier momento, forja equipo divino y conquista rifts, ruinas y pruebas — solo o en cooperativo.",
    ctaPrimary: "Abrir la guía",
    ctaSecondary: "Leer el análisis",
    metaLabel: "SISTEMA EN LÍNEA",
  },
  categories: {
    "Game Basics": "Fundamentos",
    Guide: "Guías",
    "Gear & Forging": "Equipo y forja",
    "Class Builds": "Builds de clase",
    "Dungeon & Challenges": "Mazmorras y desafíos",
    Resources: "Recursos",
  },
};

const dictionaries: Record<Locale, Dict> = { en, es };

export function getDictionary(locale: Locale): Dict {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export function localizedPath(path: string, locale: Locale): string {
  const clean = path === "/" ? "" : path;
  return `/${locale}${clean}`;
}
