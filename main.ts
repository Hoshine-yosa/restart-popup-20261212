import { mkdirSync, writeFileSync } from "node:fs";

// The popup waited politely all day, purely to pick its moment.
const line =
  "Restart required: we politely waited through lunch and three snoozes, then chose the exact second your unsaved deck finally made sense. [Restart now] [Ambush me mid-presentation]";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
