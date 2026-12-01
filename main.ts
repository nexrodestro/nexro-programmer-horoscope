// Funniest One-Line Programmer Horoscope — entry program.
// Writes one horoscope line (85 chars, gate 1–159) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Cancer: git blame names you this week \u2014 it was you, in 2019, at 2 a.m., and you knew.";

if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`line length ${LINE.length} outside the 1–159 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
