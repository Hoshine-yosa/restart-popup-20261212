import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required: we waited until your unsaved deck, 40 tabs, and one fragile train of thought were perfectly balanced—then chose violence. [Restart now] [Lie to me for 10 minutes]";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
