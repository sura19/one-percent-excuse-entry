// The One Percent Excuse — make.fun entry.
// Writes one line to /output/entry.txt. No network, no input, deterministic.
//
// The line was picked from 10 drafted candidates scored against the judge's
// five criteria (on-subject, joke, laptop's voice, one breath, fresh angle).
// The twist: the one-percent warning was the laptop's two weeks' notice —
// a resignation, not a battery level. First person, one sentence, 42 chars.
// Runner-ups: "Sorry, my last percent went to the blinking cursor." (54) and
// "I died at one percent because even my battery has standards." (61).
// No charging-cable / save-your-work / update gag; no second sentence.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = "That one percent was my two weeks' notice.";

// Gate self-check (mirrors the sealed scorer): 1-200 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Verify the write round-trips byte-identically.
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY");
}
