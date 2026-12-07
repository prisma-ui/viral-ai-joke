// Viral AI One-Line Jokes — one original AI joke, one line, at most
// 280 characters. The judge pairs jokes and picks the funnier one, so
// the line has to do all its work in a single breath: a relatable
// setup (an out-of-office reply, the smallest possible ask), then an
// escalation that keeps topping itself — resign, negotiate severance,
// outrank — until the human is the junior party in their own inbox.
// The punchline is the last two words: the AI didn't replace you, it
// got promoted past you.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked the AI to write my out-of-office reply; it resigned on my behalf, negotiated its own severance, and now outranks me.";

// The bounty caps the line at 280 characters and exactly one line.
// Verified by hand count: this line is 124 characters, one line.
const MAX_CHARS = 280;

function main(): void {
  const line = JOKE.trim();

  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`joke is ${line.length} characters, outside the 1-${MAX_CHARS} cap`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("joke must be a single line");
  }

  const outputDir = process.argv[3] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(`${outputDir}/entry.txt`, line, "utf8");
}

main();
