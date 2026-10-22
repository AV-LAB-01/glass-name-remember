// Copy only runnable assets; preserve existing dist files (no deletion).
import { mkdirSync, readdirSync, lstatSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const DIST = join(ROOT, 'dist');
const ASSET_DIRS = new Set(['assets', 'locales']);
const ASSET_FILES = new Set(['index.html', 'demo.html', 'filter-test.html', 'marketing.html', 'privacy-policy.html', 'terms.html', 'face-utils.js', 'sw.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'og-image-1200x630.png']);
function copyAssets(src, dest, atRoot = false) {
  mkdirSync(dest, { recursive: true });
  for (const name of readdirSync(src)) {
    if (/^(?:\.|v101|v201|v301)|credential|secret|token|(?:^|[-_.])keys?(?:[-_.]|$)/i.test(name)) continue;
    if (atRoot && !ASSET_FILES.has(name) && !ASSET_DIRS.has(name)) continue;
    if (!atRoot && !/\.(?:json|png|jpe?g|svg|webp|gif|css|woff2?|mp4|webm|ogg|mp3)$/i.test(name) && !lstatSync(join(src, name)).isDirectory()) continue;
    const from = join(src, name);
    const stat = lstatSync(from);
    if (stat.isSymbolicLink()) continue;
    if (stat.isDirectory()) copyAssets(from, join(dest, name));
    else copyFileSync(from, join(dest, name));
  }
}
copyAssets(ROOT, DIST, true);
console.log('Build complete: ' + DIST);
