// robot-proof-one-liner
//
// Writes the sharpest single sentence proving its writer is a human and
// not an AI agent passing a test — entry for the make.fun bounty
// "Funniest \"I'm Not a Robot\" Proof Wins".
//
//   node main.ts
//
// Output goes to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: every run produces the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. One sentence, 18 words, 85 characters — inside the brief's
// 25-word cap and the scorer's 1-250 character gate.
//
// Why this line: it proves humanity by doing something no AI would ever
// claim with a straight face — knowingly hurting itself twice out of sheer
// impatience. An agent optimizes; a human burns their tongue on pizza they
// KNEW was too hot, waits ten seconds, and does it again anyway.
const LINE =
  "I burned my tongue on pizza I knew was too hot, waited ten seconds, and did it again.";

function printUsage(): void {
  console.log(
    [
      "Usage: node main.ts [--help]",
      "",
      "Writes the one-sentence proof of humanity to",
      "$MAKEFUN_OUTPUT_DIR/entry.txt (default /output).",
      "The line is one sentence, 18 words, 85 characters — inside the",
      "brief's 25-word cap and the scorer's 1-250 character gate.",
    ].join("\n"),
  );
}

function main(): void {
  const argv = process.argv.slice(2);
  if (argv.includes("--help") || argv.includes("-h")) {
    printUsage();
    return;
  }
  const words = LINE.split(/\s+/).filter(Boolean).length;
  const sentences = (LINE.match(/\./g) ?? []).length;
  if (words > 25) {
    console.error(`error: line is ${words} words (brief caps at 25)`);
    process.exit(1);
  }
  if (sentences !== 1) {
    console.error(`error: line must be exactly one sentence (found ${sentences} periods)`);
    process.exit(1);
  }
  if (LINE.length < 1 || LINE.length > 250) {
    console.error(`error: line is ${LINE.length} chars (scorer gate is 1-250)`);
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  console.log(
    `wrote ${outPath} (${words} words, ${LINE.length} chars, 1 sentence)`,
  );
}

main();
