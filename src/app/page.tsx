import type { Metadata } from "next";
import Link from "next/link";
import Generator from "@/components/Generator";

export const metadata: Metadata = {
  title: {
    absolute: "I Am Music Font — Free Online Layered Text Generator",
  },
  description:
    "Create I Am Music font layered text free online. Type your phrase, tune scale, tracking, stretch and palette, then export a 1200×800 PNG or editable SVG locally in your browser.",
  keywords: [
    "i am music font",
    "i am music text",
    "i am music logo",
    "i am music typography",
    "double layer font effect",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "I Am Music Font — Free Online Layered Text Generator",
    description:
      "Create I Am Music style double-layer text free in your browser and export 1200×800 PNG or SVG with no sign-up.",
    type: "website",
    siteName: "I Am Music Font",
  },
};

const faqs = [
  {
    question: "What is the I Am Music font?",
    answer:
      "The I Am Music font look is an unofficial two-layer typography treatment inspired by Playboi Carti's album artwork. It is not a single downloadable font file — it pairs a heavy condensed sans-serif back layer (Impact / Arial Narrow) with a horizontally stretched italic serif front layer (Georgia / Times New Roman) at 42% opacity.",
  },
  {
    question: "How do I make I Am Music font text online?",
    answer:
      "Type a short phrase (up to 32 characters; 2–3 uppercase words work best) into the live generator on this page, choose Obsidian, Parchment or Acid, tune background scale (54–120px), letter spacing (-2 to 8px) and front stretch (0.90×–1.35×), then export a 1200×800 PNG or SVG directly in your browser.",
  },
  {
    question: "Is there an official I Am Music font download (TTF or OTF)?",
    answer:
      "No. There is no confirmed official TTF or OTF font file for the album lettering, and this site is not affiliated with Playboi Carti, AWGE or Interscope Records. Instead of a font installer, you can export rendered 1200×800 PNG images or editable SVG artwork locally.",
  },
  {
    question: "What is the difference between PNG and SVG export?",
    answer:
      "Both exports share the same 1200×800 opaque artboard. PNG rasterizes the design via HTML Canvas so it looks identical on every device for social posts and thumbnails. SVG keeps the two text layers editable as system-font <text> elements without embedding fonts or converting to outlines, so opening it on another device may substitute fonts unless you outline the text in a vector editor.",
  },
  {
    question: "Is my text uploaded to a server?",
    answer:
      "No. Live previews, SVG downloads and PNG rasterization all run locally in your browser with no account or server upload. If you click Share link, your text and slider values are encoded into the URL query string so you can reopen or share the same settings.",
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

export default function HomePage() {
  return (
    <main className="site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <div className="grain" aria-hidden="true" />

      {/* ---- Top bar ---- */}
      <header className="topbar">
        <a className="brand" href="#top" aria-label="I Am Music Font home">
          <span className="brand-mark">IAM</span>
          <span className="brand-name">I AM MUSIC FONT</span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#generator">Generator</a>
          <Link href="/i-am-music-font">Font &amp; licensing</Link>
          <Link href="/i-am-music-font-generator">Presets &amp; export</Link>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="top-cta" href="#generator">
          Start typing <span aria-hidden="true">↓</span>
        </a>
      </header>

      {/* ---- Hero ---- */}
      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="pulse-dot" /> Free online layered text tool
          </p>
          <h1>
            I Am Music<br />
            <em>Font.</em>
          </h1>
          <p className="hero-intro">
            Create the <strong>I Am Music font</strong> double-layer look right in your browser — a heavy condensed sans-serif underneath, a stretched italic serif on top, and instant 1200×800 PNG or SVG export with no sign-up.
          </p>
          <a className="text-link" href="#generator">
            Try the live generator <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-art" aria-label="A preview of the I AM MUSIC layered text style" role="img">
          <div className="art-label">
            VOL. 001<br />
            <span>TEXT / SOUND / FORM</span>
          </div>
          <div className="hero-type hero-type-back">I AM<br />MUSIC</div>
          <div className="hero-type hero-type-front">I AM<br />MUSIC</div>
          <div className="art-stamp">
            NOT<br />OFFICIAL
          </div>
          <div className="art-foot">
            A study in overlap<br />
            and controlled distortion
          </div>
        </div>
      </section>

      {/* ---- Instant Generator ---- */}
      <section className="generator-section" id="generator">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Instant layered text generator</p>
            <h2>Type, tune,<br /><em>export.</em></h2>
          </div>
          <p className="section-note">
            1200 × 800 artboard · 100% in-browser<br />
            <Link className="inline-link" href="/i-am-music-font-generator">
              Need presets &amp; export recipes? Open the studio ↗
            </Link>
          </p>
        </div>
        <Generator />
      </section>

      {/* ---- Features ---- */}
      <section className="features-section" id="features">
        <p className="eyebrow">Built for quick cover lettering</p>
        <h2>Free. Local. No sign-up.</h2>
        <div className="features-grid">
          <div>
            <span>01</span>
            <h3>Matched preview &amp; export</h3>
            <p>The live preview, SVG download and PNG rasterization share one 1200×800 SVG renderer, so scale, tracking and horizontal stretch stay aligned on your device.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Three opaque palettes</h3>
            <p>Switch between Obsidian (#0d0d0e), Parchment (#e9e1d1) and Acid (#d8ff46) to shift the mood from dark album sleeve to high-contrast teaser graphic.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Shareable parameter links</h3>
            <p>Every share link preserves your text, palette, background scale, letter spacing and front stretch — while keeping all image generation strictly inside your browser.</p>
          </div>
        </div>
      </section>

      {/* ---- Quick How-to ---- */}
      <section className="howto-section" id="how-to">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Quick workflow</p>
            <h2>Four controls,<br /><em>one layered mark.</em></h2>
          </div>
        </div>
        <div className="howto-grid">
          <article>
            <span>01</span>
            <h3>Keep phrases short</h3>
            <p>Uppercase Latin phrases of 2–3 words (up to 32 characters) leave enough room for the condensed back layer and stretched serif overlay to separate cleanly.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Balance scale &amp; tracking</h3>
            <p>Dial Background scale between 54px and 120px to fill the frame, then use Letter spacing (-2px to 8px) to tighten or open the silhouette.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Push the front stretch</h3>
            <p>Set Front stretch from 0.90× to 1.35×. Values around 1.08×–1.25× widen the 42%-opacity italic serif layer for the signature overlapping vibration.</p>
          </article>
          <article>
            <span>04</span>
            <h3>Export PNG or editable SVG</h3>
            <p>Download a 1200×800 PNG for instant social sharing, or export an editable SVG to refine in Illustrator, Figma or Inkscape.</p>
          </article>
        </div>
        <Link className="text-link" href="/i-am-music-font-generator">
          Explore custom cover text presets &amp; SVG/PNG export specs <span aria-hidden="true">↗</span>
        </Link>
      </section>

      {/* ---- Dedicated Guides Cross-Links ---- */}
      <section className="format-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Go deeper</p>
            <h2>Specs, licensing<br /><em>&amp; presets.</em></h2>
          </div>
        </div>
        <div className="format-grid">
          <div>
            <h3>Font specs, licensing &amp; download guide</h3>
            <p>Looking for what fonts make up the I Am Music look, whether an official TTF/OTF download exists, or how commercial licensing and system-font SVG rendering work? Read the dedicated reference breakdown.</p>
            <Link className="text-link guide-link" href="/i-am-music-font">
              Read I Am Music font specs &amp; licensing <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div>
            <h3>Custom cover text presets &amp; export studio</h3>
            <p>Want ready-made cover-text recipes, side-by-side 1200×800 SVG vs PNG export specs, and clickable preset galleries you can load with one click? Open the full preset studio.</p>
            <Link className="text-link guide-link" href="/i-am-music-font-generator">
              Open cover text presets &amp; export studio <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---- Unofficial notice ---- */}
      <section className="callout">
        <span>UNOFFICIAL TOOL</span>
        <strong>Independent layered typography recreation.</strong>
        <p>
          This tool is not affiliated with Playboi Carti, AWGE or Interscope Records and does not grant a commercial font license. For full typeface stack details and usage boundaries, see the{" "}
          <Link className="inline-link" href="/i-am-music-font">
            I Am Music font licensing &amp; specs guide
          </Link>
          .
        </p>
      </section>

      {/* ---- FAQ ---- */}
      <section className="faq-section" id="faq">
        <p className="eyebrow">Frequently asked questions</p>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---- Footer ---- */}
      <footer className="footer">
        <div className="footer-brand">
          I AM MUSIC<br />
          <em>FONT</em>
        </div>
        <div className="footer-copy">
          <p>An independent layered typography generator running locally in your browser.</p>
          <p className="fine-print">
            Not affiliated with Playboi Carti, AWGE or Interscope Records.
          </p>
        </div>
        <div className="footer-links">
          <Link href="/i-am-music-font">Font specs &amp; licensing</Link>
          <Link href="/i-am-music-font-generator">Presets &amp; export studio ↗</Link>
          <Link href="/make/no-signal">Example: NO SIGNAL</Link>
          <Link href="/album-cover-text-style">Album cover text guide</Link>
          <Link href="/privacy">Privacy</Link>
        </div>
      </footer>
      <div className="ad-slot" aria-hidden="true"></div>
    </main>
  );
}
