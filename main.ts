import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence developer horror story (115 characters, exactly one sentence).
const STORY =
  "The on-call phone rang at 3 AM with the alert I wrote myself, and its only message was: 'This should never happen.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
