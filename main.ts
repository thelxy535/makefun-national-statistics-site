// main.ts — the hand-in program for 数读中国 · China in Figures.
//
// What this program does, in order:
//   1. works out where the entry lives (the folder beside this file) and
//      where the output goes: MAKEFUN_OUTPUT_DIR when it is set, the
//      grader's /output otherwise;
//   2. copies the site itself (app/) and its screenshots (screenshots/)
//      into the output folder, untouched;
//   3. asks the vendored make.fun library to summarise that output into
//      dossier.json — the file the scorer rebuilds and compares byte for
//      byte, so vendor/makefun-frontend.ts must stay exactly as the kit
//      shipped it, and the limits passed here are the scorer's own caps;
//   4. prints a short receipt: how many files were handed in and how big
//      the dossier came out, so a local run is easy to eyeball.
//
// Run it locally before submitting:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Preview the site itself with:  node serve.ts   (http://localhost:8080)

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const entryDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer refuses an entry past these limits, so the dossier is built
// with them: at most 4 screenshots of 256 KiB each, at most 993 files and
// 16 MiB under app/, and the dossier text capped at 160 KiB.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function countFiles(dir: string): number {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    total += statSync(path).isDirectory() ? countFiles(path) : 1;
  }
  return total;
}

mkdirSync(outputDir, { recursive: true });

const appTarget = join(outputDir, 'app');
cpSync(join(entryDir, 'app'), appTarget, { recursive: true });

const shotsTarget = join(outputDir, 'screenshots');
mkdirSync(shotsTarget, { recursive: true });
const shotsSource = join(entryDir, 'screenshots');
if (existsSync(shotsSource)) cpSync(shotsSource, shotsTarget, { recursive: true });

const dossierText = buildDossier(outputDir, DOSSIER_LIMITS);
writeFileSync(join(outputDir, 'dossier.json'), dossierText);

console.log(
  '数读中国 handed in: ' +
    countFiles(appTarget) + ' app file(s), ' +
    countFiles(shotsTarget) + ' screenshot(s), dossier.json ' +
    Buffer.byteLength(dossierText) + ' bytes -> ' + outputDir,
);
