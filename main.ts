// The Microwave's Best Excuse — make.fun entry
// Writes the chosen one-line excuse to /output/entry.txt.
// The line was picked over two other candidates (see README.md):
// it is one sentence, in the microwave's own voice, and lands the
// joke on one specific kitchen detail instead of a generic complaint.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I spun the plate for two minutes straight and the food still came out cold \u2014 at this point I'm a lazy Susan with a light bulb.";

// The gate only accepts 1 to 280 characters, so refuse loudly instead
// of writing an entry the judge would never see.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
