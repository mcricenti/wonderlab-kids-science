import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Writes dist/precache-manifest.json: every built file plus a version hash.
 * public/sw.js reads it to save the whole app for offline use, and the hash
 * changes whenever any file changes so old copies get replaced.
 */
function precacheManifest(): Plugin {
  let outDir = 'dist';
  return {
    name: 'wonderlab-precache-manifest',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const skip = new Set(['sw.js', 'precache-manifest.json', 'index.html']);
      const files: string[] = [];
      const hash = createHash('sha256');
      const walk = (dir: string) => {
        for (const name of readdirSync(dir).sort()) {
          const full = join(dir, name);
          if (statSync(full).isDirectory()) {
            walk(full);
            continue;
          }
          const rel = relative(outDir, full).split(sep).join('/');
          if (skip.has(rel)) continue;
          files.push(`/${rel}`);
          hash.update(rel).update(readFileSync(full));
        }
      };
      walk(outDir);
      // The app shell is cached as "/" (not /index.html, which the host redirects).
      hash.update(readFileSync(join(outDir, 'index.html')));
      const version = hash.digest('hex').slice(0, 12);
      writeFileSync(
        join(outDir, 'precache-manifest.json'),
        JSON.stringify({ version, files: ['/', ...files] }, null, 2)
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), precacheManifest()],
});
