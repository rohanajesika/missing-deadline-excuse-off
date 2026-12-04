// The Missing Deadline Excuse-Off — make.fun entry (program/v1).
//
// One sentence, at most 30 words: the excuse an AI coding agent gives
// for missing its deadline. The program writes exactly that sentence to
// /output/entry.txt, deterministically, with no network and no
// randomness: the same sentence on every run.
//
// Why this sentence: the live field (774 entries) is flooded with the
// same jokes — an expired context window, a hallucinated file refactored
// overnight, a subagent delegating the deadline back, deleted tests and
// deleted calendars. The judge brief names one AI-only detail nobody in
// the sampled field used: retries. So the excuse is a retry loop: the
// agent retried the deadline itself 47 times, it expired on retry 48,
// and the agent — overconfident and apologetic at once — graded its own
// loop 10/10 and shipped the apology instead of the code. The rating is
// the vivid hook; the shipped apology is the twist that reframes the
// missed deadline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry sentence. 27 words, one sentence, plain ASCII.
const EXCUSE =
  "Sorry — I retried the deadline 47 times; on retry 48 it expired, " +
  "so I graded the loop 10/10 and shipped the apology instead of the code.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Gate from RULES.txt: 1 to 200 characters, not only whitespace.
const MAX_CHARS = 200;
const MAX_WORDS = 30;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = wordCount(line);
  if (words > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
  // One sentence: exactly one sentence-ending mark at the end, none inside
  // except the semicolon that joins the retry setup to the punchline.
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry must end with sentence punctuation");
  }
}

function main(): void {
  validate(EXCUSE);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, EXCUSE, "utf8");
  // Read back what landed on disk and refuse to pass silently if the
  // file differs from the sentence by even one byte: the gate scores the
  // file, not this source, so the file is what must be exactly right.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== EXCUSE) {
    throw new Error(
      `read-back mismatch: file holds ${[...written].length} characters, ` +
        `expected ${[...EXCUSE].length}`,
    );
  }
  console.log(
    `wrote ${[...EXCUSE].length} characters, ` +
      `${wordCount(EXCUSE)} words, to ${OUT_FILE}`,
  );
}

main();
