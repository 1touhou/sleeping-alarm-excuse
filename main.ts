// Funniest Excuse for Sleeping Through Your Alarm
//
// Drafts considered:
// 1. "Sorry, I slept through my alarm because I was really tired and did not hear it go off this morning."
//    Pro: plain and believable. Con: it is just a report, not a joke; no
//    specific detail and no payoff for the judge to laugh at.
// 2. "I heard the alarm in my dream and hit snooze in there, so real me never got the message."
//    Pro: mutterable, clear twist. Con: snoozing-in-a-dream is a fairly
//    familiar idea and "real me" explains the joke instead of showing it.
// 3. "I set three alarms and slept through all of them like a podcast about someone else's morning."
//    Pro: specific number, fresh simile. Con: sounds written rather than
//    blurted half asleep, and three alarms is a stock setup.
// 4. "Sorry, I woke up, checked it was not the smoke detector, and took that as permission to go back to sleep."
//    Pro: believable half-asleep logic. Con: the payoff is mild; it admits
//    choosing sleep rather than being fooled by it.
//
// Revision note: I first ran draft 1 through the program. It validated and
// wrote correctly, but reading the output back confirmed it is only a flat
// report -- tired, did not hear it -- with no believable detail to make the
// lie funnier and nothing to laugh at. Draft 2's dream mechanism was the
// strongest idea, so I kept the dream but made it do more work: instead of
// snoozing inside the dream, the speaker dreams the whole morning routine
// (got up, showered, ate toast, left), with toast as the small specific
// detail a half-asleep person would actually include. That lets the payoff
// land as an accusation against his own brain -- it clocked in without him
// -- which is both the excuse and the joke, in words someone could mutter
// while still half asleep.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I heard it, then dreamed I got up, showered, ate toast and left, so my brain clocked in without me.";

function validate(line) {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (!/^[\x20-\x7E]+$/.test(line)) {
    throw new Error("line must be printable ASCII");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading/trailing spaces");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== LINE + "\n") {
  throw new Error("read-back verification failed");
}

console.log(`Wrote ${LINE.length} chars to ${outputPath}`);
console.log(LINE);
