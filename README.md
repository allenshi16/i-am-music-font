# I AM MUSIC Font

An unofficial I AM MUSIC-inspired layered typography generator built with Next.js.

please visit https://iammusicfont.app

## Features

- Live layered text preview
- Palette, scale, tracking, and stretch controls
- Browser-side PNG and SVG export
- SEO pages for the font explanation and generator guide
- Generated Open Graph image, sitemap, and robots routes
- No account or server upload required

## Development

```bash
npm install
npm run dev
```

## Production

Set the public production origin before building so canonical URLs, structured data, sitemap, and robots use the real domain:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example npm run build
npm start
```

The project is an independent recreation tool. It is not affiliated with Playboi Carti, AWGE, or Interscope Records. Verify the license of any font or asset used in commercial work.

## Generator maintenance

Preview, preset thumbnails, SVG download and PNG rasterization share the artwork
renderer in `src/lib/generator.ts`. The artboard is 1200×800 with an opaque palette
background. Preview labels are UI overlays and are not included in downloads.
SVG text stays editable and depends on the viewer's system fonts; fonts are not
embedded or converted to paths, so appearance may vary between devices.

Share links accept `text`, `mode` (`dark`, `paper`, `acid`), `size` (54–120),
`tracking` (-2–8, step 0.5), and `stretch` (0.9–1.35, step 0.01).
Text-only links remain supported. Invalid numbers use defaults; finite numbers
are clamped and snapped to the controls' steps. Shared text is part of the URL.

Checks (Node.js 22.6+ for the TypeScript test runner):

```bash
node --experimental-strip-types --test scripts/generator.test.mjs
npm run lint
npm run build
```
