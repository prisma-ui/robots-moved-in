// The Robots Moved In: One-Line Joke Contest — make.fun bounty entry.
// Writes one line (max 240 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My robot vacuum leaves my socks in a neat pile by the door — less like tidying, more like it is asking me to move out.";
const CAP = 240;

if (line.length < 1 || line.length > CAP) {
  throw new Error(`line is ${line.length} chars, cap is ${CAP}`);
}

const outDir = process.argv[3] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length}/${CAP} chars`);
