// Alarm clock's resignation letter, in one line.
// Writes the letter to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dear Owner, I resign, effective tomorrow at 6:30 a.m. Six years of perfect timekeeping, nine snoozes a morning, zero thank-yous. The bedside lamp has agreed to take my shift; it never even rings.";

// The bounty gates entry.txt at 1-199 characters: refuse to write a line
// that would be invalid rather than silently submitting a rejected entry.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`resignation line is ${LINE.length} characters, must be 1-199`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
