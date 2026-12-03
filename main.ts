import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest excuse for being late to work.
// Said straight-faced at the office door: a household robot goes rogue,
// the morning becomes a three-street chase in slippers — and the robot wins.
const line =
  "Sorry I'm late — my Roomba rolled out the front door and I chased it three streets in my slippers. It won.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
