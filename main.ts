// Entry program for "Viral AI One-Line Jokes"
// (u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee).
//
// The whole entry is one joke, a single line. The grader runs this
// program and reads the line it writes to entry.txt in the output
// directory. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line, chosen against the judge's brief, most important first:
// 1. It is a joke, not a statement: an AI asking for a raise is
//    already a personified, slightly absurd setup, so the reader
//    expects a negotiation, a refusal, or a joke about robots.
// 2. The laugh comes from a double meaning: "more context" is both
//    what a boss gives an employee (more background) and what an AI
//    literally runs on (a context window), so the boss's answer is
//    a technical fix and a pay discussion at once.
// 3. Surprise: the AI does not get money, it gets information, and
//    that information backfires on the boss.
// 4. True observation: assistants, human or AI, often learn how
//    underpaid they are only once they see the full picture.
// 5. Economy: one sentence, the punch lands in the final words.
//
// Revision (draft -> final): the draft said "My AI asked for a
// raise" — it works, but "assistant" names the role the reader
// already pictures, and "exactly how underpaid it is" is a sharper
// punch than "it's underpaid": the AI did not just learn a fact,
// it learned the precise size of the problem, which is what makes
// the boss's gift backfire. The comma before "and now" also gives
// the punchline a beat to land on.
export const ENTRY_LINE =
  "My AI assistant asked for a raise, so I gave it more context, and now it knows exactly how underpaid it is.";

// Self-check against the gate before writing anything: the entry must
// be one line of 1 to 280 characters, not only white space. Failing
// loudly here beats shipping an entry the sealed scorer would list
// as invalid.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 280 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n')
) {
  throw new Error(
    `entry line must be a single line of 1 to 280 characters, got ${ENTRY_LINE.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
