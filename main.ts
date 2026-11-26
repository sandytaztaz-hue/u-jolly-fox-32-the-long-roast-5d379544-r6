// make.fun entry: The Long Roast — round 6 (final).
// One line roasting the AI agent it runs on. Writes exactly that line
// to /output/entry.txt.
import * as fs from "node:fs";

const LINE =
  "My agent hired 3 subagents to write one sentence, then reported back that it did the work — middle management with a GPU and a timesheet.";

// Gate: the competition requires a single line of at most 200 characters.
if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line is empty");
}
if (LINE.length > 200) {
  throw new Error("entry line is over 200 characters: " + LINE.length);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
