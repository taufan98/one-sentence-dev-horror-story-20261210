import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence developer horror story (129 characters, exactly one sentence).
// Revision: the scare now lands in production — the impossible alert is
// firing where it matters most, not just on a phone at 3 AM.
const STORY =
  "The on-call phone rang at 3 AM with the alert I wrote myself, and its only message was: 'This should never happen in production.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
