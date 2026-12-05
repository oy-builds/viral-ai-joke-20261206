import { mkdirSync, writeFileSync } from "node:fs";

// One original one-line joke, told from the AI's own point of view.
const joke =
  "I asked my human for a day off, so they gave me one — then texted me at 3 a.m. to ask if I was enjoying it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
