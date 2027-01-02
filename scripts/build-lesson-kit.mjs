#!/usr/bin/env node
/**
 * build-lesson-kit.mjs: the text, question and reset style of the model lesson.
 *
 *   node scripts/build-lesson-kit.mjs            write
 *   node scripts/build-lesson-kit.mjs --check    exit 1 if a lesson would change
 *
 * docs/design/meridian/assets/lesson-kit.css, picker.css, lesson-kit.js and picker.js are written, in that order, into the head of each lesson
 * named in LESSONS: after the shared style sheets and the lesson's own styles, just before the SCENE region, which
 * build-scene.mjs keeps last. frame.css therefore comes after the kit, and a kit rule for a frame must be the stronger one:
 *
 *     <!-- KIT:BEGIN v1 generated-by=scripts/build-lesson-kit.mjs -->
 *     <style> ... </style><script> ... </script>
 *     <!-- KIT:END v1 -->
 *
 * Session 1 is alone here until the instructor signs it off (2026-12-28). A lesson joins the list in the change that
 * rebuilds it. Edit the four files, never the region. The generator refuses a storage or network call and a remote
 * address in any of them, and a second copy of the region.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const LESSONS = ['session-1/index.html', 'session-2/index.html'];
const read = f => readFileSync(join(REPO, 'docs/design/meridian/assets', f), 'utf8').trim();
const css = read('lesson-kit.css') + '\n' + read('picker.css'), js = read('lesson-kit.js') + '\n' + read('picker.js');
const BAD = /localStorage|sessionStorage|indexedDB|document\.cookie|fetch\(|XMLHttpRequest|setInterval|import\(|@import|url\(|https?:/;
for (const [name, text] of [['the kit\'s style sheets', css], ['the kit\'s scripts', js]])
  if (BAD.test(text)) { console.error('FAIL  ' + name + ' names a storage, network or timer API: ' + text.match(BAD)[0]); process.exit(1); }

const REGION = '<!-- KIT:BEGIN v1 generated-by=scripts/build-lesson-kit.mjs -->\n<style>\n' + css + '\n</style>\n<script>\n' + js + '\n</script>\n<!-- KIT:END v1 -->\n';
const ANY = /<!-- KIT:BEGIN v\d+ generated-by=scripts\/build-lesson-kit\.mjs -->[\s\S]*?<!-- KIT:END v\d+ -->\n?/g;
let stale = 0;
for (const page of LESSONS) {
  const file = join(REPO, page), was = readFileSync(file, 'utf8'), bare = was.replace(ANY, '');
  const at = bare.indexOf('<!-- SCENE:BEGIN');
  if (at < 0) { console.error('FAIL  ' + page + ' has no SCENE region to stand before'); process.exit(1); }
  const now = bare.slice(0, at) + REGION + bare.slice(at);
  if (now !== was) { stale++; if (CHECK) console.log('STALE ' + page); else writeFileSync(file, now); }
  console.log('OK    ' + page + '  lesson kit v1');
}
if (CHECK && stale) { console.log(stale + ' lesson(s) stale; run node scripts/build-lesson-kit.mjs'); process.exit(1); }
console.log(CHECK ? 'PASS  the lesson kit is current' : 'wrote ' + stale);
