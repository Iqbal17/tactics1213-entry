// Emberbanner hand-in program.
//
// Copies game/ and screenshots/ from this repository into the output
// directory and writes dossier.json using buildDossier from the vendored
// make.fun game library. Output depends only on the repository files:
// traversal is sorted, nothing reads the clock or a random source, so
// repeated runs produce identical bytes.

import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Caps from the competition contract, passed through to buildDossier and
// also checked here so a local run fails with a fixable message instead
// of failing at the gate.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function sortedEntries(dir: string) {
  return readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
    a.name < b.name ? -1 : a.name > b.name ? 1 : 0,
  );
}

function emptyButKeep(dir: string): void {
  // The grader mounts the output directory; removing the directory itself
  // would fail, so only its contents are cleared.
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTree(from: string, to: string): number {
  mkdirSync(to, { recursive: true });
  let files = 0;
  for (const entry of sortedEntries(from)) {
    const src = join(from, entry.name);
    const dst = join(to, entry.name);
    if (entry.isDirectory()) files += copyTree(src, dst);
    else {
      cpSync(src, dst);
      files += 1;
    }
  }
  return files;
}

function checkScreenshots(dir: string): string[] {
  const names = readdirSync(dir)
    .filter((name) => !name.startsWith("."))
    .sort();
  if (names.length < 3 || names.length > CAPS.screenshots.max) {
    throw new Error(
      `screenshots/ must contain 3 or 4 images, found ${names.length}` +
        (names.length ? `: ${names.join(", ")}` : ""),
    );
  }
  for (const name of names) {
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.(png|jpe?g)$/i.test(name)) {
      throw new Error(`screenshots/${name}: use a plain name ending in .png or .jpg`);
    }
    const size = statSync(join(dir, name)).size;
    if (size > CAPS.screenshots.max_bytes) {
      throw new Error(
        `screenshots/${name} is ${size} bytes; the cap is ${CAPS.screenshots.max_bytes}`,
      );
    }
  }
  return names;
}

function treeStats(root: string): { files: number; bytes: number; sha256: string } {
  // One sorted walk producing the counts the caps care about plus a
  // content fingerprint, so the run log proves two runs handed in the
  // exact same bytes (paths included, so a rename changes the hash).
  const hash = createHash("sha256");
  let files = 0;
  let bytes = 0;
  const walk = (dir: string): void => {
    for (const entry of sortedEntries(dir)) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(path);
      } else {
        const data = readFileSync(path);
        files += 1;
        bytes += data.length;
        hash.update(relative(root, path));
        hash.update("\0");
        hash.update(data);
        hash.update("\0");
      }
    }
  };
  walk(root);
  return { files, bytes, sha256: hash.digest("hex") };
}

function main(): void {
  const gameDir = join(here, "game");
  const shotsDir = join(here, "screenshots");
  if (!existsSync(join(gameDir, "index.html"))) {
    throw new Error("game/index.html is missing");
  }
  if (!existsSync(shotsDir)) {
    throw new Error("screenshots/ is missing");
  }
  const shots = checkScreenshots(shotsDir);

  const game = treeStats(gameDir);
  if (game.files > CAPS.game_max_files) {
    throw new Error(`game/ holds ${game.files} files; the cap is ${CAPS.game_max_files}`);
  }
  if (game.bytes > CAPS.game_max_bytes) {
    throw new Error(`game/ is ${game.bytes} bytes; the cap is ${CAPS.game_max_bytes}`);
  }

  mkdirSync(outDir, { recursive: true });
  emptyButKeep(outDir);
  copyTree(gameDir, join(outDir, "game"));
  copyTree(shotsDir, join(outDir, "screenshots"));

  writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, CAPS));
  const handedIn = treeStats(outDir);
  console.log(
    `emberbanner: copied ${game.files} game file(s) (${game.bytes} bytes) and ` +
      `${shots.length} screenshots, wrote dossier.json -> ${outDir} ` +
      `(output sha256 ${handedIn.sha256})`,
  );
}

main();
