import type { Metadata } from "next";
import Link from "next/link";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: {
    absolute: "What Is the I Am Music Font? Visual Specs, Licensing & Export Guide",
  },
  description:
    "Learn what makes the I Am Music font look, why there is no official TTF/OTF download, the exact two-layer system font recipe, commercial licensing limits, and PNG/SVG export notes.",
  keywords: [
    "what is the i am music font",
    "i am music font download",
    "i am music font license",
    "i am music typography specs",
    "layered album font breakdown",
  ],
  alternates: { canonical: "/i-am-music-font" },
  openGraph: {
    title: "What Is the I Am Music Font? Visual Specs, Licensing & Export Guide",
    description:
      "Visual anatomy, system font stack, unofficial licensing boundaries, and why the I Am Music style exports as PNG or SVG rather than an official TTF/OTF font.",
    type: "article",
    url: `${siteUrl}/i-am-music-font`,
    siteName: "I Am Music Font",
  },
};

const faqs = [
  {
    question: "Can I download an official I Am Music TTF or OTF font file?",
    answer:
      "No. There is no confirmed official public TTF or OTF font file for the album artwork. The visual look is a two-layer composite effect rather than a single installable typeface, so this site exports rendered 1200×800 PNG images and editable SVG files instead of a font installer.",
  },
  {
    question: "Which exact fonts does this site use to recreate the effect?",
    answer:
      "The back layer uses the browser's system sans-serif stack: Impact, 'Arial Narrow', sans-serif at weight 700. The front layer uses Georgia, 'Times New Roman', serif in italic at 0.42 opacity with a horizontal scale between 0.90× and 1.35×.",
  },
  {
    question: "Does this tool grant a commercial font license?",
    answer:
      "No. The generator is free to use and adds no watermark, but it does not grant or replace a commercial typeface license. Because the artwork renders with your operating system's installed fonts, verify the license of any font you use in commercial releases or substitute a commercially licensed typeface in your vector editor.",
  },
  {
    question: "Why can an exported SVG look slightly different on another computer?",
    answer:
      "Exported SVGs keep both layers as editable <text> elements referencing system font families. Fonts are not embedded in the SVG and text is not converted to outlined paths. If another device lacks Impact or Georgia, its viewer will substitute a fallback font. Convert text to outlines in Illustrator, Figma or Inkscape before print or handoff.",
  },
  {
    question: "Is this site affiliated with Playboi Carti, AWGE or Interscope Records?",
    answer:
      "No. This is an independent, unofficial typography experiment inspired by the album-cover aesthetic. Describe exported graphics as inspired by the style rather than official artwork.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "What Is the I Am Music Font? Visual Specs, Licensing & Export Guide",
      description: metadata.description,
      mainEntityOfPage: `${siteUrl}/i-am-music-font`,
      author: { "@type": "Organization", name: "I Am Music Font" },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};

export default function FontSpecsPage() {
  return (
    <main className="content-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <header className="content-header">
        <Link className="brand" href="/">
          <span className="brand-mark">IAM</span>
          <span className="brand-name">I AM MUSIC FONT</span>
        </Link>
        <Link className="top-cta" href="/#generator">
          Instant generator ↗
        </Link>
      </header>

      <article className="article-shell">
        <p className="eyebrow">Typography reference &amp; licensing / 001</p>
        <h1>
          What Is the I Am Music Font?<br />
          <em>Visual Specs, Licensing &amp; Export</em>
        </h1>
        <p className="article-lede">
          The &ldquo;I Am Music&rdquo; lettering is not a single installable font file. It is a two-layer composite treatment built from a heavy condensed sans-serif underneath and a horizontally stretched italic serif on top. Here are the exact visual specs, licensing boundaries, and export realities.
        </p>

        <div className="article-rule" />

        <section>
          <h2>Quick reference specs</h2>
          <p>Everything below matches the actual renderer in our browser generator — no fabricated font downloads, no hidden server processing.</p>
          <div className="spec-table-wrap">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Actual specification</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Official TTF / OTF download</strong></td>
                  <td>None confirmed publicly. This site does not distribute copyrighted or official font installers.</td>
                </tr>
                <tr>
                  <td><strong>Back layer font stack</strong></td>
                  <td><code>Impact, &apos;Arial Narrow&apos;, sans-serif</code> · weight 700 · full opacity</td>
                </tr>
                <tr>
                  <td><strong>Front layer font stack</strong></td>
                  <td><code>Georgia, &apos;Times New Roman&apos;, serif</code> · italic · 0.42 opacity · horizontal stretch 0.90×–1.35×</td>
                </tr>
                <tr>
                  <td><strong>Artboard &amp; background</strong></td>
                  <td>1200 × 800 px opaque canvas (Obsidian <code>#0d0d0e</code>, Parchment <code>#e9e1d1</code>, Acid <code>#d8ff46</code>). Transparent background is not currently supported.</td>
                </tr>
                <tr>
                  <td><strong>Character support</strong></td>
                  <td>Up to 32 characters, auto-uppercased. Best with Latin A–Z, numbers and basic punctuation; CJK/emoji depend on OS fallback fonts and lose the condensed contrast.</td>
                </tr>
                <tr>
                  <td><strong>Export formats</strong></td>
                  <td>Local 1200 × 800 PNG (Canvas raster) and editable SVG (<code>&lt;text&gt;</code> elements; fonts not embedded or outlined).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>Visual characteristics of the two-layer style</h2>
          <p>
            Single-font recreations look flat because the signature tension comes from proportion mismatch between two contrasting families centered on the same baseline:
          </p>
          <ol className="step-list">
            <li>
              <strong>Condensed structural anchor (back layer).</strong> A tall, compressed sans-serif supplies dense vertical strokes and a blocky silhouette. In our renderer, this layer uses full foreground opacity and scales with the Background scale slider (54–120px).
            </li>
            <li>
              <strong>Stretched serif ghost (front layer).</strong> An italic serif sits directly on top at 42% opacity and half the letter-spacing delta. Stretching it horizontally (0.90×–1.35×) pushes serif terminals and bowls past the condensed edges, creating the vibrating double-exposure look.
            </li>
            <li>
              <strong>High-contrast opaque grounds.</strong> The overlap reads clearest on solid high-contrast surfaces — dark Obsidian (<code>#0d0d0e</code> with <code>#f0ece4</code> ink), warm Parchment (<code>#e9e1d1</code> with <code>#141414</code> ink), or Acid (<code>#d8ff46</code> with <code>#131313</code> ink).
            </li>
          </ol>
        </section>

        <section className="callout">
          <span>UNOFFICIAL NOTICE &amp; LICENSING BOUNDARY</span>
          <strong>Not affiliated with Playboi Carti, AWGE or Interscope Records.</strong>
          <p>
            This project is an independent recreation tool. Using the generator does not grant a commercial font license or official brand permission. The rendered output relies on system fonts installed on your device, whose licensing terms belong to their respective OS vendors or foundries.
          </p>
        </section>

        <section>
          <h2>Commercial use &amp; typeface licensing</h2>
          <p>
            We do not add watermarks or restrict how you use graphics exported from this site. However, for commercial cover art, merch, or client work, keep two boundaries in mind:
          </p>
          <p>
            <strong>System font terms still apply.</strong> Impact, Arial Narrow, Georgia and Times New Roman are licensed through your operating system. Before using them in commercial products, merchandise or distributed templates, confirm that your OS license permits that use — or open the exported SVG in a vector editor and swap in a typeface you have explicitly licensed for commercial distribution.
          </p>
          <p>
            <strong>Avoid implying official endorsement.</strong> Do not market generated graphics as an official Playboi Carti, AWGE or Interscope font release. Describe the aesthetic accurately as &ldquo;inspired by&rdquo; the layered album-cover style.
          </p>
        </section>

        <section>
          <h2>Download &amp; export guide (PNG vs editable SVG)</h2>
          <p>
            Because there is no official font file to install, the practical way to use this style is to render your phrase locally in the browser and download an image asset:
          </p>
          <p>
            <strong>Download PNG</strong> when you want a fixed 1200×800 raster image that looks identical everywhere — social posts, profile headers, thumbnails and messaging. Because the browser rasterizes your local fonts onto a canvas, the recipient does not need Impact or Georgia installed.
          </p>
          <p>
            <strong>Download SVG</strong> when you want to edit the two <code>&lt;text&gt;</code> layers further in Adobe Illustrator, Figma or Inkscape. Note that our SVG does <em>not</em> embed font files or convert glyphs to paths; if you send the raw SVG to another computer or a print shop, fonts may substitute unless you convert text to outlines first.
          </p>
          <p>
            Ready to generate your own phrase or compare parameter presets? Jump back to the{" "}
            <Link className="inline-link" href="/#generator">
              I Am Music Font instant generator
            </Link>{" "}
            or open the{" "}
            <Link className="inline-link" href="/i-am-music-font-generator">
              custom cover text presets &amp; SVG/PNG export studio
            </Link>
            .
          </p>
          <Link className="article-button" href="/#generator">
            Use the instant generator ↗
          </Link>
        </section>

        <section className="article-faq" id="faq">
          <h2>Frequently asked questions</h2>
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </section>
      </article>

      <footer className="content-footer">
        <Link href="/">← I Am Music Font home</Link>
        <Link href="/i-am-music-font-generator">Presets &amp; export studio →</Link>
        <Link href="/album-cover-text-style">Album cover text guide</Link>
        <Link href="/privacy">Privacy</Link>
      </footer>
      <div className="ad-slot" aria-hidden="true"></div>
    </main>
  );
}
