import type { Metadata } from "next";
import Link from "next/link";
import Generator from "@/components/Generator";
import { artworkDataUrl, serializeSettings, type GeneratorSettings } from "@/lib/generator";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: {
    absolute: "Custom Cover Text Presets & SVG/PNG Export Studio | I Am Music Font",
  },
  description:
    "Tune custom cover-text parameters (scale 54–120px, tracking -2 to 8px, stretch 0.90×–1.35×), load 8 ready-made presets, share exact URL settings, and compare real 1200×800 SVG vs PNG exports.",
  keywords: [
    "i am music font generator",
    "custom cover text generator",
    "layered text presets",
    "double layer svg png export",
    "cover typography parameters",
  ],
  alternates: { canonical: "/i-am-music-font-generator" },
  openGraph: {
    title: "Custom Cover Text Presets & SVG/PNG Export Studio | I Am Music Font",
    description:
      "Load ready-made layered cover-text presets, fine-tune scale, tracking and stretch, and export matched 1200×800 PNG or editable SVG locally.",
    type: "website",
    url: `${siteUrl}/i-am-music-font-generator`,
    siteName: "I Am Music Font",
  },
};

const EXPORT_RECIPES: {
  name: string;
  useCase: string;
  settings: GeneratorSettings;
}[] = [
  {
    name: "Dark Sleeve Default",
    useCase: "Balanced album-cover lockup with moderate serif overlap.",
    settings: { text: "I AM MUSIC", mode: "dark", size: 86, tracking: 1, stretch: 1.08 },
  },
  {
    name: "Acid Teaser Banner",
    useCase: "High-contrast neon ground with wider tracking and 1.15× front stretch.",
    settings: { text: "NO SIGNAL", mode: "acid", size: 90, tracking: 2, stretch: 1.15 },
  },
  {
    name: "Parchment Editorial",
    useCase: "Tighter print-style tracking with heavier 1.20× serif distortion.",
    settings: { text: "FUTURE CLASSIC", mode: "paper", size: 78, tracking: 0.5, stretch: 1.2 },
  },
];

const faqs = [
  {
    question: "How do shareable preset links work?",
    answer:
      "Clicking Share link copies a URL to /i-am-music-font-generator containing text, mode, size, tracking and stretch query parameters. Legacy text-only (?text=...) links continue to work using default slider values, and out-of-range numbers are automatically clamped and snapped to slider steps.",
  },
  {
    question: "Do the preview, SVG download and PNG download render identically?",
    answer:
      "Yes on the same device. Preview cards, preset thumbnails, SVG downloads and PNG Canvas rasterization all use the exact same 1200×800 SVG output from the shared renderer. Preview corner labels are UI overlays and are excluded from downloads.",
  },
  {
    question: "Can I export with a transparent background or custom canvas size?",
    answer:
      "Not currently. Both PNG and SVG exports use a fixed 1200×800 opaque artboard filled with the selected palette background (Obsidian, Parchment or Acid). If you need transparency or a square 3000×3000 cover canvas, export the SVG and remove the background <rect> in Illustrator, Figma or Inkscape.",
  },
  {
    question: "Why does the SVG file depend on system fonts?",
    answer:
      "Exported SVGs keep both typography layers as editable <text> elements using Impact / Arial Narrow and Georgia / Times New Roman. Fonts are not embedded or converted to paths, so opening the SVG on another device may fall back to different local fonts unless you outline the text first.",
  },
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const howToStructuredData = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to tune cover text presets and export PNG or SVG",
  description:
    "Load a preset or enter custom cover text, adjust scale, letter spacing and front stretch, and export matched 1200×800 PNG or editable SVG locally in your browser.",
  url: `${siteUrl}/i-am-music-font-generator`,
  step: [
    {
      "@type": "HowToStep",
      name: "Pick a preset or enter custom text",
      text: "Click one of the 8 ready-made presets or enter up to 32 characters in the phrase field (auto-uppercased).",
    },
    {
      "@type": "HowToStep",
      name: "Select an opaque palette",
      text: "Choose Obsidian (#0d0d0e), Parchment (#e9e1d1) or Acid (#d8ff46) to set the 1200×800 artboard background and ink contrast.",
    },
    {
      "@type": "HowToStep",
      name: "Dial in layer parameters",
      text: "Adjust Background scale (54–120px, step 1), Letter spacing (-2 to 8px, step 0.5) and Front stretch (0.90×–1.35×, step 0.01).",
    },
    {
      "@type": "HowToStep",
      name: "Export PNG, SVG or a share link",
      text: "Download a 1200×800 PNG for immediate posting, an editable SVG for vector editing, or copy a share link preserving all 5 parameters.",
    },
  ],
};

export default function GeneratorPage() {
  return (
    <main className="content-page gen-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([faqStructuredData, howToStructuredData]) }}
      />

      {/* ---- Top bar ---- */}
      <header className="content-header">
        <Link className="brand" href="/">
          <span className="brand-mark">IAM</span>
          <span className="brand-name">I AM MUSIC FONT</span>
        </Link>
        <nav className="content-nav" aria-label="Studio navigation">
          <a href="#generator">Studio</a>
          <a href="#recipes">Export samples</a>
          <a href="#export-specs">SVG vs PNG</a>
          <Link href="/i-am-music-font">Font &amp; licensing</Link>
        </nav>
      </header>

      {/* ---- Hero (differentiated from /) ---- */}
      <section className="gen-hero">
        <p className="eyebrow">Cover text studio · 8 presets · Shareable URLs</p>
        <h1>
          Custom Cover Text<br />
          <em>Presets &amp; Export Studio</em>
        </h1>
        <p className="gen-hero-lede">
          Fine-tune layered cover lettering with exact numeric controls, load ready-made preset recipes, copy full parameter URLs, and compare real 1200×800 SVG and PNG outputs rendered locally in your browser.
        </p>
        <div className="gen-hero-badges">
          <span>1200 × 800 ARTBOARD</span>
          <span>8 PRESETS</span>
          <span>FULL URL SHARE</span>
          <span>LOCAL PNG + SVG</span>
        </div>
      </section>

      {/* ---- Interactive Studio + Presets ---- */}
      <section className="gen-tool-section" id="generator">
        <Generator showPresets />
      </section>

      {/* ---- Real Export Samples & Parameter Comparison ---- */}
      <article className="gen-article">
        <div className="article-rule" />

        <section id="recipes" style={{ maxWidth: "none" }}>
          <h2>Real export samples &amp; <em>parameter recipes</em></h2>
          <p>
            Each sample below is rendered live by the same <code>createArtworkSvg</code> engine used for downloads. Click any recipe to load its exact parameters into the studio above.
          </p>
          <div className="recipe-grid">
            {EXPORT_RECIPES.map((recipe) => {
              const query = serializeSettings(recipe.settings);
              return (
                <div key={recipe.name} className="recipe-card">
                  <div className="recipe-preview">
                    <img
                      src={artworkDataUrl(recipe.settings)}
                      width={1200}
                      height={800}
                      alt={`${recipe.settings.text} ${recipe.settings.mode} cover text sample`}
                    />
                  </div>
                  <h3 className="recipe-title">{recipe.name}</h3>
                  <p className="recipe-meta">
                    {recipe.useCase}
                    <br />
                    <code>
                      mode={recipe.settings.mode} · size={recipe.settings.size} · tracking={recipe.settings.tracking} · stretch={recipe.settings.stretch.toFixed(2)}×
                    </code>
                  </p>
                  <Link className="recipe-link" href={`/i-am-music-font-generator?${query}#generator`}>
                    Load recipe in studio ↗
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        <section id="export-specs" style={{ maxWidth: "none" }}>
          <h2>SVG vs PNG <em>export comparison</em></h2>
          <p>
            Both export buttons read the exact same 1200×800 SVG source, so typography scale and stretch match on your device. Choose the format based on whether you need pixel lock-in or further vector editing:
          </p>
          <div className="spec-table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Attribute</th>
                  <th>PNG export</th>
                  <th>SVG export</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Canvas size</strong></td>
                  <td>Fixed 1200 × 800 px raster</td>
                  <td>1200 × 800 viewBox (scales cleanly in editors)</td>
                </tr>
                <tr>
                  <td><strong>Background</strong></td>
                  <td>Opaque palette fill (Obsidian, Parchment or Acid)</td>
                  <td>Opaque <code>&lt;rect&gt;</code> fill (removable in vector editors)</td>
                </tr>
                <tr>
                  <td><strong>Font behavior</strong></td>
                  <td>Baked into pixels via browser Canvas — identical on every device</td>
                  <td>Editable <code>&lt;text&gt;</code> using system fonts (not embedded or outlined); convert to outlines before print handoff</td>
                </tr>
                <tr>
                  <td><strong>Best for</strong></td>
                  <td>Social posts, thumbnails, profile headers, messaging</td>
                  <td>Album cover layouts, posters, swapping fonts or removing the background rect in Figma/Illustrator</td>
                </tr>
                <tr>
                  <td><strong>Privacy</strong></td>
                  <td>100% client-side in your browser</td>
                  <td>100% client-side in your browser</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Parameter ranges &amp; share URL format</h2>
          <p>
            Every slider maps directly to a validated URL parameter so teams and designers can exchange exact cover-text settings without screenshots:
          </p>
          <ol className="step-list">
            <li>
              <strong>text (max 32 chars).</strong> Control characters are normalized to spaces and converted to uppercase. Empty text falls back to <code>YOUR TEXT</code> in the artwork.
            </li>
            <li>
              <strong>mode (dark | paper | acid).</strong> Switches the opaque ground and foreground ink between Obsidian, Parchment and Acid.
            </li>
            <li>
              <strong>size (54–120, step 1).</strong> Controls the base typography scale of both layers proportionally across the 1200×800 artboard.
            </li>
            <li>
              <strong>tracking (-2–8, step 0.5).</strong> Sets letter spacing on the condensed back layer and half that offset on the italic serif front layer.
            </li>
            <li>
              <strong>stretch (0.90–1.35, step 0.01).</strong> Applies horizontal scaling around the canvas center <code>(600, 430)</code> to the 42%-opacity serif overlay.
            </li>
          </ol>
        </section>

        <section className="callout">
          <span>FONT &amp; LICENSING NOTES</span>
          <strong>Need typeface specs or commercial licensing details?</strong>
          <p>
            This studio is an unofficial browser tool and does not distribute TTF/OTF font files or grant commercial font licenses. Review the complete layer stack, system-font caveats and usage boundaries in our{" "}
            <Link className="inline-link" href="/i-am-music-font">
              I Am Music font specs &amp; licensing guide
            </Link>
            , or return to the{" "}
            <Link className="inline-link" href="/">
              I Am Music Font home page
            </Link>
            .
          </p>
        </section>

        {/* ---- FAQ ---- */}
        <section className="article-faq" id="faq">
          <h2>Studio &amp; export FAQ</h2>
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </section>
      </article>

      {/* ---- Footer ---- */}
      <footer className="content-footer">
        <Link href="/">← I Am Music Font home</Link>
        <Link href="/i-am-music-font">Font specs &amp; licensing →</Link>
        <Link href="/make/no-signal">NO SIGNAL example →</Link>
        <Link href="/album-cover-text-style">Album cover guide →</Link>
        <Link href="/privacy">Privacy</Link>
      </footer>
      <div className="ad-slot" aria-hidden="true"></div>
    </main>
  );
}
