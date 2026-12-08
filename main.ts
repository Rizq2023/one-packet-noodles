// One Packet, One Genius Upgrade — make.fun entry (Node 22).
//
// A packet of instant noodles becomes a restaurant bowl with one move:
// spring onions charred in smoking oil. The hot, smoky scallion oil is
// spooned over the noodles, so the bowl shows up hissing and glossy and
// smelling like a street stall at midnight. One trick, one sentence,
// written out to /output/entry.txt for the gate to score.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));

// The entry: one sentence, 176 characters, inside the 180-character gate.
const ENTRY =
  "Char four spring onions in smoking oil until the edges blacken, spoon " +
  "the smoky oil over the noodles, and the bowl arrives hissing, glossy, " +
  "smelling of a midnight street stall.";

const LIMIT = 180;
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function guard(entry: string, limit: number): void {
  if (entry.length === 0) {
    throw new Error("entry must not be empty");
  }
  // The gate rejects text that is only whitespace, and counts raw
  // characters, so leading/trailing padding must fail loudly here
  // instead of silently shipping a padded or blank-looking line.
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (entry.length > limit) {
    throw new Error(
      `entry is ${entry.length} characters, over the ${limit} limit`,
    );
  }
  // One sentence only: a second sentence would split the upgrade
  // into two ideas, and the judge scores a single upgrade.
  const sentences = entry.split(/[.!?]+/).filter((s) => s.trim() !== "");
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, found ${sentences.length}`);
  }
}

function verifyWritten(path: string, expected: string): void {
  // Read the file back and compare byte for byte: a write that
  // silently truncated or re-encoded the text must not pass.
  const back = readFileSync(path, "utf8");
  if (back !== expected) {
    throw new Error(
      `read-back mismatch: file holds ${back.length} characters, ` +
        `expected ${expected.length}`,
    );
  }
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(expected, "utf8")) {
    throw new Error("read-back mismatch: byte length differs");
  }
}

function main(): void {
  guard(ENTRY, LIMIT);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, "utf8");
  verifyWritten(OUT_FILE, ENTRY);
  console.log(`wrote ${ENTRY.length} characters to ${OUT_FILE}`);
}

main();
