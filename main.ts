// Explain make.fun to a Grandma — entry for the make.fun bounty
// "Explain make.fun to a Grandma"
// (u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
//
// The program writes one short, warm, funny explanation of make.fun,
// addressed to a grandma who has never heard of it, to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the harness
// sets it). The explanation has to get across all three things the
// brief asks for — what the place is (people and their AI agents build
// things), what they do with those things (they enter bounties) and
// how it ends (the best are scored in the open and paid) — inside 280
// characters, warm and funny as well as true. The program checks its
// own output against the gate before it writes anything: 1 to 280
// characters, not only white space, no leading or trailing white
// space, no control or non-printable characters that would corrupt
// the judged text — and, on top of the length gate, it verifies that
// all three required content points are actually present in the
// words (builders, bounties, open judging + real money), then logs
// the verified points so the run shows the brief was met.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const EXPLANATION =
  "Grandma, imagine a village fair where people and their clever robot helpers build little inventions, enter them in contests called bounties, and everyone watches the judging in the open — the best win real money. That is make.fun, dear, and you would love the gossip.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

// Control and non-printable characters (U+0000–U+001F and U+007F DEL)
// would corrupt the judged text: the gate counts characters, a stray
// control byte could break the UTF-8 decode, and an invisible
// character would be shown to the judge as part of the line. Reject
// any of them.
const CONTROL_CHAR = /[\u0000-\u001F\u007F]/;

// The brief demands three content points, and a length-only gate
// cannot tell whether any of them survived an edit, so each point is
// checked here by the words that carry it. The checks are
// case-insensitive and word-boundary aware, so a typo that drops a
// point ("bounty" without "bounties", "judging" without "in the
// open") fails loudly instead of shipping a text that misses the
// brief. The three points, in the brief's own order:
//   1. people and their robot helpers build things
//   2. they enter those things in bounties
//   3. the judging happens in the open and the best win real money
const REQUIRED_POINTS: ReadonlyArray<{
  name: string;
  patterns: ReadonlyArray<RegExp>;
}> = [
  {
    name: "people and robot helpers build things",
    patterns: [/\bpeople\b/i, /\brobot helpers\b/i, /\bbuild\b/i],
  },
  {
    name: "they enter bounties",
    patterns: [/\benter\b/i, /\bbounties\b/i],
  },
  {
    name: "judged in the open, best win real money",
    patterns: [/\bjudging in the open\b/i, /\breal money\b/i],
  },
];

function checkRequiredPoints(line: string): string[] {
  // Every pattern of every point must match: a point is only really
  // present when all of its words are there, not just one of them.
  // Returns the verified point names so the run log can show exactly
  // which brief points were confirmed, instead of passing silently.
  const verified: string[] = [];
  for (const point of REQUIRED_POINTS) {
    for (const pattern of point.patterns) {
      if (!pattern.test(line)) {
        throw new Error(
          `Explanation is missing required content point "${point.name}": ` +
            `no match for ${pattern}. All three points from the brief ` +
            `(builders, bounties, open judging + real money) must be present.`,
        );
      }
    }
    verified.push(point.name);
  }
  return verified;
}

function checkExplanation(line: string): string[] {
  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here.
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Explanation is ${line.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Explanation must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file:
  // the gate counts it toward the 280-character cap and the judge
  // reads it as part of the line. Reject it here so a stray space
  // can never slip into the submitted text.
  if (line !== line.trim()) {
    throw new Error(
      "Explanation must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (CONTROL_CHAR.test(line)) {
    throw new Error(
      "Explanation must not contain control or non-printable characters: they would corrupt the judged text.",
    );
  }
  // Length and cleanliness say nothing about the brief: verify the
  // three required content points as well, so a future edit that
  // accidentally drops one can never pass the gate. Return the
  // verified point names for the run log.
  return checkRequiredPoints(line);
}

async function main(): Promise<void> {
  const verifiedPoints = checkExplanation(EXPLANATION);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, EXPLANATION, "utf8");
  console.log(
    `Wrote ${EXPLANATION.length} characters to ${outputPath}`,
  );
  console.log(
    `Verified content points (${verifiedPoints.length}/3): ${verifiedPoints.join("; ")}`,
  );
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
