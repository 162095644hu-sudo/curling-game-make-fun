// Curling Clash — make.fun "best curling game" entry hand-in (Node 22, stdlib only).
//
// The game is the static site under game/ (game/index.html, no build step, no
// network requests). This program copies game/ and screenshots/ next to this
// file into the output directory (/output in the grader, or
// $MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with the vendored
// make.fun library, which is what the judge reads.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's caps for this competition: dossier text, screenshot count/size,
// and the game/ tree limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, "game"), join(out, "game"), { recursive: true });
  mkdirSync(join(out, "screenshots"), { recursive: true });
  const shots = join(here, "screenshots");
  if (existsSync(shots)) cpSync(shots, join(out, "screenshots"), { recursive: true });
}

copyEntry();
try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("dossier.json written to " + out);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error("main.ts: no dossier.json written: " + err.message);
  process.exitCode = 1;
}
