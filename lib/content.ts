export type PageCategory =
  | "Game Basics"
  | "Guide"
  | "Gear & Forging"
  | "Class Builds"
  | "Dungeon & Challenges"
  | "Resources";

export interface PageEntry {
  /** unique slug */
  slug: string;
  /** path to the MDX content file (without extension, relative to content/<locale>/) */
  contentPath: string;
  /** locale-agnostic route under /[locale], e.g. "/guide/beginner-tips" */
  path: string;
  category: PageCategory;
  /** parent hub path for breadcrumbs, null for top-level pages */
  parentPath: string | null;
  title: string;
  shortTitle: string;
  description: string;
  keywords: string[];
  /** for guide hub ordering */
  order: number;
  icon: string;
  accent: "toxic" | "ember" | "blood" | "void";
  updated: string;
}

export const pages: PageEntry[] = [
  // ── 1. Home (own route "/") ─────────────────────────────────────────
  {
    slug: "home",
    contentPath: "home",
    path: "/",
    category: "Game Basics",
    parentPath: null,
    title: "Ruins of Dawn Guide — Wiki, Walkthroughs & Build Database",
    shortTitle: "Home",
    description:
      "What is Ruins of Dawn? Complete beginner-friendly guide to the loot-driven isometric ARPG: classes, forging, rifts, trials, ruins, co-op and more. Released August 14, 2026 on Steam.",
    keywords: ["ruins of dawn", "ruins of dawn game", "ruins of dawn guide"],
    order: 0,
    icon: "sunrise",
    accent: "toxic",
    updated: "2026-08-25",
  },

  // ── 2. Guide hub ────────────────────────────────────────────────────
  {
    slug: "guide-hub",
    contentPath: "guide",
    path: "/guide",
    category: "Guide",
    parentPath: null,
    title: "Ruins of Dawn Guide & Wiki — Complete Walkthrough Hub",
    shortTitle: "Guide Hub",
    description:
      "The complete Ruins of Dawn guide hub: every system explained — beginner tips, forging, rune crafting, legendary gear farming, class builds, rift invasion bosses and resources.",
    keywords: [
      "ruins of dawn guide",
      "ruins of dawn wiki",
      "ruins of dawn walkthrough",
    ],
    order: 1,
    icon: "map",
    accent: "toxic",
    updated: "2026-08-25",
  },

  // ── 3. Beginner tips ────────────────────────────────────────────────
  {
    slug: "beginner-tips",
    contentPath: "guide/beginner-tips",
    path: "/guide/beginner-tips",
    category: "Guide",
    parentPath: "/guide",
    title: "Ruins of Dawn Beginner Tips & New Player Guide",
    shortTitle: "Beginner Tips",
    description:
      "Everything a new player needs for the first hours in Ruins of Dawn: best starting route, class picking, loot filters, salvage, bounties, early mistakes to avoid and hidden mechanics.",
    keywords: [
      "ruins of dawn beginner tips",
      "ruins of dawn new player guide",
      "ruins of dawn early game",
    ],
    order: 2,
    icon: "sprout",
    accent: "toxic",
    updated: "2026-08-25",
  },

  // ── 4. Forging ──────────────────────────────────────────────────────
  {
    slug: "forging",
    contentPath: "guide/forging",
    path: "/guide/forging",
    category: "Gear & Forging",
    parentPath: "/guide",
    title: "Ruins of Dawn Forging Guide — Affixes, Reforging & Gear Upgrades",
    shortTitle: "Forging Guide",
    description:
      "Complete Ruins of Dawn forging guide: how to unlock forging, the kill meter affix system, extracting affixes, tier upgrades, reforging rules, material costs and best forging routes.",
    keywords: [
      "ruins of dawn forging guide",
      "ruins of dawn forging system",
      "ruins of dawn affixes",
    ],
    order: 3,
    icon: "hammer",
    accent: "ember",
    updated: "2026-08-25",
  },

  // ── 5. Legendary gear ───────────────────────────────────────────────
  {
    slug: "legendary-gear",
    contentPath: "gear/legendary-gear",
    path: "/gear/legendary-gear",
    category: "Gear & Forging",
    parentPath: "/guide",
    title: "Ruins of Dawn Legendary Gear Farming — All Drop Locations",
    shortTitle: "Legendary Gear",
    description:
      "Where to farm legendary gear in Ruins of Dawn: all drop sources and locations, drop rates, the best farming routes and how multiplayer scaling boosts your legendary chances.",
    keywords: [
      "ruins of dawn legendary gear farming",
      "ruins of dawn legendary drop rate",
      "ruins of dawn best farming spots",
    ],
    order: 4,
    icon: "crown",
    accent: "ember",
    updated: "2026-08-25",
  },

  // ── 6. Resources hub ────────────────────────────────────────────────
  {
    slug: "resources-hub",
    contentPath: "resources",
    path: "/resources",
    category: "Resources",
    parentPath: null,
    title: "Ruins of Dawn Resources & Materials Farming Guide",
    shortTitle: "Resources Hub",
    description:
      "All Ruins of Dawn materials in one place: forging materials, boss mats, rift keys, ruin gems, skill books and scrolls — what each is used for and the fastest way to farm it.",
    keywords: [
      "ruins of dawn resources farming guide",
      "ruins of dawn materials",
      "ruins of dawn farming",
    ],
    order: 5,
    icon: "backpack",
    accent: "void",
    updated: "2026-08-25",
  },

  // ── 7. Best builds ──────────────────────────────────────────────────
  {
    slug: "best-builds",
    contentPath: "builds",
    path: "/builds",
    category: "Class Builds",
    parentPath: null,
    title: "Ruins of Dawn Best Builds — Current Meta Tier List",
    shortTitle: "Best Builds",
    description:
      "Ruins of Dawn build tier list for the current patch: the strongest Warrior, Mage and Warlock archetypes, mainstream playstyles, budget builds and community off-meta picks.",
    keywords: [
      "ruins of dawn best builds",
      "ruins of dawn tier list",
      "ruins of dawn meta builds",
    ],
    order: 6,
    icon: "swords",
    accent: "blood",
    updated: "2026-08-25",
  },

  // ── 8. Rift invasion bosses ─────────────────────────────────────────
  {
    slug: "rift-invasion-bosses",
    contentPath: "guide/rift-invasion-bosses",
    path: "/guide/rift-invasion-bosses",
    category: "Dungeon & Challenges",
    parentPath: "/guide",
    title: "Ruins of Dawn Rift Invasion Boss Guide — Mechanics & No-Hit Tactics",
    shortTitle: "Rift Invasion Bosses",
    description:
      "Every Rift Invasion boss in Ruins of Dawn explained: phase mechanics, telegraphs and AoE ranges, class-specific tactics and no-hit strategies for maximum rift rewards.",
    keywords: [
      "ruins of dawn rift invasion boss guide",
      "ruins of dawn rift bosses",
      "ruins of dawn invasion mechanics",
    ],
    order: 7,
    icon: "skull",
    accent: "blood",
    updated: "2026-08-25",
  },

  // ── 9. Review ───────────────────────────────────────────────────────
  {
    slug: "review",
    contentPath: "review",
    path: "/review",
    category: "Game Basics",
    parentPath: null,
    title: "Is Ruins of Dawn Worth It? — Honest Review & Verdict",
    shortTitle: "Review",
    description:
      "Is Ruins of Dawn worth $7.99? An honest review covering Steam ratings, pros and cons, playtime value, who should buy it — and who should skip it.",
    keywords: [
      "ruins of dawn review",
      "is ruins of dawn worth it",
      "ruins of dawn worth buying",
    ],
    order: 8,
    icon: "scale",
    accent: "ember",
    updated: "2026-08-25",
  },

  // ── 10. Rune crafting ───────────────────────────────────────────────
  {
    slug: "rune-crafting",
    contentPath: "guide/rune-crafting",
    path: "/guide/rune-crafting",
    category: "Gear & Forging",
    parentPath: "/guide",
    title: "Ruins of Dawn Rune Crafting Guide — Recipes, Sockets & Best Runes",
    shortTitle: "Rune Crafting",
    description:
      "Ruins of Dawn rune crafting explained: rune categories, crafting recipes, socketing rules, stat effects and the best rune setups for Warrior, Mage and Warlock.",
    keywords: [
      "ruins of dawn rune crafting guide",
      "ruins of dawn runes",
      "ruins of dawn rune socketing",
    ],
    order: 9,
    icon: "gem",
    accent: "void",
    updated: "2026-08-25",
  },

  // ── 11. Ruin gems ───────────────────────────────────────────────────
  {
    slug: "ruin-gems",
    contentPath: "resources/ruin-gems",
    path: "/resources/ruin-gems",
    category: "Resources",
    parentPath: "/resources",
    title: "Ruins of Dawn Ruin Gems — Fast Farming Routes & All Sources",
    shortTitle: "Ruin Gems",
    description:
      "How to farm Ruin Gems fast in Ruins of Dawn: every acquisition method, daily caps, rarity tiers, what they unlock and the most efficient multi-character farming routes.",
    keywords: [
      "ruins of dawn ruin gems fast farm",
      "ruins of dawn ruin gems",
      "ruins of dawn ancient ruins unlock",
    ],
    order: 10,
    icon: "diamond",
    accent: "void",
    updated: "2026-08-25",
  },

  // ── 12. Warrior endgame build ───────────────────────────────────────
  {
    slug: "warrior-endgame",
    contentPath: "builds/warrior-endgame",
    path: "/builds/warrior-endgame",
    category: "Class Builds",
    parentPath: "/builds",
    title: "Ruins of Dawn Warrior Endgame Build — Skills, Gear & Rotation",
    shortTitle: "Warrior Endgame",
    description:
      "The definitive Warrior endgame build for Ruins of Dawn: graduation gear, skill allocation, attack-speed crescent slash synergy, stat priorities, rotation and budget alternatives.",
    keywords: [
      "ruins of dawn warrior endgame build",
      "ruins of dawn warrior build",
      "ruins of dawn warrior guide",
    ],
    order: 11,
    icon: "shield",
    accent: "blood",
    updated: "2026-08-25",
  },
];

export function getPage(path: string): PageEntry | undefined {
  return pages.find((p) => p.path === path);
}

export function childrenOf(parentPath: string): PageEntry[] {
  return pages
    .filter((p) => p.parentPath === parentPath && p.slug !== "home")
    .sort((a, b) => a.order - b.order);
}

export function pagesByCategory(category: PageCategory): PageEntry[] {
  return pages
    .filter((p) => p.category === category && p.slug !== "home")
    .sort((a, b) => a.order - b.order);
}

export const categories: PageCategory[] = [
  "Guide",
  "Gear & Forging",
  "Class Builds",
  "Dungeon & Challenges",
  "Resources",
  "Game Basics",
];
