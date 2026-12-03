// Derives public/posters/<name>.webp (first frame, 800px wide) from every public/*.webm.
// The UI shows these instead of a blank skeleton while a preview is off-screen or paused.
// Shortcut: runs on every build and re-encodes unconditionally (9 files x ffmpeg <1s). Skip when mtime newer if build time matters.
import { mkdirSync, readdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const publicDir = fileURLToPath(new URL('../public', import.meta.url));
const outDir = `${publicDir}/posters`;
rmSync(outDir, { recursive: true, force: true }); // stale posters for deleted videos would otherwise keep shipping
mkdirSync(outDir, { recursive: true });

for (const name of readdirSync(publicDir).filter(f => f.endsWith('.webm'))) {
  const out = `${outDir}/${name.replace(/\.webm$/, '.webp')}`;
  try {
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', `${publicDir}/${name}`, '-frames:v', '1', '-vf', 'scale=800:-2', '-quality', '80', out]);
  } catch {
    throw new Error(`poster failed for ${name} - are ffmpeg and libwebp installed?`);
  }
}
console.log(`posters OK: ${readdirSync(outDir).length} files`);
