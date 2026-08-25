export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://ruinsofdawn.gg";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${basePath}${normalized === "/" ? "" : normalized}`;
}

export const gameInfo = {
  name: "Ruins of Dawn",
  steamAppId: 4364910,
  steamUrl: "https://store.steampowered.com/app/4364910/Ruins_of_Dawn/",
  releaseDate: "2026-08-14",
  releaseDateDisplay: "August 14, 2026",
  price: "$7.99",
  developer: "solo developer (Loot Enthusiast)",
  genres: ["Action RPG", "Loot RPG", "Hack and Slash", "Isometric", "Dark Fantasy"],
  platforms: ["PC (Windows)"],
  languages: ["English", "Simplified Chinese"],
  players: "Single-player, Online Co-op, LAN Co-op",
  minSpecs: {
    os: "Windows 10 / 11 (64-bit)",
    cpu: "Intel Core i7-7700",
    ram: "8 GB RAM",
    gpu: "NVIDIA GTX 1050 Ti",
    dx: "DirectX 12",
    storage: "4 GB available space",
  },
  recSpecs: {
    os: "Windows 10 / 11 (64-bit)",
    cpu: "Intel Core i7-10700K",
    ram: "16 GB RAM",
    gpu: "NVIDIA GTX 4060",
    dx: "DirectX 12",
    storage: "8 GB available space",
  },
};

export function steamUrl(sub: string = ""): string {
  return `https://store.steampowered.com/app/${gameInfo.steamAppId}/${sub}`;
}
