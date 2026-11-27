import assert from 'node:assert/strict';
import test from 'node:test';
import { artworkDataUrl, createArtworkSvg, defaults, normalizeText, parseSettings, serializeSettings } from '../src/lib/generator.ts';

test('old text-only links retain defaults and normalize text', () => {
  assert.deepEqual(parseSettings(new URLSearchParams('text=no+signal')), { ...defaults, text: 'NO SIGNAL' });
  assert.deepEqual(parseSettings(new URLSearchParams()), defaults);
});

test('all settings round-trip, including empty text and reserved URL characters', () => {
  for (const mode of ['dark', 'paper', 'acid']) {
    for (const text of ['', 'A&B + #? <"\'>', 'NO SIGNAL']) {
      const settings = { text, mode, size: 120, tracking: -1.5, stretch: 1.35 };
      assert.deepEqual(parseSettings(new URLSearchParams(serializeSettings(settings))), settings);
    }
  }
});

test('untrusted query parameters are bounded, snapped and validated', () => {
  assert.deepEqual(parseSettings(new URLSearchParams('mode=__proto__&size=Infinity&tracking=oops&stretch=')), defaults);
  const settings = parseSettings(new URLSearchParams('size=999&tracking=-99&stretch=1.237'));
  assert.equal(settings.size, 120);
  assert.equal(settings.tracking, -2);
  assert.equal(settings.stretch, 1.24);
  assert.equal(Array.from(normalizeText('ß'.repeat(40))).length, 32);
  assert.equal(normalizeText('a\nb\u0000c'), 'A B C');
  assert.equal(Array.from(normalizeText('😀'.repeat(40))).length, 32);
});

test('explicit URL settings override phrase defaults without losing fallbacks', () => {
  const initial = { text: 'NO SIGNAL', mode: 'acid' };
  assert.equal(parseSettings(new URLSearchParams(), initial).mode, 'acid');
  assert.equal(parseSettings(new URLSearchParams('text=hello&mode=paper'), initial).text, 'HELLO');
  assert.equal(parseSettings(new URLSearchParams('mode=paper'), initial).mode, 'paper');
});

test('preview image contains the identical SVG used for download and rasterization', () => {
  for (const mode of ['dark', 'paper', 'acid']) {
    const settings = { ...defaults, mode, text: '<SCRIPT>&"\'', stretch: 1.35 };
    const svg = createArtworkSvg(settings);
    assert.equal(decodeURIComponent(artworkDataUrl(settings).split(',')[1]), svg);
    assert.ok(!svg.includes('<SCRIPT>'));
    assert.ok(svg.includes('&lt;SCRIPT&gt;&amp;&quot;&apos;'));
    assert.ok(svg.includes('translate(600 430) scale(1.35 1) translate(-600 -430)'));
    assert.ok(svg.includes('width="1200" height="800"'));
  }
});
