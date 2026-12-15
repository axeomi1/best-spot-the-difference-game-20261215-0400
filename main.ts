// Twin Peaks — Spot the Difference: hand-in program.
//
// The game itself is the static site under game/ (index.html plus ES
// modules, no build step, no network). This program copies game/ and
// screenshots/ into the output directory and writes dossier.json with
// the vendored make.fun library, so the scorer sees exactly the bytes
// a player would load.
//
// Two hard-won rules shape the copy below:
//   * File bytes are written directly with writeFileSync and given
//     writable permissions, because a read-only source tree must never
//     produce read-only output the scorer cannot replace.
//   * The output root itself is never chmodded, renamed or removed:
//     on the scoring machine it is a root-owned mount point and
//     touching its mode fails the whole run. Only entries this program
//     creates inside it get permissions, and every chmod is guarded.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** Best-effort permission fix for entries we created; never fatal. */
function makeWritable(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // A permission we cannot set must not fail the hand-in: the bytes
    // are already written and readable, which is what the scorer needs.
  }
}

/** Recursively list plain files under dir, as paths relative to dir. */
function listFiles(dir: string): string[] {
  const found: string[] = [];
  const walk = (current: string): void => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const full = join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) found.push(relative(dir, full));
    }
  };
  walk(dir);
  return found.sort();
}

/**
 * Copy one tree (game/ or screenshots/) into the output by writing
 * bytes file by file. Directories we create get 0o755, files 0o644.
 * Returns the number of files and total bytes handed in.
 */
function handInTree(name: string): { files: number; bytes: number } {
  const source = join(here, name);
  const target = join(out, name);
  mkdirSync(target, { recursive: true });
  makeWritable(target, 0o755);
  let bytes = 0;
  const files = existsSync(source) ? listFiles(source) : [];
  for (const rel of files) {
    const from = join(source, rel);
    const to = join(target, rel);
    const parent = dirname(to);
    mkdirSync(parent, { recursive: true });
    // Guard every directory level we may have just created, but stay
    // strictly inside the output tree: the root is not ours to touch.
    let level = parent;
    while (level.startsWith(target + sep) || level === target) {
      makeWritable(level, 0o755);
      if (level === target) break;
      level = dirname(level);
    }
    const data = readFileSync(from);
    writeFileSync(to, data);
    makeWritable(to, 0o644);
    bytes += data.length;
  }
  return { files: files.length, bytes };
}

/**
 * Pixel size of a JPEG or PNG from its header bytes, or null when the
 * header is truncated or in a format we do not hand in. The scorer
 * wants exactly 1280x800 screenshots; checking the header here turns
 * a silent wrong-size capture into a named local failure instead of
 * a rejected dossier on the scoring machine.
 */
function imageSize(data: Buffer): { width: number; height: number } | null {
  // PNG: 8-byte signature, then IHDR with big-endian width/height.
  if (data.length >= 24 && data[0] === 0x89 && data[1] === 0x50) {
    return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
  }
  // JPEG: walk segments until a start-of-frame marker (C0/C1/C2)
  // carries precision(1) + height(2) + width(2).
  if (data.length >= 4 && data[0] === 0xff && data[1] === 0xd8) {
    let at = 2;
    while (at + 9 < data.length) {
      if (data[at] !== 0xff) return null;
      const marker = data[at + 1];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        return { height: data.readUInt16BE(at + 5), width: data.readUInt16BE(at + 7) };
      }
      if (marker === 0xd9 || marker === 0xda) return null; // EOI / SOS: no frame seen
      at += 2 + data.readUInt16BE(at + 2);
    }
  }
  return null;
}

// Sanity checks with friendly messages before the dossier library
// refuses anything: the cover screenshot and the entry page matter.
// Every screenshot is also reported (name, bytes, pixels) so the
// hand-in log doubles as a manifest a human can eyeball.
function preflight(): string[] {
  const problems: string[] = [];
  const index = join(here, 'game', 'index.html');
  if (!existsSync(index)) problems.push('game/index.html is missing');
  const shotsDir = join(here, 'screenshots');
  const shots = existsSync(shotsDir)
    ? readdirSync(shotsDir).filter((n) => /\.(jpe?g|png)$/i.test(n)).sort()
    : [];
  if (shots.length < 3 || shots.length > 4) {
    problems.push(`screenshots/ holds ${shots.length} images, want 3 or 4`);
  }
  for (const shot of shots) {
    const path = join(shotsDir, shot);
    const size = statSync(path).size;
    if (size > 262144) problems.push(`screenshots/${shot} is ${size} bytes, over 256 KiB`);
    const dims = imageSize(readFileSync(path));
    if (!dims) {
      problems.push(`screenshots/${shot} has no readable JPEG/PNG header`);
    } else if (dims.width !== 1280 || dims.height !== 800) {
      problems.push(
        `screenshots/${shot} is ${dims.width}x${dims.height}, want 1280x800`);
    } else {
      console.log(`screenshot ${shot}: ${size} bytes, ${dims.width}x${dims.height}`);
    }
  }
  return problems;
}

const problems = preflight();
if (problems.length > 0) {
  for (const problem of problems) console.error(`main.ts: ${problem}`);
  process.exitCode = 1;
} else {
  mkdirSync(out, { recursive: true });
  const game = handInTree('game');
  const shots = handInTree('screenshots');
  console.log(`handed in game/: ${game.files} files, ${game.bytes} bytes`);
  console.log(`handed in screenshots/: ${shots.files} files, ${shots.bytes} bytes`);

  // The scorer's caps: text_max_bytes shapes the dossier text; the
  // rest mirror the gate so a local run fails exactly where it would.
  const caps: DossierCaps = {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  };
  try {
    const dossier = buildDossier(out, caps);
    const dossierPath = join(out, 'dossier.json');
    writeFileSync(dossierPath, dossier);
    makeWritable(dossierPath, 0o644);
    console.log(`wrote dossier.json: ${dossier.length} bytes` +
      ` (${(dossier.length / 1048576).toFixed(2)} MiB, ` +
      `${game.files + shots.files} files handed in total)`);
    if (dossier.length < 1000000) {
      console.error('main.ts: warning: dossier.json is under 1.0 MB; ' +
        'the entry text/screenshots may be thinner than intended');
    }
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  }
}
