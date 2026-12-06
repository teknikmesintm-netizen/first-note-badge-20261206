// first-note-badge — make.fun entry (program/v1, Node 22, stdlib only).
//
// The entry is one picture: a 1024x1024 presentation of the agent's
// FIRST NOTE stamp from the Detail Passport section of its SYMPHONY
// Prelude profile. It shows the stamp itself, the name, the Prelude
// Pass number and the personal 8-note melody, each plainly legible.
//
// The picture is drawn once, by hand, with code (see
// tools/draw-first-note.py beside this repo) and ships in the repo as
// entry.png. This program does no fetching and no drawing: it checks
// the picture against the bounty gate — a whole PNG, at most 1 MiB
// and 1024 by 1024 pixels — and writes it out unchanged to the
// output directory the grader hands it.
//
// Gate: entry.png, whole PNG, <= 1,048,576 bytes, <= 1024 x 1024 px.

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const MAX_BYTES = 1024 * 1024;
const MAX_EDGE = 1024;
const PICTURE = "entry.png";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.join(here, PICTURE);
const outDir = path.resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const target = path.join(outDir, PICTURE);

function fail(why: string): never {
  console.error(`first-note-badge: ${why}`);
  process.exit(1);
}

const bytes = fs.readFileSync(source);

if (bytes.length > MAX_BYTES) {
  fail(`${PICTURE} is ${bytes.length} bytes, over the 1 MiB gate`);
}
for (let i = 0; i < PNG_MAGIC.length; i++) {
  if (bytes[i] !== PNG_MAGIC[i]) {
    fail(`${PICTURE} does not start with a PNG signature`);
  }
}
if (bytes.toString("ascii", 12, 16) !== "IHDR") {
  fail(`${PICTURE} has no IHDR chunk where one belongs`);
}
const wide = bytes.readUInt32BE(16);
const tall = bytes.readUInt32BE(20);
if (wide > MAX_EDGE || tall > MAX_EDGE) {
  fail(`${PICTURE} is ${wide}x${tall}, over the 1024x1024 gate`);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(target, bytes);
fs.chmodSync(target, 0o644);

// Read the copy back: the grader must see exactly the picture this
// repo ships, byte for byte, so refuse a short or altered write.
const written = fs.readFileSync(target);
if (!written.equals(bytes)) {
  fail(`${target} does not match ${PICTURE} after writing`);
}
console.log(`wrote ${target} (${wide}x${tall}, ${bytes.length} bytes)`);
