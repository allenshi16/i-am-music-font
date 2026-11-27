export type Mode = "dark" | "paper" | "acid";
export const modes = {
  dark: { label: "Obsidian", background: "#0d0d0e", foreground: "#f0ece4", ink: "#f0ece4" },
  paper: { label: "Parchment", background: "#e9e1d1", foreground: "#141414", ink: "#141414" },
  acid: { label: "Acid", background: "#d8ff46", foreground: "#131313", ink: "#131313" },
};
export interface GeneratorSettings {
  text: string;
  mode: Mode;
  size: number;
  tracking: number;
  stretch: number;
}
export const defaults: GeneratorSettings = { text: "I AM MUSIC", mode: "dark", size: 86, tracking: 1, stretch: 1.08 };
export const limits = {
  size: { min: 54, max: 120, step: 1 },
  tracking: { min: -2, max: 8, step: 0.5 },
  stretch: { min: 0.9, max: 1.35, step: 0.01 },
};
export const exportSize = { width: 1200, height: 800 };

export function normalizeText(value: string) {
  return Array.from(value.replace(/[\u0000-\u001f\u007f]/g, " ").toUpperCase()).slice(0, 32).join("");
}

export function parseSettings(params: Pick<URLSearchParams, "get">, initial: Partial<GeneratorSettings> = {}): GeneratorSettings {
  const seed = { ...defaults, ...initial };
  function number(key: keyof typeof limits) {
    const raw = params.get(key);
    if (raw === null || raw.trim() === "") return seed[key];
    const value = Number(raw);
    if (!Number.isFinite(value)) return seed[key];
    const { min, max, step } = limits[key];
    const bounded = Math.max(min, Math.min(max, value));
    return Number((min + Math.round((bounded - min) / step) * step).toFixed(2));
  }
  const mode = params.get("mode");
  return {
    text: normalizeText(params.get("text") ?? seed.text),
    mode: mode === "dark" || mode === "paper" || mode === "acid" ? mode : seed.mode,
    size: number("size"), tracking: number("tracking"), stretch: number("stretch"),
  };
}

export function serializeSettings(settings: GeneratorSettings) {
  return new URLSearchParams({ text: settings.text, mode: settings.mode, size: String(settings.size), tracking: String(settings.tracking), stretch: String(settings.stretch) }).toString();
}

function escapeXml(value: string) {
  return value.replace(/[<>&'"]/g, (character) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[character]!));
}

/** One self-contained image for preview, presets, SVG download and PNG rasterization.
 * Preserve the former preview's relative type size on a 1200 × 800 artboard.
 * Text remains editable and uses the viewer's system fonts (not outlined paths).
 */
export function createArtworkSvg(settings: GeneratorSettings) {
  const { text, mode, size, tracking, stretch } = settings;
  const palette = modes[mode];
  const safeText = escapeXml(normalizeText(text).trim() || "YOUR TEXT");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${exportSize.width}" height="${exportSize.height}" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="${palette.background}"/><text x="600" y="430" text-anchor="middle" font-family="Impact, 'Arial Narrow', sans-serif" font-weight="700" font-size="${size / 1.8 * 4 / 3}" letter-spacing="${tracking * 4 / 3}" fill="${palette.foreground}">${safeText}</text><text x="600" y="430" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="${size / 2 * 4 / 3}" letter-spacing="${tracking / 2 * 4 / 3}" fill="${palette.ink}" opacity=".42" transform="translate(600 430) scale(${stretch} 1) translate(-600 -430)">${safeText}</text></svg>`;
}

export function artworkDataUrl(settings: GeneratorSettings) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(createArtworkSvg(settings))}`;
}
