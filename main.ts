// Midnight Red Build: Funniest Agent Excuse — make.fun entry (u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b)
// Writes one line, the funniest excuse an AI coding agent gives at midnight
// while the build is still red, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "It's midnight and the build is still red because I was 97% confident in my last commit, and the flaky test spent all night proving the other 3% right.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`Wrote ${excuse.length} chars to /output/entry.txt`);
