#!/usr/bin/env node
/**
 * build-scene.mjs: the two shared picture helpers, in every lesson: scene.js (3D) and play.js (motion).
 *
 *   node scripts/build-scene.mjs            write
 *   node scripts/build-scene.mjs --check    exit 1 if a lesson would change
 *
 * docs/design/meridian/assets/scene.js and play.js are inlined, in that order, into each lesson as
 *
 *     <!-- SCENE:BEGIN v2 generated-by=scripts/build-scene.mjs -->
 *     <script> ... </script>
 *     <!-- SCENE:END v2 -->
 *
 * just before </head>, so the function exists when the page's own script runs. The region is byte-identical
 * in all six. The hub and the case pages carry no scene. Edit the two files, never the region; bump the version
 * in both markers when the calls a page makes change. The generator refuses a helper that names a storage or
 * network API, a timer (nothing in a scene moves by itself) or a script it would have to fetch, and refuses
 * a lesson that calls Scene3D without a caption and a text twin beside the canvas (`data-scene-text`), or that
 * marks a hand-worked picture (`data-play="id"`) without a live caption in words (`data-play-cap="id"`).
 *
 * The lesson frames (2026-12-25). A lesson that carries a frame (class="fr" data-scene="id") also gets frame.css
 * and frame.js in a FRAME region, and, only when a frame says data-engine="three", the pinned three.js subset in an
 * ENGINE region (docs/design/meridian/assets/three.min.js, r186, MIT; three.exports.js is what it was bundled from).
 * The engine is the one library a lesson may carry (PEDAGOGY 7). It loads nothing, and a lesson without a true 3D
 * scene never gets it. A frame's canvas has no id, so the Scene3D pairing rule below does not apply to it.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const LESSONS = ['session-0.1', 'session-1', 'session-2', 'session-3', 'session-4', 'session-5'].map(s => s + '/index.html');
const JS = ['scene.js', 'play.js'].map(f => readFileSync(join(REPO, 'docs/design/meridian/assets', f), 'utf8').trim()).join('\n');
const BAD = /localStorage|sessionStorage|indexedDB|document\.cookie|fetch\(|XMLHttpRequest|setInterval|import\(|https?:/;
if (BAD.test(JS)) { console.error('FAIL  scene.js or play.js names a storage, network or timer API: ' + JS.match(BAD)[0]); process.exit(1); }
const REGION = '<!-- SCENE:BEGIN v2 generated-by=scripts/build-scene.mjs -->\n<script>\n' + JS + '\n</script>\n<!-- SCENE:END v2 -->\n';
const read = f => readFileSync(join(REPO, 'docs/design/meridian/assets', f), 'utf8').trim();
const FJS = read('frame.js'), FCSS = read('frame.css'), THREE = read('three.min.js');
for (const [n, t] of [['frame.js', FJS], ['frame.css', FCSS]]) if (BAD.test(t)) { console.error('FAIL  ' + n + ' names a storage, network or timer API: ' + t.match(BAD)[0]); process.exit(1); }
if (/localStorage|sessionStorage|indexedDB|document\.cookie|<\/script/i.test(THREE)) { console.error('FAIL  three.min.js names a storage API or closes its own script'); process.exit(1); }
const FRAME = '<!-- FRAME:BEGIN v1 generated-by=scripts/build-scene.mjs -->\n<style>\n' + FCSS + '\n</style>\n<script>\n' + FJS + '\n</script>\n<!-- FRAME:END v1 -->\n';
const ENGINE = '<!-- ENGINE:BEGIN v1 generated-by=scripts/build-scene.mjs -->\n<script>\n' + THREE + '\n</script>\n<!-- ENGINE:END v1 -->\n';
const EXTRA = /<!-- (FRAME|ENGINE):BEGIN v\d+ generated-by=scripts\/build-scene\.mjs -->[\s\S]*?<!-- \1:END v\d+ -->\n?/g;
const ANY = /<!-- SCENE:BEGIN v\d+ generated-by=scripts\/build-scene\.mjs -->[\s\S]*?<!-- SCENE:END v\d+ -->\n?/g;

let fail = 0, stale = 0;
for (const p of LESSONS) {
  const file = join(REPO, p), was = readFileSync(file, 'utf8'), bare = was.replace(ANY, '').replace(EXTRA, '');
  /* the first one: the case-file viewer builds a second document in a script string */
  const at = bare.indexOf('</head>'), body = bare.search(/<body[\s>]/);
  if (at < 0 || body < at) { console.log('FAIL  ' + p + '  the document head does not close before its body'); fail++; continue; }
  const canvases = [...bare.matchAll(/<canvas\b[^>]*\bid="([\w-]+)"[^>]*>/g)].map(m => m[1]);
  const calls = [...bare.matchAll(/Scene3D\(\$\('([\w-]+)'\)/g)].map(m => m[1]);
  for (const id of new Set([...canvases, ...calls])) {
    if (!canvases.includes(id) || !calls.includes(id)) { console.log('FAIL  ' + p + '  canvas and Scene3D call do not pair: ' + id); fail++; }
    for (const attr of ['data-scene-cap', 'data-scene-text']) if (!new RegExp(attr + '="' + id + '"').test(bare)) { console.log('FAIL  ' + p + '  ' + id + ' has no ' + attr); fail++; }
  }
  const plays = [...bare.matchAll(/data-play="([\w-]+)"/g)].map(m => m[1]);
  for (const id of plays) if (!new RegExp('data-play-cap="' + id + '"').test(bare)) { console.log('FAIL  ' + p + '  picture ' + id + ' has no data-play-cap'); fail++; }
  const frames = [...bare.matchAll(/<div class="fr(?: [\w -]+)?"[^>]*\bdata-scene="([\w-]+)"[^>]*>/g)], three = frames.some(m => m[0].includes('data-engine="three"'));
  const html = bare.slice(0, at) + REGION + (three ? ENGINE : '') + (frames.length ? FRAME : '') + bare.slice(at);
  if (html !== was) { stale++; if (CHECK) console.log('STALE ' + p); else writeFileSync(file, html); }
  console.log('OK    ' + p + '  scenes: ' + (canvases.join(', ') || 'none') + '; pictures: ' + (plays.join(', ') || 'none') + (frames.length ? '; frames: ' + frames.map(m => m[1]).join(', ') + (three ? ' (three.js)' : '') : ''));
}
if (fail) process.exit(1);
if (CHECK && stale) { console.log(stale + ' lesson(s) stale; run node scripts/build-scene.mjs'); process.exit(1); }
console.log((CHECK ? 'PASS  ' : 'wrote ' + stale + '; ') + LESSONS.length + ' lessons carry the same two picture helpers');
