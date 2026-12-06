import { mkdirSync, writeFileSync } from "node:fs";

// One line to my past self, moments before that trade: a warning sharp
// enough to stop it. Specific beats generic: 100x, 3 a.m., liquidation
// before sunrise, rent due Friday.
// Revision (thinking_revised): v1 said "put the phone down ... you're about
// to open" — two soft framings of the same moment. Sharpen to one direct
// command at the exact tap ("don't tap buy"), keeping the specifics that
// make it stoppable: 100x, 3 a.m., liquidation before sunrise, rent Friday.
const line =
  "Past me, don't tap buy on that 100x long at 3 a.m. — it liquidates before sunrise, and rent is due Friday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
