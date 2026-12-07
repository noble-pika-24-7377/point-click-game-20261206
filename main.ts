// The Lantern Keeper of Misty Hollow — entry program (Node 22, stdlib only).
// It hands the game in: copies game/ and screenshots/ from beside this file
// to /output (MAKEFUN_OUTPUT_DIR outside the grader) and writes
// /output/dossier.json with the vendored make.fun library's buildDossier.
//
// Outside the grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The grader collects the outputs as another user than the one this program
// runs as, so every file and folder it writes must be readable by everyone.
function makeReadable(dir: string): void {
  // The directory itself, too: cpSync keeps the read-only source's mode.
  chmodSync(dir, 0o755);
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      chmodSync(path, 0o755);
      makeReadable(path);
    } else if (entry.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
chmodSync(join(out, 'dossier.json'), 0o644);
makeReadable(join(out, 'game'));
makeReadable(join(out, 'screenshots'));
// Never chmod the output directory itself: in the grader it is a mount
// point owned by another user, and chmod there fails with EPERM.

// A quiet report of what was handed in.
const shotCount = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.')).length;
const gameEntries = (function count(dir: string): number {
  let n = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    n += 1;
    if (e.isDirectory()) n += count(join(dir, e.name));
  }
  return n;
})(join(out, 'game'));
console.log(`main.ts: wrote ${gameEntries} game entries, ${shotCount} screenshots, dossier.json to ${out}`);
