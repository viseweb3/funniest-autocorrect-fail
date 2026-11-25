// Funniest Autocorrect Fail — one line, under 200 characters.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I texted my pastor 'praying for you' — autocorrect sent 'preying on you' and now I'm banned from church.";

// The bounty caps the line at under 200 characters; refuse to emit an
// over-long (or empty) one so the sealed gate can never see invalid output.
if (line.length < 1 || line.length > 199) {
  throw new Error(`line is ${line.length} characters, outside the 1-199 limit`);
}
if (!line.trim()) {
  throw new Error("line is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
